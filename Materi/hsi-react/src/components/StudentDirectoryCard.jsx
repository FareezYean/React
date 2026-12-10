export default function StudentDirectoryCard({ student, isFavorite, onToggle }) {
  return (
    <article className="student-directory__card">
      <h2>{student.name}</h2>
      <p>{student.email}</p>
      <button
        type="button"
        aria-label={`Favorit ${student.name}`}
        aria-pressed={isFavorite}
        className="student-directory__button"
        onClick={() => onToggle(student.id)}
      >
        {isFavorite ? "★ Difavoritkan" : "☆ Jadikan favorit"}
      </button>
    </article>
  );
}
