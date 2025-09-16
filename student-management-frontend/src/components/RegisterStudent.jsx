import React, { useState } from "react";
import { registerStudent } from "../api/studentService";
import "../styles/RegisterStudent.css";

export default function RegisterStudent() {
  const [student, setStudent] = useState({ name: "", age: "", education: "", fee: "" });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registerStudent(student);
    alert("✅ Student Registered Successfully!");
    setStudent({ name: "", age: "", education: "", fee: "" });
  };

  return (
    <div className="register-container">
      <h2>➕ Register Student</h2>
      <form onSubmit={handleSubmit} className="register-form">
        <input type="text" name="name" value={student.name} onChange={handleChange} placeholder="Enter Name" required />
        <input type="number" name="age" value={student.age} onChange={handleChange} placeholder="Enter Age" required />
        <input type="text" name="education" value={student.education} onChange={handleChange} placeholder="Enter Education" required />
        <input type="number" step="0.01" name="fee" value={student.fee} onChange={handleChange} placeholder="Enter Fee" required />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
