"""
Seedance 2.0 via fal.ai — image-to-video clip generator
Uses public GitHub raw URLs to avoid fal.ai storage auth requirement.
Downloads 5-sec video clips, then Remotion assembles with audio + captions.

Usage:
  python generate_clips.py
  python generate_clips.py --aspect 9:16   (for Short3 vertical)
"""

import os
import sys
import urllib.request
import argparse
from pathlib import Path
from dotenv import load_dotenv

# Load FAL_API_KEY from automation/.env
env_path = Path(r"C:\Repos\Albatross\automation\.env")
load_dotenv(env_path)

api_key = os.environ.get("FAL_API_KEY")
if not api_key:
    print("ERROR: FAL_API_KEY not found in automation/.env")
    sys.exit(1)

os.environ["FAL_KEY"] = api_key

import fal_client

# Public GitHub raw URLs — avoids fal.ai storage auth requirement
GITHUB_RAW_BASE = "https://raw.githubusercontent.com/albatrossflyon-coder/builder-buddy-video/main/public/images"
IMAGE_URLS = [f"{GITHUB_RAW_BASE}/img{i}.png" for i in range(1, 9)]

# Keep local paths as fallback for reference
IMAGE_DIRS = [
    Path(r"C:\Repos\Albatross\builder-buddy-video\public\images"),
]

OUTPUT_DIR = Path(r"C:\Repos\Albatross\builder-buddy-video\public\clips")

# Motion prompts matched to each scene in BuilderBuddyVideo.tsx
MOTION_PROMPTS_16_9 = [
    "busy construction site, workers moving in background, dust particles floating in air, cinematic",
    "stressed contractor surrounded by paperwork, phone ringing, slight camera push in",
    "close-up of stressed contractor looking at clipboard, subtle head movement, realistic",
    "architectural blueprint slowly zooming out, technical details highlighting, dramatic",
    "AI chat interface with text appearing on screen, subtle glow animation, tech aesthetic",
    "holographic material list populating with numbers, fast calculation animation, sapphire blue",
    "wide shot of construction site with building taking shape, slow camera pan right",
    "completed building reveal at golden hour, camera sweeping upward dramatically",
]

MOTION_PROMPTS_9_16 = [
    "contractor on job site looking confident, slight camera drift, vertical frame",
    "AI assistant interface on phone screen, text appearing, vertical frame",
    "construction materials and tools closeup, subtle depth of field shift, vertical",
    "contractor walking on site, crew visible behind, natural movement, vertical",
]


def find_images(dirs: list[Path]) -> list[Path]:
    for d in dirs:
        if d.exists():
            images = sorted(d.glob("*.png")) + sorted(d.glob("*.jpg"))
            images = [i for i in images if not i.name.startswith(".")]
            if images:
                print(f"Found {len(images)} images in {d}")
                return images
    return []


def generate_clip(image_url: str, prompt: str, index: int, aspect: str) -> Path | None:
    try:
        print(f"\n[{index+1}] Sending img{index+1}.png to Seedance 2.0 ({aspect})...")
        result = fal_client.subscribe(
            "bytedance/seedance-2.0/image-to-video",
            arguments={
                "prompt": prompt,
                "image_url": image_url,
                "resolution": "1080p",
                "duration": "5",
                "aspect_ratio": aspect,
                "generate_audio": False,
            },
        )

        video_url = result["video"]["url"]
        out_path = OUTPUT_DIR / f"clip_{index+1:02d}.mp4"
        print(f"[{index+1}] Downloading to {out_path.name}...")
        urllib.request.urlretrieve(video_url, out_path)
        print(f"[{index+1}] Done.")
        return out_path

    except Exception as e:
        print(f"[{index+1}] ERROR: {e}")
        return None


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--aspect", default="16:9", choices=["16:9", "9:16"],
                        help="Aspect ratio — 16:9 for main video, 9:16 for shorts")
    parser.add_argument("--test", action="store_true",
                        help="Test mode — only generate clip 1")
    args = parser.parse_args()

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    prompts = MOTION_PROMPTS_16_9 if args.aspect == "16:9" else MOTION_PROMPTS_9_16
    urls = IMAGE_URLS[:1] if args.test else IMAGE_URLS
    clips = []

    print(f"\nGenerating {len(urls)} clip(s) at {args.aspect}...")
    print(f"Output: {OUTPUT_DIR}\n")

    for i, url in enumerate(urls):
        prompt = prompts[i] if i < len(prompts) else "subtle cinematic camera movement"
        clip = generate_clip(url, prompt, i, args.aspect)
        if clip:
            clips.append(clip)

    print(f"\n{'='*50}")
    print(f"Done! {len(clips)}/{len(urls)} clips generated.")
    print(f"Clips saved to: {OUTPUT_DIR}")
    print("\nNext step: update Remotion to use video clips instead of images,")
    print("then run: npx remotion render MainVideo out/main_video.mp4")


if __name__ == "__main__":
    main()
