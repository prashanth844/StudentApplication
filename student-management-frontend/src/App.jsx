import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import StudentList from "./components/StudentList";
import RegisterStudent from "./components/RegisterStudent"; // ✅ fixed import
import UpdateStudent from "./components/UpdateStudent";
import GetStudentById from "./components/GetStudentById";
import DeleteStudent from "./components/DeleteStudent";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/register" element={<RegisterStudent />} /> {/* ✅ fixed */}
          <Route path="/update/:id" element={<UpdateStudent />} />
          <Route path="/getById" element={<GetStudentById />} />
          <Route path="/delete/:id" element={<DeleteStudent />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
