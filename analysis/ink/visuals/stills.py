"""Export the pilot's review frames. Optionally regenerate the five source stills."""
import argparse
import json
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
from collections import defaultdict

HERE = Path(__file__).resolve().parent
FILM = HERE.parents[2] / "examples/two-lights-ink/out/two-lights-ink.mp4"
SOURCES = [(5, 759, "woman"), (6, 408, "witness"), (6, 1893, "leopard"),
           (7, 425, "rider"), (8, 142, "visitor")]
PILOT = [(27, "flame"), (111, "village"), (210, "wick"), (229, "glance"),
         (288, "reflections"), (327, "eyes"), (414, "leopard"), (432, "blink")]


def extract(movie, group, dest, fps):
    dest.mkdir(parents=True, exist_ok=True)
    group = sorted(group)
    expr = "+".join(f"eq(n,{frame})" for frame, _ in group)
    with TemporaryDirectory() as cache:
        run(["ffmpeg", "-v", "error", "-y", "-threads", "4", "-i", str(movie),
             "-an", "-vf", f"select='{expr}'", "-fps_mode", "passthrough",
             "-frames:v", str(len(group)), "-q:v", "1", "-threads", "1",
             str(Path(cache) / "%03d.jpg")], check=True)
        for i, (frame, name) in enumerate(group, 1):
            b = (Path(cache) / f"{i:03d}.jpg").read_bytes()
            (dest / name).write_bytes(b)
            print(f"{dest.name}/{name}   {movie.name}   f{frame}   {frame / fps:.3f} s")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--originals", type=Path, help="Optional external folder with the four original videos")
    parser.add_argument("--film", type=Path, default=FILM)
    parser.add_argument("--output", type=Path, default=HERE)
    args = parser.parse_args()
    rows = []
    if args.originals:
        source_groups = defaultdict(list)
        for clip, frame, label in SOURCES:
            filename = f"088{clip}-{label}.jpg"
            source_groups[clip].append((frame, filename))
            rows.append(dict(file="references/" + filename, source=f"100009088{clip}.mp4",
                             frame=frame, fps=24, seconds=round(frame / 24, 6)))
        for clip, group in source_groups.items():
            extract(args.originals / f"100009088{clip}.mp4", group, args.output / "references", 24)
    group = []
    for i, (frame, label) in enumerate(PILOT, 1):
        filename = f"{i:02d}-{label}.jpg"
        group.append((frame, filename))
        rows.append(dict(file="redrawn/" + filename, source=args.film.name, frame=frame,
                         fps=30, seconds=round(frame / 30, 6)))
    extract(args.film, group, args.output / "redrawn", 30)
    if args.originals:
        (args.output / "index.json").write_text(json.dumps(rows, indent=2) + "\n", encoding="utf8")


if __name__ == "__main__":
    main()
