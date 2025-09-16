import React, { useState } from "react";
import { getStudentById } from "../api/studentService";
import "../styles/GetStudentById.css";

export default function GetStudentById() {
  const [id, setId] = useState("");
  const [student, setStudent] = useState(null);

  const handleSearch = async () => {
    const res = await getStudentById(id);
    setStudent(res.data);
  };

  return (
    <div className="getbyid-container">
      <h2>🔍 Find Student By ID</h2>
      <input type="number" value={id} onChange={(e) => setId(e.target.value)} placeholder="Enter ID" />
      <button onClick={handleSearch}>Search</button>

      {student && (
        <div className="student-card">
          <p><b>Name:</b> {student.name}</p>
          <p><b>Age:</b> {student.age}</p>
          <p><b>Education:</b> {student.education}</p>
          <p><b>Fee:</b> {student.fee}</p>
        </div>
      )}
    </div>
  );
}
