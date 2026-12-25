import './ui-motion.css';

// Star Border button in the brand palette, now with tiny sparkles. Passes all props to <button>.
export default function StarBorder({ children, className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      aria-busy={props.disabled || undefined}
      className={`star-btn ui-press ${className}`}
      {...props}
    >
      <span className="star-glow star-glow-bottom" aria-hidden="true" />
      <span className="star-glow star-glow-top" aria-hidden="true" />
      <span className="star-spark star-spark-1" aria-hidden="true" />
      <span className="star-spark star-spark-2" aria-hidden="true" />
      <span className="star-spark star-spark-3" aria-hidden="true" />
      <span className="star-inner">{children}</span>
    </button>
  );
}