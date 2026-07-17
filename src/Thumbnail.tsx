import { staticFile } from 'remotion';

export const Thumbnail: React.FC = () => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', backgroundColor: '#000' }}>
      {/* Background image */}
      <img
        src={staticFile('images/img9.png')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(0.55)',
        }}
      />

      {/* Dark gradient overlay — heavier at top and bottom */}
      <div style={{
        position: 'absolute', inset: 0,
        background: [
          'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 35%, transparent 55%, rgba(0,0,0,0.75) 100%)',
        ].join(', '),
      }} />

      {/* Top label */}
      <div style={{
        position: 'absolute', top: 52, left: 60,
        background: 'linear-gradient(135deg, #0055cc, #0099ff)',
        color: '#fff',
        fontSize: 38,
        fontFamily: '"Arial Black", sans-serif',
        fontWeight: 900,
        padding: '10px 28px',
        borderRadius: 8,
        letterSpacing: 2,
        textTransform: 'uppercase',
      }}>
        Builder Buddy AI
      </div>

      {/* Main headline */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: 60,
        right: 60,
        transform: 'translateY(-58%)',
        textAlign: 'center',
      }}>
        <div style={{
          color: '#FFD700',
          fontSize: 112,
          fontFamily: '"Arial Black", "Helvetica Neue", sans-serif',
          fontWeight: 900,
          lineHeight: 1.05,
          textShadow: '0 4px 32px rgba(0,0,0,0.95), 0 2px 8px rgba(0,0,0,1)',
          letterSpacing: -1,
        }}>
          AI Does Your
        </div>
        <div style={{
          color: '#ffffff',
          fontSize: 112,
          fontFamily: '"Arial Black", "Helvetica Neue", sans-serif',
          fontWeight: 900,
          lineHeight: 1.05,
          textShadow: '0 4px 32px rgba(0,0,0,0.95), 0 2px 8px rgba(0,0,0,1)',
          letterSpacing: -1,
        }}>
          Bids For FREE
        </div>
      </div>

      {/* Bottom URL */}
      <div style={{
        position: 'absolute', bottom: 48, left: 0, right: 0,
        textAlign: 'center',
      }}>
        <span style={{
          color: '#ffffff',
          fontSize: 44,
          fontFamily: '"Arial Black", sans-serif',
          fontWeight: 900,
          opacity: 0.9,
          textShadow: '0 2px 12px rgba(0,0,0,0.9)',
          letterSpacing: 1,
        }}>
          albatrossai.online
        </span>
      </div>
    </div>
  );
};

// Short1 — "The Pitch" thumbnail (9:16)
export const ThumbnailShort1: React.FC = () => (
  <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', backgroundColor: '#000' }}>
    <img src={staticFile('images/img2.png')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5)' }} />
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 40%, transparent 55%, rgba(0,0,0,0.8) 100%)' }} />
    <div style={{ position: 'absolute', top: 80, left: 50, right: 50, textAlign: 'center' }}>
      <div style={{ color: '#FFD700', fontSize: 88, fontFamily: '"Arial Black", sans-serif', fontWeight: 900, lineHeight: 1.05, textShadow: '0 4px 24px rgba(0,0,0,1)' }}>What If AI</div>
      <div style={{ color: '#ffffff', fontSize: 88, fontFamily: '"Arial Black", sans-serif', fontWeight: 900, lineHeight: 1.05, textShadow: '0 4px 24px rgba(0,0,0,1)' }}>Handled</div>
      <div style={{ color: '#00ff88', fontSize: 88, fontFamily: '"Arial Black", sans-serif', fontWeight: 900, lineHeight: 1.05, textShadow: '0 4px 24px rgba(0,0,0,1)' }}>One Thing?</div>
    </div>
    <div style={{ position: 'absolute', bottom: 60, left: 0, right: 0, textAlign: 'center' }}>
      <span style={{ color: '#fff', fontSize: 38, fontFamily: '"Arial Black", sans-serif', fontWeight: 900, opacity: 0.9, textShadow: '0 2px 12px rgba(0,0,0,0.9)' }}>albatrossai.online</span>
    </div>
  </div>
);

// Short3 — "The Deflection" thumbnail (9:16)
export const ThumbnailShort3: React.FC = () => (
  <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', backgroundColor: '#000' }}>
    <img src={staticFile('images/img15.png')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5)' }} />
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 40%, transparent 55%, rgba(0,0,0,0.8) 100%)' }} />
    <div style={{ position: 'absolute', top: 80, left: 50, right: 50, textAlign: 'center' }}>
      <div style={{ color: '#FFD700', fontSize: 80, fontFamily: '"Arial Black", sans-serif', fontWeight: 900, lineHeight: 1.1, textShadow: '0 4px 24px rgba(0,0,0,1)' }}>AI That</div>
      <div style={{ color: '#ffffff', fontSize: 80, fontFamily: '"Arial Black", sans-serif', fontWeight: 900, lineHeight: 1.1, textShadow: '0 4px 24px rgba(0,0,0,1)' }}>Stays In</div>
      <div style={{ color: '#00ff88', fontSize: 80, fontFamily: '"Arial Black", sans-serif', fontWeight: 900, lineHeight: 1.1, textShadow: '0 4px 24px rgba(0,0,0,1)' }}>Its Lane</div>
    </div>
    <div style={{ position: 'absolute', bottom: 60, left: 0, right: 0, textAlign: 'center' }}>
      <span style={{ color: '#fff', fontSize: 38, fontFamily: '"Arial Black", sans-serif', fontWeight: 900, opacity: 0.9, textShadow: '0 2px 12px rgba(0,0,0,0.9)' }}>albatrossai.online</span>
    </div>
  </div>
);
