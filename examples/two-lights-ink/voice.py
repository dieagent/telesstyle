"""Build a fixed-length Hindi dialogue stem from the open Kokoro CPU model."""
from pathlib import Path
import argparse, json, math, os, subprocess, sys, tempfile, wave
ROOT = Path(__file__).resolve().parent
def main():
    p = argparse.ArgumentParser()
    p.add_argument("--voice", default="hm_omega", choices=["hm_omega","hm_psi","hf_alpha","hf_beta"])
    p.add_argument("--out", type=Path, default=ROOT/"audio")
    p.add_argument("--speed", type=float, default=1.0)
    args=p.parse_args()
    from kokoro import KPipeline
    import numpy as np
    pipeline=KPipeline(lang_code="h",device="cpu",repo_id="hexgrad/Kokoro-82M")
    rate=24000
    track=np.zeros(rate*15, dtype=np.float32)
    lines=json.loads((ROOT/"script.json").read_text(encoding="utf-8"))
    timings=[]
    with tempfile.TemporaryDirectory() as d:
        for i,item in enumerate(lines):
            start=round(item["at"]*rate)
            stop=round(item["until"]*rate)
            if not 0 <= start < stop <= len(track) or (i and item["at"] < lines[i-1]["until"]):
                raise ValueError("Line outside its scene or overlapping another line")
            parts=[a.detach().cpu().numpy().reshape(-1) for _,_,a in pipeline(item["text"],voice=args.voice,speed=args.speed)]
            audio=np.concatenate(parts)
            nz=np.flatnonzero(abs(audio)>.007)
            if not len(nz): raise ValueError("No voice in line "+str(i))
            audio=audio[max(nz[0]-480,0):nz[-1]+960].astype("<f4")
            # Preserve pitch and the final syllable. Leave air if the take fits.
            tempo=max(1.0, len(audio)/(stop-start-1200))
            if tempo > 1.50: raise ValueError(f"Shorten line {i+1} or raise --speed. Needs {tempo:.2f}x.")
            if tempo>1:
                data=subprocess.check_output(["ffmpeg","-v","error","-f","f32le","-ar",str(rate),"-ac","1","-i","-","-filter:a",f"atempo={tempo:.6f}","-f","f32le","-"],input=audio.tobytes())
                audio=np.frombuffer(data,"<f4").copy()
            if start+len(audio) > stop: raise ValueError(f"Line {i+1} needs more time")
            n=min(160,len(audio)//4)
            audio[:n]*=np.linspace(0,1,n)
            audio[-n:]*=np.linspace(1,0,n)
            track[start:start+len(audio)]=audio
            timings.append(dict(item,end=round((start+len(audio))/rate,4),tempo=round(tempo,4)))
    args.out.mkdir(exist_ok=True,parents=True)
    with wave.open(str(args.out/"vo.wav"),"wb") as out:
        out.setparams((1,2,rate,0,"NONE","not compressed"))
        out.writeframes((track*(28800/np.max(abs(track)))).astype("<i2").tobytes())
    (args.out/"timing.json").write_text(json.dumps({"model":"hexgrad/Kokoro-82M","voice":args.voice,"speed":args.speed,"lines":timings},indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
if __name__=="__main__": main()
