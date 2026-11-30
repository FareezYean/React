import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <article
      className={`candidate-card${isLeading ? " candidate-leading" : ""}`}
    >
      <StudentProfile student={student} />

      <div className="candidate-vote-count">
        <span>Votes</span>
        <strong>{votes}</strong>
      </div>

      <div className="vote-actions">
        <button type="button" onClick={() => onVote(student.id)}>
          Vote for {student.name.split(" ")[0]}
        </button>
        <button
          type="button"
          onClick={() => onUnvote(student.id)}
          disabled={votes === 0}
        >
          Undo
        </button>
      </div>

      {isLeading && <p className="leading-indicator">Currently leading</p>}
    </article>
  );
}

export default CandidateCard;
