package com.student.Student.Management.App.mapper;

import com.student.Student.Management.App.dto.StudentDto;
import com.student.Student.Management.App.model.Student;

public class StudentMapper {

    // Convert Entity -> DTO
    public static StudentDto mapToDto(Student student) {
        if (student == null) {
            return null;
        }
        return new StudentDto(
                student.getId(),
                student.getName(),
                student.getAge(),
                student.getEducation(),
                student.getFee()
        );
    }

    // Convert DTO -> Entity
    public static Student mapToEntity(StudentDto studentDto) {
        if (studentDto == null) {
            return null;
        }
        return new Student(
                studentDto.getId(),
                studentDto.getName(),
                studentDto.getAge(),
                studentDto.getEducation(),
                studentDto.getFee()
        );
    }
}
