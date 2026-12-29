"""Query a 24 fps picture frame, export JSONL directions or regenerate the guide."""
from pathlib import Path
import argparse, csv, json, bisect
ROOT = Path(__file__).resolve().parent
N = {5:1910, 6:1920, 7:1832, 8:1836}
TITLES = {5:"The disputed identity", 6:"The leopard and the ember", 7:"The ring and the false funeral", 8:"The night visitor"}
NOTES = {
5:"Begin on an impossible image. Use the shroud, then the geometry of two pairs of eyes, then the empty chair. Let each object argue for a different explanation. At 39–45 seconds a burst of hard effects and shorter narration clauses marks the storm, then the raised hand changes the story.",
6:"The coal is a light source, a cut point and the final explanation. Begin with ordinary conversation, a metallic fall and a conspicuous pause. Alternate coal-height views with far landscapes. Let a glint of light reveal the animal twice before showing the full head.",
7:"Build a daylight confidence trick with repeated camera marks. The ruby, closed eyes and abandoned sword each return with a changed meaning. Around 44–52 seconds leave room between short narrated clauses, hold the fingers, then cut quickly through the reactions.",
8:"Distinguish the two speakers by age, timbre and posture. Around 33–41 seconds the narrator gives way to the elder. Give him space before the group enters. Repeat the same hand-off, the same two-shot and the same crowd with the moral and lighting reversed."
}
STYLE=("Create an original vertical 9:16 ink-and-wash motion comic in code. "
       "Layer dark varied line weight, modeled skin and cloth, painted grain, large clear eyes, "
       "weather and restrained depth parallax. Use the light motivated by the setting. "
       "Reserve a quiet strip for bold Roman Hindi with black outline and one gold clue or red reversal. "
       "Draw captions in code after staging. Preserve props, gaze direction and anatomy between poses. ")
def shots(n):
    result=[]
    for line in (ROOT/"shots.psv").read_text(encoding="utf-8").splitlines():
        num,first,title,camera,action,light,edit=line.split("|")
        if int(num)!=n: continue
        result.append(dict(beat=f"{n}-{len(result)+1:02d}",start=int(first),title=title,camera=camera,action=action,light=light,edit=edit))
    for i,s in enumerate(result):
        s["stop"]=result[i+1]["start"] if i+1<len(result) else N[n]
        assert s["stop"]>s["start"]
    assert result[0]["start"]==0
    return result
def data(n):
    with (ROOT/f"100009088{n}.csv").open(encoding="utf-8") as file:
        return list(csv.DictReader(file))
def emit(n,index=None,as_json=False):
    items=shots(n)
    rows=data(n)
    assert len(rows)==N[n]
    if index is not None and not 0<=index<N[n]: raise SystemExit(f"Frame outside 0..{N[n]-1}")
    starts=[s["start"] for s in items]
    for f in (range(N[n]) if index is None else [index]):
        s=items[bisect.bisect_right(starts,f)-1]
        a,b=s["start"],s["stop"]
        m=rows[f]
        assert int(m["frame"])==f and m["beat"]==s["beat"]
        phase=(f-a)/max(1,b-a-1)
        pose=("Use the entry pose." if f==a else "Land the outgoing pose." if f==b-1 else
              "Continue from the preceding frame. Do not restart the action.")
        body=STYLE if s["title"]!="Black tail" else ""
        body+=" ".join(s[k] for k in ("camera","action","light","edit"))
        cue=(f" Frame {f} at {f/24:.4f} s. {phase:.1%} of the way through this beat. {pose} "
             f"Reference mean luma {m['mean_y']}/255, 95th percentile {m['p95_y']}/255. "
             f"Use {m['top']} / {m['mid']} / {m['base']} as upper, middle and lower band color guides. "
             f"Interframe RGB change {m['delta']}/255.")
        if as_json:
            print(json.dumps(dict(clip=f"100009088{n}.mp4",**s,frame=f,seconds=round(f/24,6),phase=round(phase,5),measurements=m,prompt=body+cue),ensure_ascii=False))
        else: print(f"{s['beat']} · {s['title']}\n\n{body}\n\n{cue.strip()}")
def guide():
    out=["# Four illustrated mysteries", "## Shot directions and frame index",
      "The four reference films use a narrated Hindi motion comic. In each one, a repeated object or composition changes meaning. Build a new story around that reversal. The shot notes are production prompts, not a transcript or a claim about the original software, lenses or historical accuracy.",
      "## How to use these directions",
      STYLE.strip(),
      "Treat the camera directions as visual reconstructions. The source pictures run at 24 fps, 720 × 1280. Starting frames are inclusive, end times are exclusive. Numbering begins at zero. The 110 entries include camera setups, inserts and changes inside a shot. A flash or change of pose can start a beat without an edit. Hard boundaries follow the picture changes. Gradual reveals have editorial anchor frames.",
      "Each entry supplies the camera, the blocking and expression, the set and light, then a transition or sound instruction. Combine the common direction above with any entry. Use the adjacent CSVs for measured guidance per frame. Run python3 analysis/ink/prompts.py 0886 --frame 1844 from the repo root to print a single prompt. Use --all to stream every frame as JSON Lines.",
      "## What to reuse",
      "1. Make a prop occupy the same screen coordinates twice. On its second appearance, change one clue. A body disappears, the eye opens, a document changes hands or a flame becomes a pair of eyes.\n2. Draw foreground, subject, atmosphere and far plane separately. Move the foreground about twice as far as the middle plane and let the distant plane drift a fraction as far. Link a practical light to its reflections. Keep mouths restrained and spend the animation budget on hands, eyes and fabric.\n3. Cut on a noun, an eyeline or the instant a hand makes contact. Let reactions breathe. An unbroken hold sells a small movement. Reserve fast zooms for decisive evidence. Use neither a dissolve on every cut nor automatic camera shake.\n4. Put Roman Hindi near 69% of picture height, or above the action when hands or faces occupy that space. Start near 5% of frame width for body type. Use a thick dark stroke, white letters and just one colored word. Composite type after camera motion.\n5. Keep Hindi VO close and dry. Change the rhythm for dialogue, make a pocket of silence before the answer and attach a restrained physical sound to each contact. Do not copy narration, recordings or melodies.",
      "## Picture coverage", "| Source | Story | Frames | Picture length | Beats | Median beat |","|---|---|---:|---:|---:|---:|"]
    import statistics
    table=out[-2:]
    out=out[:-2]
    for n in N:
        ss=shots(n)
        table.append(f"| 100009088{n}.mp4 | {TITLES[n]} | {N[n]} | {N[n]/24:.3f} s | {len(ss)} | {statistics.median([(s['stop']-s['start'])/24 for s in ss]):.2f} s |")
    out.append("\n".join(table))
    for n in N:
        out+=[f"## 100009088{n}.mp4 · {TITLES[n]}", NOTES[n]]
        samples=data(n)
        for s in shots(n):
            a,b=s["start"],s["stop"]
            mid=samples[(a+b-1)//2]
            out+=[f"### {s['beat']} · {s['title']} · {a/24:.3f}–{b/24:.3f} s · f{a}–{b-1}",
                  f"**Camera**  \n{s['camera']}\n\n**Action and expression**  \n{s['action']}\n\n**Environment and light**  \n{s['light']}\n\n**Edit and sound**  \n{s['edit']}",
                  f"Midpoint band averages, top to bottom · `{mid['top']}`  `{mid['mid']}`  `{mid['base']}`"]
    out+=["## Measurement limits","The CSV values come from all 7,498 decoded picture frames scaled to 72 × 128 using area sampling. Color chips are sRGB channel means, one per horizontal third. Luma is an approximate Rec.709 weighted code value. Delta is mean absolute per-channel change from the prior frame, including text and lighting. It measures visual change, not camera speed. No artificial rows are added for audio tails. Poses between the inspected images are direction for reconstruction, not tracked skeletons or individual human annotations."]
    (ROOT/"SHOT_PROMPTS.md").write_text("\n\n".join(out)+"\n",encoding="utf-8")
if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("clip",nargs="?",help="5 to 8, 0885 to 0888, or the full filename")
    mode=p.add_mutually_exclusive_group(required=True)
    mode.add_argument("--frame",type=int)
    mode.add_argument("--time",type=float)
    mode.add_argument("--all",action="store_true")
    mode.add_argument("--guide",action="store_true")
    p.add_argument("--json",action="store_true")
    args=p.parse_args()
    if args.guide: guide()
    else:
        mapping={key:n for n in N for key in (str(n),f"088{n}",f"100009088{n}",f"100009088{n}.mp4")}
        if args.clip and args.clip not in mapping: p.error("Unknown clip")
        if not args.clip and not args.all: p.error("Choose a clip")
        for n in ([mapping[args.clip]] if args.clip else N):
            emit(n,int(args.time*24//1) if args.time is not None else args.frame,args.json or args.all)
