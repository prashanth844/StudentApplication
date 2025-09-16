package com.student.Student.Management.App.service;

import com.student.Student.Management.App.dto.StudentDto;

import java.util.List;

public interface StudentService {

    StudentDto registerStudent(StudentDto studentDto);

    StudentDto getStudentById(Long id);

    List<StudentDto> getAllStudents();

    StudentDto updateStudent(StudentDto studentDto,Long id);

    void deleteStudent(Long id);
}
