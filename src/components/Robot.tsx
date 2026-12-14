import type { Mood } from "../types";

export default function Robot({ mood }: { mood: Mood }) {
  const eyes =
    mood === "happy" ? (
      <path d="M62 78q8-12 16 0M102 78q8-12 16 0" stroke="#7dd3fc" strokeWidth="5" fill="none" strokeLinecap="round" />
    ) : mood === "sad" ? (
      <>
        <path d="M62 82h16M102 82h16" stroke="#7dd3fc" strokeWidth="5" strokeLinecap="round" />
        <path d="M80 70l-18-6M100 70l18-6" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" />
      </>
    ) : (
      <g className="blink">
        <circle cx="70" cy="78" r="8" fill="#7dd3fc" />
        <circle cx="110" cy="78" r="8" fill="#7dd3fc" />
      </g>
    );
  const mouth = mood === "happy" ? "M72 104q18 16 36 0" : mood === "sad" ? "M74 114q16-14 32 0" : "M76 108h28";
  const lamp = mood === "happy" ? "#4ade80" : mood === "sad" ? "#f87171" : "#3B82F6";
  return (
    <div className={(mood === "sad" ? "shake " : mood === "happy" ? "hop " : "bob ") + "w-40 h-40 sm:w-56 sm:h-56"}>
      <svg viewBox="0 0 180 200" className="w-full h-full" role="img" aria-label="Robot tutor">
        <line x1="90" y1="14" x2="90" y2="34" stroke="#3B82F6" strokeWidth="4" />
        <circle cx="90" cy="12" r="7" fill={lamp} className="lamp" />
        <rect x="40" y="34" width="100" height="90" rx="26" fill="#182844" stroke="#3B82F6" strokeWidth="3" />
        <rect x="52" y="52" width="76" height="62" rx="16" fill="#081021" />
        {eyes}
        <path d={mouth} stroke="#7dd3fc" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="55" y="130" width="70" height="56" rx="16" fill="#132038" stroke="#2563EB" strokeWidth="3" />
        <circle cx="90" cy="158" r="9" fill="#2563EB" className="lamp" />
        <rect x="28" y="134" width="20" height="36" rx="10" fill="#182844" stroke="#2563EB" strokeWidth="2" />
        <rect x="132" y="134" width="20" height="36" rx="10" fill="#182844" stroke="#2563EB" strokeWidth="2" className={mood === "happy" ? "wave" : ""} />
      </svg>
    </div>
  );
}
