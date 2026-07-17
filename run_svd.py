"""
Albatross AI — SVD Animation Pipeline
Uses Stable Video Diffusion on HuggingFace (free) to animate each image.
Outputs 4-second animated clips to public/clips/

Run all images:   python run_svd.py
Run test (1 img): python run_svd.py --test
Run specific:     python run_svd.py --imgs 9 10 11
"""

import os
import sys
import shutil
import argparse
import time
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(r"C:\Repos\automation\.env"))
HF_TOKEN = os.environ.get("HF_TOKEN")
if not HF_TOKEN:
    print("ERROR: HF_TOKEN not found in automation/.env")
    sys.exit(1)

import huggingface_hub
huggingface_hub.login(token=HF_TOKEN, add_to_git_credential=False)
from gradio_client import Client, handle_file

IMAGES_DIR = Path(r"C:\Repos\builder-buddy-video\public\images")
CLIPS_DIR  = Path(r"C:\Repos\builder-buddy-video\public\clips")
CLIPS_DIR.mkdir(parents=True, exist_ok=True)

# Motion bucket: higher = more movement. Scene images get more, portraits less.
MOTION = {
    1: 160, 2: 180, 3: 140, 4: 170, 5: 150, 6: 190, 7: 180, 8: 200,  # scene shots
    9: 120, 10: 80,  11: 180, 12: 100, 13: 110, 14: 110,              # albatross
    15: 120, 16: 200, 17: 130, 18: 130, 19: 180, 20: 180, 21: 90,     # albatross
}

def find_image(n: int) -> Path | None:
    for ext in ["png", "jpg", "jpeg"]:
        p = IMAGES_DIR / f"img{n}.{ext}"
        if p.exists():
            return p
    return None

def animate(client: Client, img_path: Path, n: int) -> Path | None:
    out_path = CLIPS_DIR / f"clip_{n:02d}.mp4"
    if out_path.exists():
        print(f"  [img{n}] Already exists — skipping.")
        return out_path

    try:
        motion = MOTION.get(n, 140)
        print(f"  [img{n}] Generating clip (motion={motion})...")
        result = client.predict(
            image=handle_file(str(img_path)),
            seed=42,
            randomize_seed=False,
            motion_bucket_id=motion,
            fps_id=6,
            api_name="/video"
        )

        raw = result[0]
        video_path = Path(raw["video"] if isinstance(raw, dict) else raw)
        shutil.copy(video_path, out_path)
        print(f"  [img{n}] Saved → {out_path.name}")
        return out_path

    except Exception as e:
        print(f"  [img{n}] ERROR: {e}")
        return None


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--test", action="store_true", help="Animate img21 only")
    parser.add_argument("--imgs", nargs="+", type=int, help="Specific image numbers")
    args = parser.parse_args()

    if args.test:
        targets = [21]
    elif args.imgs:
        targets = args.imgs
    else:
        targets = list(range(1, 22))

    print(f"Connecting to stabilityai/stable-video-diffusion...")
    c = Client("stabilityai/stable-video-diffusion", verbose=False)

    done, failed = [], []
    for n in targets:
        img = find_image(n)
        if not img:
            print(f"  [img{n}] Not found — skipping.")
            continue
        result = animate(c, img, n)
        (done if result else failed).append(n)
        if n != targets[-1]:
            time.sleep(2)  # be polite to the free Space

    print(f"\n{'='*50}")
    print(f"Done: {len(done)} clips | Failed: {len(failed)}")
    if done:
        print(f"Clips in: {CLIPS_DIR}")
    if failed:
        print(f"Failed images: {failed} — re-run with --imgs {' '.join(map(str, failed))}")


if __name__ == "__main__":
    main()
