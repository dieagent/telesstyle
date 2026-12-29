"""Regenerate color and change data if you have the original private clips. Requires numpy and ffmpeg."""
from pathlib import Path
import argparse, csv, subprocess
import numpy as np
from prompts import ROOT, N, guide, shots
def measure(n, frames):
    if len(frames)!=N[n]: raise ValueError(f"Clip {n} expected {N[n]} frames, found {len(frames)}")
    def rgb(area):
        return "#%02x%02x%02x"%tuple(area.mean(axis=(0,1)).round().astype(int))
    prev=None
    with (ROOT/f"100009088{n}.csv").open("w",newline="",encoding="utf-8") as file:
        w=csv.writer(file,lineterminator="\n")
        w.writerow("frame,sec,beat,top,mid,base,mean_y,p95_y,delta".split(","))
        for s in shots(n):
            for i in range(s["start"],s["stop"]):
                img=frames[i].astype("int16")
                y=img@np.array([.2126,.7152,.0722])
                delta=0 if prev is None else np.abs(img-prev).mean()
                w.writerow([i,f"{i/24:.6f}",s["beat"],rgb(img[:43]),rgb(img[43:85]),rgb(img[85:]),f"{y.mean():.2f}",f"{np.percentile(y,95):.1f}",f"{delta:.2f}"])
                prev=img
if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder",type=Path)
    for n in N:
        video=p.parse_args().folder/f"100009088{n}.mp4"
        raw=subprocess.check_output(["ffmpeg","-v","error","-i",str(video),"-an","-vf","scale=72:128:flags=area","-fps_mode","passthrough","-pix_fmt","rgb24","-f","rawvideo","-"])
        measure(n,np.frombuffer(raw,np.uint8).reshape((-1,128,72,3)))
    guide()
