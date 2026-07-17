import { Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

// 17 images: img1-8 (scene) + img9,11,12,15,16,17,18,19,20 (agentic albatross)
// Ordered to follow the narrative arc of main.m4a
const IMAGES = [
  'images/img1.png',   // construction site — "You're on the job site"
  'images/img2.png',   // stressed contractor — "Crew's asking questions"
  'images/img3.png',   // contractor clipboard — "Bid that job by five"
  'images/img4.png',   // blueprints — "Every contractor knows the feeling"
  'images/img9.png',   // cyberpunk albatross city — "Meet Builder Buddy"
  'images/img11.png',  // albatrosses flying — "Available 24/7. No salary. No sick days."
  'images/img15.png',  // factory albatross — "No attitude"
  'images/img5.png',   // AI interface — "We asked him..."
  'images/img12.png',  // data console albatross — "He stays in his lane"
  'images/img6.png',   // construction wide — "20×20 addition"
  'images/img7.png',   // building frame — "Two rooms, two ceiling fans"
  'images/img8.png',   // building reveal — "In seconds — foundation specs"
  'images/img17.png',  // security albatross — "Full material takeoff"
  'images/img19.png',  // lab albatross — "A $500 estimator"
  'images/img16.png',  // albatross swarm — "Builder Buddy did it for free"
  'images/img18.png',  // powerful albatross — "Works on your phone..."
  'images/img20.png',  // flying albatross — end card B-roll
];

const TOTAL_FRAMES = 2100;
const IMG_DUR = Math.floor(TOTAL_FRAMES / IMAGES.length); // ~116 frames = ~3.9s each
const OVERLAP = 20;

// 17 distinct Ken Burns moves — variety of zoom, pan, diagonal
const KB = [
  { sS: 1.00, eS: 1.10, sX:  0, eX: -4, sY:  0, eY: -2 },
  { sS: 1.10, eS: 1.00, sX: -3, eX:  0, sY: -2, eY:  0 },
  { sS: 1.00, eS: 1.08, sX:  3, eX: -3, sY:  0, eY:  0 },
  { sS: 1.08, eS: 1.00, sX:  0, eX:  3, sY: -1, eY:  1 },
  { sS: 1.00, eS: 1.12, sX: -2, eX:  2, sY:  2, eY: -2 },
  { sS: 1.05, eS: 1.00, sX:  0, eX:  0, sY: -3, eY:  0 },
  { sS: 1.00, eS: 1.10, sX:  4, eX:  0, sY:  0, eY:  2 },
  { sS: 1.10, eS: 1.00, sX: -4, eX:  0, sY:  2, eY:  0 },
  { sS: 1.00, eS: 1.08, sX:  0, eX: -3, sY: -2, eY:  2 },
  { sS: 1.08, eS: 1.00, sX:  2, eX: -2, sY:  0, eY: -1 },
  { sS: 1.00, eS: 1.12, sX: -3, eX:  3, sY:  1, eY: -1 },
  { sS: 1.12, eS: 1.00, sX:  3, eX: -3, sY: -1, eY:  1 },
  { sS: 1.00, eS: 1.06, sX:  0, eX:  0, sY:  3, eY: -1 },
  { sS: 1.06, eS: 1.00, sX: -2, eX:  2, sY: -2, eY:  0 },
  { sS: 1.00, eS: 1.10, sX:  2, eX: -4, sY:  0, eY:  0 },
  { sS: 1.10, eS: 1.00, sX: -4, eX:  2, sY:  0, eY:  0 },
  { sS: 1.00, eS: 1.08, sX:  0, eX:  3, sY: -3, eY:  1 },
];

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

const FADE = 18;
const URL_START = 1802;

export const BuilderBuddyVideo: React.FC = () => {
  const frame = useCurrentFrame();

  const activeCaption = CAPTIONS.find(([s, e]) => frame >= s && frame < e);

  const captionOpacity = activeCaption
    ? (() => {
        const dur = activeCaption[1] - activeCaption[0];
        const fade = Math.min(FADE, Math.floor(dur / 3));
        return interpolate(
          frame,
          [activeCaption[0], activeCaption[0] + fade, activeCaption[1] - fade, activeCaption[1]],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
      })()
    : 0;

  const urlOpacity = interpolate(frame, [URL_START, URL_START + 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#000', position: 'relative', overflow: 'hidden' }}>
      <Audio src={staticFile('audio/main.m4a')} />

      {IMAGES.map((img, i) => {
        const start = i * IMG_DUR;
        const kb    = KB[i];
        const prog  = Math.max(0, Math.min(1, (frame - start) / (IMG_DUR + OVERLAP)));
        const scale = interpolate(prog, [0, 1], [kb.sS, kb.eS]);
        const tx    = kb.sX + (kb.eX - kb.sX) * prog;
        const ty    = kb.sY + (kb.eY - kb.sY) * prog;
        const opacity = interpolate(
          frame,
          [start, start + OVERLAP, start + IMG_DUR, start + IMG_DUR + OVERLAP],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        return (
          <div key={i} style={{ position: 'absolute', inset: 0, opacity }}>
            <img
              src={staticFile(img)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${scale}) translate(${tx}%, ${ty}%)`,
                transformOrigin: 'center center',
              }}
            />
          </div>
        );
      })}

      {/* Cinematic vignette + bottom gradient for captions */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: [
          'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)',
          'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 25%, transparent 60%, rgba(0,0,0,0.75) 100%)',
        ].join(', '),
      }} />

      {/* Captions */}
      {activeCaption && (
        <div style={{
          position: 'absolute', bottom: 90, left: 60, right: 60,
          textAlign: 'center', opacity: captionOpacity,
        }}>
          <span style={{
            backgroundColor: 'rgba(0,0,0,0.75)',
            color: '#ffffff',
            fontSize: 46,
            fontFamily: '"Arial Black", "Helvetica Neue", sans-serif',
            fontWeight: 900,
            padding: '12px 28px',
            borderRadius: 8,
            lineHeight: 1.35,
            letterSpacing: 0.5,
            textShadow: '0 2px 8px rgba(0,0,0,0.9)',
          }}>
            {activeCaption[2]}
          </span>
        </div>
      )}

      {/* URL end card */}
      <div style={{
        position: 'absolute', bottom: 44, left: 0, right: 0,
        textAlign: 'center', opacity: urlOpacity,
      }}>
        <span style={{
          background: 'linear-gradient(135deg, #0055cc, #0099ff)',
          color: '#fff',
          fontSize: 40,
          fontFamily: '"Arial Black", sans-serif',
          fontWeight: 900,
          padding: '12px 36px',
          borderRadius: 10,
          letterSpacing: 1.5,
          boxShadow: '0 4px 24px rgba(0,100,255,0.45)',
        }}>
          albatrossai.online
        </span>
      </div>

      {/* Subscribe badge */}
      <div style={{
        position: 'absolute', top: 44, right: 44,
        opacity: urlOpacity,
      }}>
        <span style={{
          background: 'linear-gradient(135deg, #cc0000, #ff3333)',
          color: '#fff',
          fontSize: 28,
          fontFamily: '"Arial Black", sans-serif',
          fontWeight: 900,
          padding: '10px 22px',
          borderRadius: 8,
          boxShadow: '0 4px 16px rgba(200,0,0,0.4)',
        }}>
          👍 Like & Subscribe
        </span>
      </div>
    </div>
  );
};
