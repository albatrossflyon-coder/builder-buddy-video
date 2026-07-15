<p align="center">
  <img src="docs/banner.png" alt="Builder Buddy AI" width="100%"/>
</p>

# Builder Buddy Video

An AI video production pipeline for Builder Buddy content — renders main videos and short-form clips from code, with captions baked in via Whisper transcription, then posts across 8 social platforms automatically.

## What This Is

Built on [Remotion](https://www.remotion.dev) (React-based video framework), rendering MP4s programmatically rather than by hand in a video editor. Compositions live in `src/`.

## Pipeline

- **Video compositions** (`src/`) — `BuilderBuddyVideo.tsx` for the main video, `Thumbnail.tsx` for YouTube thumbnails (16:9 landscape + 9:16 vertical for Shorts)
- **`generate_clips.py`** — clip generation
- **`run_lipsync.py`** / **`run_svd.py`** — lipsync and video synthesis steps
- **Zernio + Upload-Post** — auto-posts finished videos across YouTube, LinkedIn, Facebook, X, and Threads

## Commands

```bash
npm i                  # install dependencies
npm run dev             # live preview
npx remotion render     # render a composition to MP4
```

## Status

Main video and 2 shorts rendered and posted (YouTube: [@albatrossagent](https://youtube.com/@albatrossagent)). See `BUILDLOG.md` for the full session-by-session history.
