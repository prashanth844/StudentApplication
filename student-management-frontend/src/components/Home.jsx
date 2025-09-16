import React from "react";
import "../styles/Home.css"; 

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1>🎓 Welcome to Student Management</h1>
        <p>
          Manage your students efficiently – Register, View, Update, and Delete student records
          with ease using our system.
        </p>
      </div>
    </div>
  );
}
