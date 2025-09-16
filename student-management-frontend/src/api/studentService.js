import axios from "axios";

const API_BASE_URL = "http://localhost:8080/student";

export const getAllStudents = () => axios.get(`${API_BASE_URL}/findAll`);
export const getStudentById = (id) => axios.get(`${API_BASE_URL}/getById/${id}`);
export const registerStudent = (student) => axios.post(`${API_BASE_URL}/register`, student);
export const updateStudent = (id, student) => axios.put(`${API_BASE_URL}/updateStudent/${id}`, student);
export const deleteStudent = (id) => axios.delete(`${API_BASE_URL}/deleteById/${id}`);
