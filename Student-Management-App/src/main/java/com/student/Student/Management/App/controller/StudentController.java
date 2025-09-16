package com.student.Student.Management.App.controller;

import com.student.Student.Management.App.dto.StudentDto;
import com.student.Student.Management.App.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/student")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping("/register")
    public ResponseEntity<StudentDto> registerStudent(@RequestBody StudentDto studentDto){
        StudentDto st =studentService.registerStudent(studentDto);
        return new ResponseEntity<>(st, HttpStatus.CREATED);
    }
    @GetMapping("/getById/{id}")
    public ResponseEntity<StudentDto> getStudentById(@PathVariable Long id){
    StudentDto st = studentService.getStudentById(id);
    return new ResponseEntity<>(st,HttpStatus.OK);
    }

    @GetMapping("/findAll")
    public ResponseEntity<List<StudentDto>> getAllStudents(){
       List<StudentDto> li =studentService.getAllStudents();
       return new ResponseEntity<>(li,HttpStatus.OK);
    }
    @PutMapping("/updateStudent/{id}")
    public ResponseEntity<StudentDto> updateStudent(
            @RequestBody StudentDto studentDto,
            @PathVariable Long id) {

        StudentDto updatedStudent = studentService.updateStudent(studentDto, id);
        return ResponseEntity.ok(updatedStudent);  // HTTP 200 OK
    }

    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id){
        studentService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }
}
