import React, { useEffect, useState } from "react";
import { getAllStudents, deleteStudent } from "../api/studentService";
import { Link } from "react-router-dom";
import "../styles/StudentList.css";


export default function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const res = await getAllStudents();
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this student?");
    if (!ok) return;

    try {
      await deleteStudent(id);
      alert("Student deleted successfully ✅");
      loadStudents(); // refresh list
    } catch (err) {
      alert("Delete failed ❌: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="student-list-container">
      <h2 className="student-list-title">📋 Student List</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Education</th>
            <th>Fee</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.education}</td>
                <td>{student.fee}</td>
                <td>
                  <Link to={`/update/${student.id}`} className="btn-update">
                    ✏️ Update
                  </Link>
                  <button
                    onClick={() => handleDelete(student.id)}
                    className="btn-delete"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
