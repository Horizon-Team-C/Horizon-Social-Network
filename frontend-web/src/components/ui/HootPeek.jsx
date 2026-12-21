import Mascot from '../auth/Mascot';

// Hoot's head and cap only, to sit on the top edge of a card ("peeking over").
export default function HootPeek({ className = '', size = 84, mood = 'idle' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden ${className}`}
      style={{ width: size, height: Math.round(size * 0.6) }}
    >
      <Mascot mood={mood} className="w-full" />
    </div>
  );
}