import { Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

interface ShortProps {
  audioFile: string;
  images: string[];
  durationInFrames: number;
  captions: [number, number, string][];
  [key: string]: unknown;
}

const kenBurnsSet = [
  { startScale: 1.0, endScale: 1.15, startX: '0%',  endX: '-5%' },
  { startScale: 1.15, endScale: 1.0, startX: '-5%', endX: '0%'  },
  { startScale: 1.0, endScale: 1.12, startX: '3%',  endX: '-3%' },
];

const OVERLAP = 20;
const FADE = 15;

export const Short: React.FC<ShortProps> = ({ audioFile, images, durationInFrames, captions }) => {
  const frame = useCurrentFrame();
  const imgDur = Math.floor(durationInFrames / images.length);
  const endStart = durationInFrames - 60;

  const activeCaption = captions.find(([s, e]) => frame >= s && frame < e);
  const captionOpacity = activeCaption
    ? (() => {
        const dur = activeCaption[1] - activeCaption[0];
        const fade = Math.min(FADE, Math.floor(dur / 2) - 1);
        return interpolate(frame,
          [activeCaption[0], activeCaption[0] + fade, activeCaption[1] - fade, activeCaption[1]],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
      })()
    : 0;

  const urlOpacity = interpolate(frame, [endStart, endStart + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#000', position: 'relative', overflow: 'hidden' }}>
      <Audio src={staticFile(audioFile)} />

      {images.map((src, i) => {
        const start = i * imgDur;
        const kb = kenBurnsSet[i % kenBurnsSet.length];
        const localFrame = frame - start;
        const progress = Math.max(0, Math.min(1, localFrame / (imgDur + OVERLAP)));
        const scale = interpolate(progress, [0, 1], [kb.startScale, kb.endScale]);
        const xPct = parseFloat(kb.startX) + (parseFloat(kb.endX) - parseFloat(kb.startX)) * progress;
        const opacity = interpolate(frame,
          [start, start + OVERLAP, start + imgDur, start + imgDur + OVERLAP],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        return (
          <div key={i} style={{ position: 'absolute', inset: 0, opacity }}>
            <img
              src={staticFile(src)}
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                transform: `scale(${scale}) translateX(${xPct}%)`,
                transformOrigin: 'center center',
              }}
            />
          </div>
        );
      })}

      {/* Cinematic gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.65) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Captions */}
      {activeCaption && (
        <div style={{
          position: 'absolute', bottom: 160, left: 30, right: 30,
          textAlign: 'center', opacity: captionOpacity,
        }}>
          <span style={{
            backgroundColor: 'rgba(0,0,0,0.75)',
            color: '#fff',
            fontSize: 52,
            fontFamily: 'Arial Black, sans-serif',
            fontWeight: 900,
            padding: '10px 20px',
            borderRadius: 6,
            lineHeight: 1.4,
          }}>
            {activeCaption[2]}
          </span>
        </div>
      )}

      {/* URL — last 2 seconds */}
      <div style={{
        position: 'absolute', bottom: 80, left: 0, right: 0,
        textAlign: 'center', opacity: urlOpacity,
      }}>
        <span style={{
          backgroundColor: '#0077cc',
          color: '#fff',
          fontSize: 46,
          fontFamily: 'Arial Black, sans-serif',
          fontWeight: 900,
          padding: '12px 30px',
          borderRadius: 8,
        }}>
          albatrossai.online
        </span>
      </div>

      {/* Like & Subscribe — last 2 seconds */}
      <div style={{
        position: 'absolute', top: 60, left: 0, right: 0,
        textAlign: 'center', opacity: urlOpacity,
      }}>
        <span style={{
          backgroundColor: '#ff0000',
          color: '#fff',
          fontSize: 36,
          fontFamily: 'Arial Black, sans-serif',
          fontWeight: 900,
          padding: '10px 24px',
          borderRadius: 6,
        }}>
          👍 Like & Subscribe
        </span>
      </div>
    </div>
  );
};
