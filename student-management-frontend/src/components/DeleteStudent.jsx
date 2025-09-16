import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { deleteStudent } from "../api/studentService";
import "../styles/DeleteStudent.css";

export default function DeleteStudent() {
  const { id } = useParams(); // ✅ get id from URL
  const navigate = useNavigate();

  const handleDelete = async () => {
    const ok = window.confirm("Are you sure you want to delete this student?");
    if (!ok) return;

    await deleteStudent(id);
    alert("❌ Student Deleted Successfully!");
    navigate("/students"); // ✅ redirect to list
  };

  return (
    <div className="delete-container">
      <h2>🗑️ Delete Student</h2>
      <p>Deleting student with ID: <strong>{id}</strong></p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
