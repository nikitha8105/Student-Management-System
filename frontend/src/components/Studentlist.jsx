import React from "react";

function StudentList({ students, deleteStudent }) {

  return (
    <div className="student-list">

      {students.map((student) => (

        <div key={student.id} className="student-card">

          <h2>{student.name}</h2>

          <p><strong>Age:</strong> {student.age}</p>

          <p><strong>Course:</strong> {student.course}</p>

          <button
            onClick={() => deleteStudent(student.id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default StudentList;