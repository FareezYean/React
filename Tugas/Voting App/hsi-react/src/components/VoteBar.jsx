function VoteBar({ votesA, votesB }) {
  const total = votesA + votesB;
  const percentageA = total === 0 ? 50 : (votesA / total) * 100;
  const percentageB = total === 0 ? 50 : (votesB / total) * 100;

  return (
    <div className="vote-comparison">
      <div className="vote-bar-labels" aria-hidden="true">
        <span>Ahmad <strong>{Math.round(percentageA)}%</strong></span>
        <span><strong>{Math.round(percentageB)}%</strong> Zaid</span>
      </div>
      <div
        className="vote-bar"
        role="progressbar"
        aria-label="Vote distribution"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percentageA)}
        aria-valuetext={`Ahmad ${votesA} votes, Zaid ${votesB} votes`}
      >
        <div className="vote-bar-a" style={{ width: `${percentageA}%` }} />
        <div className="vote-bar-b" style={{ width: `${percentageB}%` }} />
      </div>
    </div>
  );
}

export default VoteBar;
