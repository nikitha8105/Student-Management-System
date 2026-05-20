import React, { useState } from "react";
import axios from "axios";

function StudentForm({ fetchStudents, showMessage }) {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    // Name Validation
    const nameRegex = /^[A-Za-z\s]+$/;

    if (!nameRegex.test(name)) {

      showMessage("Invalid name");

      return;
    }

    // Course Validation
    const courseRegex = /^[A-Za-z\s]+$/;

    if (!courseRegex.test(course)) {

      showMessage("Invalid course");

      return;
    }

    // Age Validation
    if (age <= 0) {

      showMessage("Invalid age");

      return;
    }

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/students",
        {
          name: name,
          age: parseInt(age),
          course: course
        }
      );

      if (response.data.success) {

        showMessage("Student added successfully");

        fetchStudents();

        // Clear inputs
        setName("");
        setAge("");
        setCourse("");

      } else {

        showMessage("Cannot add student");
      }

    } catch (error) {

      console.log(error);

      showMessage("Cannot add student");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="student-form">

      {/* Name Input */}
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      {/* Age Input */}
      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        required
      />

      {/* Course Input */}
      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) =>
          setCourse(e.target.value.toUpperCase())
        }
        required
      />

      <button type="submit">
        Add Student
      </button>

    </form>
  );
}

export default StudentForm;