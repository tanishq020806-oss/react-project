import { useEffect, useRef } from "react";

const VIBE_CARDS = [
  { emoji: "🧠", title: "Big Brain Mode", sub: "Actually intelligent" },
  { emoji: "🎭", title: "Unhinged Energy", sub: "Chaotic good" },
  { emoji: "💅", title: "Main Character", sub: "Understood the assignment" },
];

export default function StartScreen({ onStart }) {
  const btnRef = useRef(null);

  useEffect(() => {
    // button wiggle on mount
    const t = setTimeout(() => {
      btnRef.current?.classList.add("wiggle");
      setTimeout(() => btnRef.current?.classList.remove("wiggle"), 500);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="start-screen">
      {/* vibe preview cards */}
      <div className="vibe-cards">
        {VIBE_CARDS.map((c, i) => (
          <div className="vibe-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            <span className="vibe-card-emoji">{c.emoji}</span>
            <div className="vibe-card-title">{c.title}</div>
            <div style={{ fontSize: "0.75rem", color: "#8888aa", marginTop: "0.25rem" }}>
              {c.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="start-cta-section">
        <div className="start-label">find out who you actually are</div>

        <button ref={btnRef} className="btn-start" onClick={onStart}>
          <div className="btn-shimmer" />
          <span className="btn-icon">🚀</span>
          <span>Start Vibe Check</span>
        </button>

        <div style={{ fontSize: "0.75rem", color: "#8888aa", fontFamily: "var(--font-mono)" }}>
          8 questions · ~2 min · no email required
        </div>
      </div>
    </div>
  );
}
