import { useState, useEffect, useRef } from "react";
import StartScreen from "./components/StartScreen";
import Question from "./components/question";
import Result from "./components/result";
import { questions } from "./components/questions";
import "./App.css";

const TICKER_ITEMS = [
  "🧠 personality check incoming",
  "💅 no filter, no judgment",
  "🔥 finding your true self",
  "✨ it's giving main character energy",
  "🎯 accuracy: suspiciously high",
  "🌀 vibes detected",
  "🚀 loading your fate",
  "💀 the results are going to hurt (in a good way)",
];

const FLOATING_EMOJIS = ["✨", "🌀", "💫", "⚡", "🎯", "🫶", "🔥", "💅", "🧠", "🌊"];

export default function App() {
  const [screen, setScreen] = useState("start"); // start | quiz | result
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Cursor
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      const x = e.clientX, y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = x + "px";
        dotRef.current.style.top = y + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = x + "px";
        ringRef.current.style.top = y + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQ(0);
    setAnswers({});
    setSelectedAnswer(null);
  };

  const handleSelect = (id) => setSelectedAnswer(id);

  const handleNext = () => {
    const updatedAnswers = { ...answers, [currentQ]: selectedAnswer };
    setAnswers(updatedAnswers);

    if (currentQ + 1 >= questions.length) {
      setScreen("result");
    } else {
      setCurrentQ((q) => q + 1);
      setSelectedAnswer(null);
    }
  };

  const handleRetry = () => {
    setScreen("start");
    setCurrentQ(0);
    setAnswers({});
    setSelectedAnswer(null);
  };

  // Ticker duplication for seamless loop
  const tickerItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      {/* Custom cursor */}
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />

      {/* Ambient blobs */}
      <div className="blob-container">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Floating emojis */}
      <div className="floating-emojis">
        {FLOATING_EMOJIS.map((emoji, i) => (
          <div
            key={i}
            className="floating-emoji"
            style={{
              left: `${(i / FLOATING_EMOJIS.length) * 100}%`,
              animationDuration: `${12 + i * 2}s`,
              animationDelay: `${i * 1.2}s`,
              fontSize: `${1 + (i % 3) * 0.5}rem`,
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      {/* Ticker tape */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {tickerItems.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="app">
        {/* Header */}
        <header className="header">
          <div className="header-eyebrow">
            <span className="blink" />
            Personality Analyzer v2.0
          </div>
          <h1>
            <span className="emoji-spin">🧠</span> Vibe Check
          </h1>
          <p className="header-sub">
            8 questions. No BS. <span className="highlight">Uncomfortably accurate</span> personality results.
          </p>
        </header>

        {/* Screens */}
        {screen === "start" && <StartScreen onStart={handleStart} />}
        {screen === "quiz" && (
          <Question
            question={questions[currentQ]}
            questionIndex={currentQ}
            totalQuestions={questions.length}
            selectedAnswer={selectedAnswer}
            onSelect={handleSelect}
            onNext={handleNext}
          />
        )}
        {screen === "result" && <Result answers={answers} onRetry={handleRetry} />}
      </div>
    </>
  );
}
