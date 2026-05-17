import { Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const IMAGES = ['img1.png','img2.png','img3.png','img4.png','img5.png','img6.png','img7.png','img8.png'];
const TOTAL_FRAMES = 2100;
const IMG_DUR = Math.floor(TOTAL_FRAMES / IMAGES.length); // ~262 frames each
const OVERLAP = 30;

// Ken Burns directions alternate: zoom-in-left, zoom-in-right, zoom-out-center
const kenBurns = [
  { startScale: 1.0, endScale: 1.12, startX: '0%',   endX: '-4%'  },
  { startScale: 1.12, endScale: 1.0, startX: '-4%',  endX: '0%'   },
  { startScale: 1.0, endScale: 1.1,  startX: '2%',   endX: '-2%'  },
  { startScale: 1.1, endScale: 1.0,  startX: '-2%',  endX: '2%'   },
  { startScale: 1.0, endScale: 1.12, startX: '-3%',  endX: '3%'   },
  { startScale: 1.12, endScale: 1.0, startX: '3%',   endX: '-3%'  },
  { startScale: 1.0, endScale: 1.1,  startX: '0%',   endX: '-3%'  },
  { startScale: 1.1, endScale: 1.0,  startX: '-3%',  endX: '0%'   },
];

// Captions: [startFrame, endFrame, text] — re-transcribed from audio 2026-05-14
const CAPTIONS: [number, number, string][] = [
  [0,   100,  "You're on the job site."],
  [100, 177,  "Crew's asking questions. Phone's ringing."],
  [177, 241,  "Bid that job by five."],
  [241, 320,  "Every contractor knows the feeling."],
  [320, 403,  "You can't be everywhere at once."],
  [403, 476,  "Hiring help costs more than the job pays."],
  [476, 580,  "Meet Builder Buddy. Your AI construction assistant."],
  [580, 740,  "Available 24/7. No salary. No sick days."],
  [740, 780,  "No attitude."],
  [780, 843,  "We asked him where the party was."],
  [843, 920,  '"That\'s outside my wheelhouse."'],
  [920, 970,  "I stick to construction."],
  [970, 1036, "He stays in his lane."],
  [1036,1123, "Then we asked about a 20×20 addition."],
  [1123,1209, "Two rooms. Two ceiling fans. Full electrical."],
  [1209,1340, "In seconds — foundation specs, stud counts, electrical code."],
  [1340,1402, "Full material takeoff with cost."],
  [1402,1500, "A $500 estimator charges for that."],
  [1500,1592, "Builder Buddy did it for free."],
  [1592,1660, "No install."],
  [1660,1736, "Works on your phone, tablet, laptop — right on the job site."],
  [1736,1801, "Your first five questions are on us."],
];

const FADE = 20;

export const BuilderBuddyVideo: React.FC = () => {
  const frame = useCurrentFrame();

  const activeCaption = CAPTIONS.find(([s, e]) => frame >= s && frame < e);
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

  // URL & like/subscribe appear in last 5 seconds
  const endStart = 1802; // frame where "albatrossai.online" is spoken
  const urlOpacity = interpolate(frame, [endStart, endStart + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#000', position: 'relative', overflow: 'hidden' }}>
      <Audio src={staticFile('audio/main.m4a')} />

      {/* Ken Burns images */}
      {IMAGES.map((img, i) => {
        const start = i * IMG_DUR;
        const kb = kenBurns[i];
        const localFrame = frame - start;
        const progress = Math.max(0, Math.min(1, localFrame / (IMG_DUR + OVERLAP)));
        const scale = interpolate(progress, [0, 1], [kb.startScale, kb.endScale]);
        const xStart = parseFloat(kb.startX);
        const xEnd = parseFloat(kb.endX);
        const xPct = xStart + (xEnd - xStart) * progress;
        const opacity = interpolate(frame,
          [start, start + OVERLAP, start + IMG_DUR, start + IMG_DUR + OVERLAP],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        return (
          <div key={i} style={{ position: 'absolute', inset: 0, opacity }}>
            <img
              src={staticFile(`images/${img}`)}
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                transform: `scale(${scale}) translateX(${xPct}%)`,
                transformOrigin: 'center center',
              }}
            />
          </div>
        );
      })}

      {/* Dark gradient overlay — cinematic */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Captions */}
      {activeCaption && (
        <div style={{
          position: 'absolute', bottom: 80, left: 40, right: 40,
          textAlign: 'center', opacity: captionOpacity,
        }}>
          <span style={{
            backgroundColor: 'rgba(0,0,0,0.72)',
            color: '#fff',
            fontSize: 44,
            fontFamily: 'Arial Black, sans-serif',
            fontWeight: 900,
            padding: '10px 24px',
            borderRadius: 6,
            lineHeight: 1.4,
          }}>
            {activeCaption[2]}
          </span>
        </div>
      )}

      {/* URL — last 5 seconds only */}
      <div style={{
        position: 'absolute', bottom: 40, left: 0, right: 0,
        textAlign: 'center', opacity: urlOpacity,
      }}>
        <span style={{
          backgroundColor: '#0077cc',
          color: '#fff',
          fontSize: 38,
          fontFamily: 'Arial Black, sans-serif',
          fontWeight: 900,
          padding: '10px 32px',
          borderRadius: 8,
          letterSpacing: 1,
        }}>
          albatrossai.online
        </span>
      </div>

      {/* Like & Subscribe — last 5 seconds */}
      <div style={{
        position: 'absolute', top: 40, right: 40,
        textAlign: 'center', opacity: urlOpacity,
      }}>
        <span style={{
          backgroundColor: '#ff0000',
          color: '#fff',
          fontSize: 28,
          fontFamily: 'Arial Black, sans-serif',
          fontWeight: 900,
          padding: '8px 20px',
          borderRadius: 6,
        }}>
          👍 Like & Subscribe
        </span>
      </div>
    </div>
  );
};
