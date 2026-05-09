function ProgressBar({ current, total }) {
  const percent = Math.round(((current + 1) / total) * 100);

  return (
    <div>
      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${percent}%` }}
        ></div>
      </div>

      <p style={{ fontSize: "12px", opacity: 0.7 }}>
        {percent}% completed
      </p>
    </div>
  );
}

export default ProgressBar;