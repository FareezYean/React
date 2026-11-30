function StudentInformation({ student }) {
  return (
    <div className="student-information">
      <div className="information-heading">
        <h2>Student details</h2>
        <span>PROFILE / {String(student.id).padStart(3, "0")}</span>
      </div>

      <div className="information-list">
        <div className="information-item">
          <span>Name</span>
          <p>{student.name}</p>
        </div>

        <div className="information-item">
          <span>Age</span>
          <p>{student.age} years old</p>
        </div>

        <div className="information-item">
          <span>Class</span>
          <p>Grade {student.grade}</p>
        </div>

        <div className="information-item">
          <span>Interest</span>
          <p>{student.focus}</p>
        </div>
      </div>
    </div>
  );
}

export default StudentInformation;
