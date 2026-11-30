
import Profileimage from "./Profileimage";
import StudentInformation from "./StudentInformation";

function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="card-top">
        <span className="card-label">STUDENT PROFILE</span>
        <span className="card-id">NO. {String(student.id).padStart(3, "0")}</span>
      </div>

      <div className="card-content">
        <div className="student-text">
          <span className="greeting">Hey, meet our student!</span>
          <h1>
            {student.name}
          </h1>
          <p>{student.description}</p>

          <div className="student-badge">
            <span>Class {student.grade}</span>
            <span>•</span>
            <span>{student.focus}</span>
          </div>
        </div>

        <div className="student-photo" aria-hidden="true">
          <Profileimage name={student.name} />
        </div>
      </div>

      <div className="card-line" />

      <div className="information">
        <StudentInformation student={student} />
      </div>

      <div className="card-bottom">
        <span>KEEP LEARNING, KEEP BUILDING.</span>
        <span>HSI STUDENT</span>
      </div>
    </article>
  );
}

export default StudentCard;
