// Stilurile inline nu pot defini @keyframes, așa că le injectăm printr-un <style>.
export default function Keyframes() {
  return (
    <style>{`
      @keyframes advent-twinkle {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.35; transform: scale(0.8); }
      }
      @keyframes advent-lid {
        0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
        35%  { transform: translateY(-25%) rotate(-3deg); opacity: 1; }
        100% { transform: translateY(-140%) rotate(-28deg); opacity: 0; }
      }
      @keyframes advent-shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-3%) rotate(-1.5deg); }
        40% { transform: translateX(3%) rotate(1.5deg); }
        60% { transform: translateX(-2%) rotate(-1deg); }
        80% { transform: translateX(2%) rotate(1deg); }
      }
      @keyframes advent-sparkle {
        0%   { transform: translate(-50%, 0) scale(0.3); opacity: 0; }
        40%  { opacity: 1; }
        100% { transform: translate(-50%, -160%) scale(1.3); opacity: 0; }
      }
      @keyframes advent-pop-in {
        from { opacity: 0; transform: scale(0.9) translateY(12px); }
        to   { opacity: 1; transform: none; }
      }
      @media (prefers-reduced-motion: reduce) {
        * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
      }
    `}</style>
  );
}
