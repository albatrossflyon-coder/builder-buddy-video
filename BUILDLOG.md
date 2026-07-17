# Build Log — builder-buddy-video

Remotion video project for Builder Buddy content. Produces short-form and long-form videos.

## What This Is
A Remotion (React-based video framework) project. Renders MP4 videos from code — captions baked in via Whisper transcription.

## Videos
| Name | File | Frames | Status |
|------|------|--------|--------|
| Short1 "The Pitch" | short1.m4a | ~390 | Ready to render — OVERDUE |
| Short2 "The Estimate" | short2.m4a | ~390 | Rendered + Posted ✓ (YouTube + LinkedIn + Facebook + X + Threads) |
| Short3 "The Deflection" | short3.m4a | ~630 | Ready to render — due Wed May 20 |
| Main Video | main.m4a | 2100 | **Rendered ✓ — out/main_video.mp4 (85.3 MB) — 2026-05-18** |

## YouTube
- Short2 live: https://youtube.com/shorts/8Cs3ZFED8A4
- Channel: @albatrossagent

## Output Folder
Renamed to "Finished Shorts and Videos" — desktop shortcut "Builder Buddy Videos" created.

---

## Changelog

### 2026-05-18
- **Fixed KB array mismatch** — `BuilderBuddyVideo.tsx` KB had 18 entries for 17 images. Removed last entry (`sS:1.08, eS:1.00, sX:3, eX:0, sY:1, eY:-2`). Comments updated. File: `src/BuilderBuddyVideo.tsx`
- **Removed rejected images** — img10, img13, img14, img21 removed from IMAGES array in prior sessions. Final array is 17 images.
- **Created Thumbnail composition** — new file `src/Thumbnail.tsx`. Registered in `src/Root.tsx` as 1280×720 still. Uses img9 background, gold/white headline "AI Does Your Bids For FREE", albatrossai.online URL.
- **Rendered thumbnail** — `out/thumbnail.png` (2026-05-18 ~11:00 AM)
- **Rendered Main Video** — `out/main_video.mp4`, 85.3 MB, 2100 frames @ 30fps = 70s (2026-05-18 11:00 AM)

### 2026-05-18 (continued)
- **Rendered Short1** — `out/short1.mp4` (14.5 MB)
- **Rendered Short3** — `out/short3.mp4` (18.6 MB)
- **Created ThumbnailShort1** — `src/Thumbnail.tsx` — vertical 1080×1920, img2 bg, "What If AI / Handled / One Thing?"
- **Created ThumbnailShort3** — `src/Thumbnail.tsx` — vertical 1080×1920, img15 bg, "AI That / Stays In / Its Lane"
- **Rendered thumbnail_short1.png** — `out/thumbnail_short1.png`
- **Rendered thumbnail_short3.png** — `out/thumbnail_short3.png`

### 2026-05-18 (final)
- **Zernio wired** — @albatrossagent YouTube connected, all 8 platforms in route.ts
- **Upload-Post route built** — /api/upload-post/route.ts, fallback for all platforms including YouTube video upload
- **PostingPanel expanded** — 10 platforms, video URL field, 3-service toggle (Zernio / Upload-Post / Socialync)
- **Short1 social post scheduled** — Zernio, 6 platforms, Thu May 21 12:00 CT (auto-fires)
- **Short3 social post scheduled** — Zernio, 6 platforms, Sat May 23 12:00 CT (auto-fires)

## Pending
- [ ] Upload short1.mp4 to YouTube @albatrossagent before Thu May 21 — thumbnail: out/thumbnail_short1.png
- [ ] Upload short3.mp4 to YouTube @albatrossagent before Sat May 23 — thumbnail: out/thumbnail_short3.png
- [ ] Fire Zernio PostingPanel post for main video when YouTube URL is confirmed live
- [ ] Better video rendering — CapCut + Seedance 2.0 (free, already on Rockport 1) for next video batch
