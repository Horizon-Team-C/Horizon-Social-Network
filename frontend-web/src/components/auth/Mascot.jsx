import { useEffect, useRef, useState } from 'react';
import '../../theme/theme.css';
import './auth-motion.css';

// Hoot, the Horizon mascot: a studious owl in a graduation cap.
// Decorative (aria-hidden): the form never depends on him.
// mood: idle | watch (looks at the field) | hide (covers eyes for passwords)
//       peek (password revealed) | oops (error) | cheer (success)
const LOOK = {
  idle: [0, 0],
  watch: [-4, 3],
  hide: [0, 0],
  peek: [-3, 4],
  oops: [0, 3],
  cheer: [0, -2],
};

// Palette helpers (inline styles beat the .hz-line fill reset)
const WING = { fill: '#1E40AF' };
const SKY_HAND = { fill: '#93C5FD' };
const BELLY = { fill: '#F4F8FF' };

export default function Mascot({ mood = 'idle', className = '' }) {
  const [poked, setPoked] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const poke = () => {
    setPoked(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPoked(false), 700);
  };

  const shown = poked ? 'cheer' : mood;
  const [lx, ly] = LOOK[shown] || LOOK.idle;

  return (
    <div className={`hz-mascot ${className}`} onClick={poke} aria-hidden="true">
      <div className="hz-mascot-inner" data-mood={shown} style={{ '--lx': `${lx}px`, '--ly': `${ly}px` }}>
        <svg viewBox="0 0 200 200" focusable="false">
          {/* Feet */}
          <ellipse cx="82" cy="180" rx="13" ry="6" className="hz-line hz-thin hz-f-orange" />
          <ellipse cx="118" cy="180" rx="13" ry="6" className="hz-line hz-thin hz-f-orange" />

          {/* Body */}
          <ellipse cx="100" cy="114" rx="62" ry="66" className="hz-line hz-f-blue" />
          <path d="M52 84 Q56 62 76 52" className="hz-hl" />

          {/* Belly + little feather marks */}
          <ellipse cx="100" cy="146" rx="34" ry="30" className="hz-line hz-thin" style={BELLY} />
          <path d="M88 142 Q93 148 98 142 M102 142 Q107 148 112 142 M95 156 Q100 162 105 156" className="hz-line hz-thin" />

          {/* Side wings */}
          <ellipse cx="42" cy="128" rx="13" ry="28" transform="rotate(8 42 128)" className="hz-line hz-thin" style={WING} />
          <ellipse cx="158" cy="128" rx="13" ry="28" transform="rotate(-8 158 128)" className="hz-line hz-thin" style={WING} />

          {/* Cheeks */}
          <ellipse cx="56" cy="124" rx="9" ry="5.5" className="hz-f-orange" opacity="0.7" />
          <ellipse cx="144" cy="124" rx="9" ry="5.5" className="hz-f-orange" opacity="0.7" />

          {/* Eyes */}
          {[78, 122].map((cx) => (
            <g key={cx} className="hz-eye-ball">
              <circle cx={cx} cy="102" r="19" className="hz-line hz-thin hz-f-white" />
              <g className="hz-pupil">
                <circle cx={cx} cy="104" r="8" className="hz-f-ink" />
                <circle cx={cx + 3} cy="101" r="2.6" className="hz-f-white" />
              </g>
            </g>
          ))}

          {/* Worried brows (shown on error) */}
          <g className="hz-brows">
            <path d="M58 84 L88 76" className="hz-line hz-thin" />
            <path d="M112 76 L142 84" className="hz-line hz-thin" />
          </g>

          {/* Beak: closed, or open when cheering */}
          {shown === 'cheer' ? (
            <g>
              <path d="M90 116 L110 116 L100 126 Z" className="hz-line hz-thin hz-f-orange" />
              <path d="M92 126 L108 126 L100 138 Z" className="hz-line hz-thin hz-f-orange" />
              <path d="M94 126 L106 126 L100 132 Z" className="hz-f-ink" />
            </g>
          ) : shown === 'oops' ? (
            <path d="M92 120 L108 120 L100 130 Z" className="hz-line hz-thin hz-f-orange" />
          ) : (
            <path d="M91 116 L109 116 L100 132 Z" className="hz-line hz-thin hz-f-orange" />
          )}

          {/* Graduation cap */}
          <g>
            <path d="M72 52 V64 Q100 78 128 64 V52" className="hz-line hz-f-blue" style={{ fill: '#1E3A8A' }} />
            <path d="M48 46 L100 24 L152 46 L100 68 Z" className="hz-line hz-f-yellow" />
            <path d="M100 46 L142 52 V74" className="hz-line hz-thin" />
            <circle cx="142" cy="77" r="5" className="hz-line hz-thin hz-f-orange" />
          </g>

          {/* Hands: wings that slide up to cover the eyes while a password is typed */}
          <g className="hz-hand hz-hand-l">
            <ellipse cx="78" cy="102" rx="23" ry="21" className="hz-line" style={SKY_HAND} />
            <path d="M64 96 Q68 89 77 89" className="hz-hl hz-thin" />
          </g>
          <g className="hz-hand hz-hand-r">
            <ellipse cx="122" cy="102" rx="23" ry="21" className="hz-line" style={SKY_HAND} />
            <path d="M108 96 Q112 89 121 89" className="hz-hl hz-thin" />
          </g>
        </svg>
      </div>
    </div>
  );
}