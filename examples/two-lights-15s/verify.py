"""Validate structure, timing, frame count and decodability of the exported short."""
from pathlib import Path
import json, subprocess, wave
P=Path(__file__).resolve().parent
def verify():
    out=P/"out/two-lights-15s.mp4"
    with wave.open(str(P/"audio/vo.wav")) as w:
        assert w.getnchannels()==1 and w.getnframes()==15*w.getframerate()
    cue=json.loads((P/"audio/timing.json").read_text(encoding="utf-8"))["lines"]
    copy=json.loads((P/"script.json").read_text(encoding="utf-8"))
    assert len(cue)==len(copy)==6
    for row,text in zip(cue,copy):
        assert all(row[k]==v for k,v in text.items())
        assert 0 <= row["at"] < row["end"] <= row["until"] <= 15
    probe=json.loads(subprocess.check_output(["ffprobe","-v","error","-count_frames","-show_streams","-show_format","-of","json",str(out)]))
    vid,au=probe["streams"]
    assert [vid[x] for x in ["codec_name","width","height","pix_fmt","avg_frame_rate","nb_read_frames"]]==["h264",1080,1920,"yuv420p","30/1","450"]
    assert (au["codec_name"],au["sample_rate"],au["channels"])==("aac","48000",2)
    for x in [vid,au,probe["format"]]: assert abs(float(x["duration"])-15)<0.03
    subprocess.run(["ffmpeg","-v","error","-xerror","-i",str(out),"-f","null","-"],check=True)
    print("Verified 450 frames, 1080 × 1920, 30 fps, 15 s, AAC stereo at 48 kHz and six speech cues.")
if __name__=="__main__": verify()
