import React, { useEffect, useState } from "react";
import axios from "axios";

import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch students
  const fetchStudents = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/students"
      );

      setStudents(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete student
  const deleteStudent = async (id) => {

    try {

      await axios.delete(
        `http://127.0.0.1:8000/students/${id}`
      );

      fetchStudents();

      showMessage("Student deleted successfully");

    } catch (error) {

      showMessage("Cannot delete student");
    }
  };

  // Show popup message
  const showMessage = (msg) => {

    setMessage(msg);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="container">

      <h1>Student Management System</h1>

      {message && (
        <div className="popup-message">
          {message}
        </div>
      )}

      <StudentForm
        fetchStudents={fetchStudents}
        showMessage={showMessage}
      />

      <StudentList
        students={students}
        deleteStudent={deleteStudent}
      />

    </div>
  );
}

export default App;
