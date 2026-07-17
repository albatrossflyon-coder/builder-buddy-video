"""
Albatross AI — Talking Head Pipeline
1. Converts img21.jpg (albatross portrait) to a looping video via ffmpeg
2. Sends that video + main.m4a to LatentSync on HuggingFace (free)
3. Downloads the lip-synced output to public/clips/albatross_talking.mp4

Run: python run_lipsync.py
"""

import os
import sys
import subprocess
from pathlib import Path
from dotenv import load_dotenv

# Load HF token
load_dotenv(Path(r"C:\Repos\automation\.env"))
HF_TOKEN = os.environ.get("HF_TOKEN")
if not HF_TOKEN:
    print("ERROR: HF_TOKEN not found in C:\\Repos\\automation\\.env")
    sys.exit(1)

import huggingface_hub
huggingface_hub.login(token=HF_TOKEN, add_to_git_credential=False)

from gradio_client import Client, handle_file

BASE = Path(r"C:\Repos\builder-buddy-video")
IMAGE   = BASE / "public" / "images" / "img21.jpg"
AUDIO   = BASE / "public" / "audio" / "main.m4a"
TEMP_VIDEO = BASE / "public" / "clips" / "albatross_loop.mp4"
OUTPUT  = BASE / "public" / "clips" / "albatross_talking.mp4"

OUTPUT.parent.mkdir(parents=True, exist_ok=True)


def make_loop_video():
    """Convert static albatross portrait into a short looping video for LatentSync."""
    print("Step 1 — Creating loop video from img21.jpg...")

    # Get audio duration so the loop matches
    result = subprocess.run([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(AUDIO)
    ], capture_output=True, text=True)

    duration = float(result.stdout.strip()) if result.stdout.strip() else 60.0
    duration = min(duration, 30.0)  # LatentSync has a ~30s limit
    print(f"   Using duration: {duration:.1f}s (capped at 30s)")

    # Convert jpg to clean png first (ffmpeg misreads .jpg extension)
    clean_png = BASE / "public" / "clips" / "albatross_clean.png"
    subprocess.run([
        "ffmpeg", "-y", "-i", str(IMAGE),
        "-vf", "scale=512:512",
        str(clean_png)
    ], check=True, capture_output=True)

    # Build a simple static loop — LatentSync needs the face, not motion
    subprocess.run([
        "ffmpeg", "-y",
        "-loop", "1",
        "-i", str(clean_png),
        "-t", str(duration),
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-r", "25",
        "-vf", "scale=512:512",
        str(TEMP_VIDEO)
    ], check=True, capture_output=True)
    print(f"   Loop video saved: {TEMP_VIDEO.name}")


def run_lipsync():
    """Send loop video + audio to LatentSync on HuggingFace."""
    print("\nStep 2 — Uploading to LatentSync (fffiloni/LatentSync)...")
    print("   This may take a few minutes depending on queue...")

    c = Client("fffiloni/LatentSync", verbose=False)

    result = c.predict(
        input_video_path=handle_file(str(TEMP_VIDEO)),
        input_audio_path=handle_file(str(AUDIO)),
        api_name="/generate_lip_sync_video"
    )

    # Result is a file path on the HF server — gradio_client downloads it
    output_path = Path(result)
    if output_path.exists():
        import shutil
        shutil.copy(output_path, OUTPUT)
        print(f"\nDone! Lip-synced video saved to:\n  {OUTPUT}")
    else:
        print(f"\nDone! Output at: {result}")


if __name__ == "__main__":
    make_loop_video()
    run_lipsync()
