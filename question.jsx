const LETTERS = ["A", "B", "C", "D"];

export default function Question({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  onSelect,
  onNext,
}) {
  const progress = ((questionIndex) / totalQuestions) * 100;

  return (
    <div className="question-screen" key={question.id}>
      {/* Progress */}
      <div className="progress-section">
        <div className="progress-meta">
          <span className="progress-label">vibe check progress</span>
          <span className="progress-count">
            {questionIndex + 1} / {totalQuestions}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Question Card */}
      <div className="question-card">
        <div className="question-number">Question {questionIndex + 1}</div>
        <div className="question-text">{question.text}</div>
        <div className="question-meme">{question.meme}</div>
      </div>

      {/* Answers */}
      <div className="answers-grid" style={{ marginBottom: "1rem" }}>
        {question.answers.map((answer, i) => (
          <button
            key={answer.id}
            className={`answer-btn ${selectedAnswer === answer.id ? "selected" : ""}`}
            onClick={() => onSelect(answer.id)}
          >
            <span className="answer-letter">{LETTERS[i]}</span>
            <span className="answer-text">{answer.text}</span>
          </button>
        ))}
      </div>

      {/* Next */}
      <button
        className={`btn-next ${selectedAnswer ? "active" : ""}`}
        onClick={onNext}
        disabled={!selectedAnswer}
      >
        {questionIndex + 1 === totalQuestions ? "🎯 Get My Results" : "Next →"}
      </button>
    </div>
  );
}
