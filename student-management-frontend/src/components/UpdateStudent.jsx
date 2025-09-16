import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getStudentById, updateStudent } from "../api/studentService";
import "../styles/UpdateStudent.css";

export default function UpdateStudent() {
  const { id } = useParams(); // ✅ get id from URL
  const [student, setStudent] = useState({ name: "", age: "", education: "", fee: "" });

  useEffect(() => {
    if (id) {
      getStudentById(id).then((res) => setStudent(res.data));
    }
  }, [id]);

  const handleChange = (e) => setStudent({ ...student, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    await updateStudent(id, student);
    alert("✅ Student Updated Successfully!");
  };

  return (
    <div className="update-container">
      <h2>✏️ Update Student</h2>
      <form onSubmit={handleUpdate} className="update-form">
        <input type="text" name="name" value={student.name} onChange={handleChange} placeholder="Name" required />
        <input type="number" name="age" value={student.age} onChange={handleChange} placeholder="Age" required />
        <input type="text" name="education" value={student.education} onChange={handleChange} placeholder="Education" required />
        <input type="number" step="0.01" name="fee" value={student.fee} onChange={handleChange} placeholder="Fee" required />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
