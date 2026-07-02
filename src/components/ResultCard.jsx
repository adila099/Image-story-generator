import "./ResultCard.css";

function ResultCard({ text }) {
  return (
    <div className="card result-card">

      <h2>AI Result</h2>

      <div className="result-box">

        {/* Title */}
        <p>
          <strong>Description:</strong>
        </p>

        {/* AI generated text */}
        <p className={text? "result-text":""}>{text}</p>

      </div>

    </div>
  );
}

export default ResultCard;
