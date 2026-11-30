import { useState } from "react";
import students from "../data/studentData";
import CandidateCard from "./CandidateCard";
import VoteBar from "./VoteBar";
import VoteSummary from "./VoteSummary";

function StudentVoting() {
  const candidates = students.slice(0, 2);
  const [votes, setVotes] = useState(() =>
    Object.fromEntries(candidates.map((student) => [student.id, 0])),
  );

  function handleVote(id) {
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  }

  function handleUnvote(id) {
    setVotes((prev) => ({
      ...prev,
      [id]: Math.max(0, prev[id] - 1),
    }));
  }

  function handleReset() {
    setVotes(
      Object.fromEntries(candidates.map((student) => [student.id, 0])),
    );
  }

  const total = candidates.reduce((sum, student) => sum + votes[student.id], 0);
  const topScore = Math.max(...candidates.map((student) => votes[student.id]));
  const leaders = candidates.filter((student) => votes[student.id] === topScore);
  const leadingCandidate =
    total > 0 && leaders.length === 1 ? leaders[0] : null;

  return (
    <section className="student-voting" aria-labelledby="voting-title">
      <header className="voting-header">
        <div>
          <span className="voting-eyebrow">CHAPTER 04 · EVENTS &amp; useState</span>
          <h2 id="voting-title">Student Voting</h2>
          <p>Cast your vote and see how the class is choosing.</p>
        </div>
        <span className="voting-candidate-count">2 candidates</span>
      </header>

      <div className="candidate-grid">
        {candidates.map((student) => (
          <CandidateCard
            key={student.id}
            student={student}
            votes={votes[student.id]}
            isLeading={leadingCandidate?.id === student.id}
            onVote={handleVote}
            onUnvote={handleUnvote}
          />
        ))}
      </div>

      <div className="voting-comparison">
        <div className="comparison-heading">
          <h3>Vote distribution</h3>
          <span>Live results</span>
        </div>
        <VoteBar
          votesA={votes[candidates[0].id]}
          votesB={votes[candidates[1].id]}
        />
      </div>

      <VoteSummary
        total={total}
        leaders={leaders}
        onReset={handleReset}
      />
    </section>
  );
}

export default StudentVoting;
