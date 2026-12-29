"""Sync the inlined captions and a portable SRT from script.json. Run after voice.py."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parent
def ts(s):
    ms=round(s*1000)
    return f"{ms//3600000:02d}:{(ms//60000)%60:02d}:{(ms//1000)%60:02d},{ms%1000:03d}"
def main():
    rows=json.loads((ROOT/"script.json").read_text(encoding="utf8"))
    copy=[{k:r[k] for k in ("at","until","caption")} for r in rows]
    film=ROOT/"film.js"
    prior=film.read_text(encoding="utf8")
    a=prior.index("const copy=")+len("const copy=")
    b=prior.index(";\nfilm({",a)
    data=json.dumps(copy,indent=2,ensure_ascii=False)
    film.write_text(prior[:a]+data+prior[b:],encoding="utf8")
    def plain(s): return "\n".join(v.strip() for v in s.replace("*","").replace("!","").split("/"))
    cues=[f"{i}\n{ts(r['at'])} --> {ts(r['until'])}\n{plain(r['caption'])}" for i,r in enumerate(copy,1)]
    (ROOT/"subtitles.srt").write_text("\n\n".join(cues)+"\n",encoding="utf8")
if __name__=="__main__": main()
