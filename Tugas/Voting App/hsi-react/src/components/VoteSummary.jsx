function VoteSummary({ total, leaders, onReset }) {
  let result;

  if (total === 0) {
    result = <span className="summary-status">No votes yet</span>;
  } else if (leaders.length > 1) {
    result = <span className="summary-status summary-draw">Seri!</span>;
  } else {
    result = (
      <span className="summary-status">
        {leaders[0].name.split(" ")[0]} is leading
      </span>
    );
  }

  return (
    <section className="vote-summary" aria-label="Voting summary">
      <div>
        <span className="summary-label">TOTAL VOTES</span>
        <strong className="summary-total">{total}</strong>
      </div>
      <div>
        <span className="summary-label">CURRENT RESULT</span>
        {result}
      </div>
      <button type="button" onClick={onReset} disabled={total === 0}>
        Reset votes
      </button>
    </section>
  );
}

export default VoteSummary;
