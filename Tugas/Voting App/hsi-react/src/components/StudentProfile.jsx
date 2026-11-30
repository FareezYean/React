import Profileimage from "./Profileimage";

function StudentProfile({ student }) {
  return (
    <div className="student-profile">
      <div className="student-profile-avatar" aria-hidden="true">
        <Profileimage name={student.name} />
      </div>
      <div className="student-profile-details">
        <span className="student-profile-label">CANDIDATE</span>
        <h3>{student.name}</h3>
        <p>
          Grade {student.grade} <span aria-hidden="true">·</span> {student.focus}
        </p>
        <p className="student-profile-description">{student.description}</p>
      </div>
    </div>
  );
}

export default StudentProfile;