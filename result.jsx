import { useEffect } from "react";

// Personality types based on answer patterns
const PERSONALITIES = {
  social_butterfly: {
    name: "The Chaos Agent",
    emoji: "🌪️",
    tagline: "Unhinged energy. Strategic chaos. Somehow always wins.",
    description:
      "You're the friend everyone low-key relies on even though you look like you have zero plan. You thrive in the mess, read rooms like a book, and your spontaneity isn't reckless — it's actually calculated. You move in patterns only you understand. Chaotic good. Main character. 100% that bitch.",
    traits: [
      { icon: "⚡", label: "Spontaneous AF" },
      { icon: "🎯", label: "Accidentally Strategic" },
      { icon: "🫂", label: "Ride-or-die loyalty" },
      { icon: "🌀", label: "Controlled chaos" },
    ],
    color: "#ff3cac",
  },
  overthinkertm: {
    name: "The Galaxy Brain",
    emoji: "🧠",
    tagline: "Living in 15 browser tabs simultaneously. 2AM thoughts only.",
    description:
      "Your brain literally does not shut up and honestly? That's your superpower. You analyze things other people haven't even noticed yet. You see patterns, connections, and possibilities. Some call it overthinking. You call it running simulations. You're usually right btw.",
    traits: [
      { icon: "🔭", label: "Pattern Recognition" },
      { icon: "📚", label: "Perpetual Learner" },
      { icon: "🤯", label: "Hyperfocus mode" },
      { icon: "🫦", label: "Does not miss" },
    ],
    color: "#784ba0",
  },
  quiet_storm: {
    name: "The Quiet Storm",
    emoji: "🌊",
    tagline: "Calm on the outside. Absolute war inside. Mystery is the aesthetic.",
    description:
      "People underestimate you constantly, which is exactly how you like it. You're not cold — you're selective. You only let in who deserves it and you never waste energy. Your stillness isn't emptiness, it's power. You've figured out something most people spend their whole lives searching for: you don't need everyone's validation.",
    traits: [
      { icon: "🧊", label: "Ice cold composure" },
      { icon: "🔐", label: "Vault of secrets" },
      { icon: "🎯", label: "Precision energy" },
      { icon: "🫶", label: "Deeply loyal (to few)" },
    ],
    color: "#2b86c5",
  },
  main_character: {
    name: "The Main Character",
    emoji: "💅",
    tagline: "The protagonist. Everyone's in your extended universe.",
    description:
      "You walk into rooms with a soundtrack no one else can hear. People remember you even when you're not trying. You have strong opinions, strong aesthetics, and an even stronger sense of self. Romanticizing your life isn't cringe — it's a survival strategy and a flex. You understood the assignment before it was handed out.",
    traits: [
      { icon: "✨", label: "Aura on 100" },
      { icon: "🎬", label: "Born for drama" },
      { icon: "📱", label: "Curation god/goddess" },
      { icon: "🌟", label: "Magnetically annoying" },
    ],
    color: "#ff6b35",
  },
};

// Simple personality calculator
function getPersonality(answers) {
  const vals = Object.values(answers);
  const freq = {};
  vals.forEach((v) => (freq[v] = (freq[v] || 0) + 1));
  const top = Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0];
  const map = { a: "main_character", b: "quiet_storm", c: "galaxy_brain", d: "overthinkertm" };
  const types = Object.keys(PERSONALITIES);
  return PERSONALITIES[map[top]] || PERSONALITIES[types[Math.floor(Math.random() * types.length)]];
}

// Confetti burst
function spawnConfetti(color) {
  const colors = [color, "#ff3cac", "#39ff14", "#fff01f", "#2b86c5", "#ff6b35"];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    el.style.cssText = `
      left: ${Math.random() * 100}vw;
      top: -10px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${Math.random() * 10 + 5}px;
      height: ${Math.random() * 10 + 5}px;
      border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
      animation-duration: ${Math.random() * 2 + 2}s;
      animation-delay: ${Math.random() * 0.5}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }
}

function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 400);
  }, 2500);
}

export default function Result({ answers, onRetry }) {
  const personality = getPersonality(answers);

  useEffect(() => {
    const t = setTimeout(() => spawnConfetti(personality.color), 400);
    return () => clearTimeout(t);
  }, [personality.color]);

  const handleShare = () => {
    const text = `I just did a personality vibe check and I'm "${personality.name}" ${personality.emoji}\n\n"${personality.tagline}"\n\nWhat are you? 👀`;
    navigator.clipboard.writeText(text).then(() => showToast("📋 Copied to clipboard bestie!"));
  };

  return (
    <div className="result-screen">
      <div className="result-reveal">
        <div className="result-reveal-label">// your vibe is...</div>
        <span className="result-emoji-big">{personality.emoji}</span>
        <div className="result-personality">{personality.name}</div>
        <div
          style={{
            fontSize: "1rem",
            color: "var(--muted)",
            fontStyle: "italic",
            maxWidth: "500px",
            margin: "0 auto",
            lineHeight: 1.5,
          }}
        >
          "{personality.tagline}"
        </div>
      </div>

      {/* Description */}
      <div className="result-card" style={{ marginBottom: "1rem" }}>
        <div className="result-card-title">// the full breakdown</div>
        <div className="result-description">{personality.description}</div>
      </div>

      {/* Traits */}
      <div className="result-card" style={{ marginBottom: "1.5rem" }}>
        <div className="result-card-title">// your traits</div>
        <div className="traits-grid" style={{ marginBottom: 0, marginTop: "0.75rem" }}>
          {personality.traits.map((t, i) => (
            <div key={i} className="trait-chip">
              <span className="trait-icon">{t.icon}</span>
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="result-actions">
        <button className="btn-retry" onClick={onRetry}>
          🔄 Retry
        </button>
        <button className="btn-share" onClick={handleShare}>
          📤 Share Result
        </button>
      </div>
    </div>
  );
}
