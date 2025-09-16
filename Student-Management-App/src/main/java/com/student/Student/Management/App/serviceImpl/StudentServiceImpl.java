package com.student.Student.Management.App.serviceImpl;

import com.student.Student.Management.App.dto.StudentDto;
import com.student.Student.Management.App.exception.StudentNotFoundException;
import com.student.Student.Management.App.mapper.StudentMapper;
import com.student.Student.Management.App.model.Student;
import com.student.Student.Management.App.repository.StudentRepository;
import com.student.Student.Management.App.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository studentRepository;
    @Override
    public StudentDto registerStudent(StudentDto studentDto) {
        Student studentDto1 = StudentMapper.mapToEntity(studentDto);
        Student st =studentRepository.save(studentDto1);
        return StudentMapper.mapToDto(st);
    }

    @Override
    public StudentDto getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("student not found with the given id " + id));

        return StudentMapper.mapToDto(student);
    }

    @Override
    public List<StudentDto> getAllStudents() {
        List<Student> list= studentRepository.findAll();
       return list
               .stream()
               .map(emp->StudentMapper.mapToDto(emp))
               .collect(Collectors.toList());
    }

    @Override
    public StudentDto updateStudent(StudentDto studentDto, Long id) {
        Student st = studentRepository
                .findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student Not Found With The given id: " + id));

        // Update all fields from DTO
        st.setName(studentDto.getName());
        st.setAge(studentDto.getAge());
        st.setEducation(studentDto.getEducation());
        st.setFee(studentDto.getFee());
        // add any other fields you have in StudentDto

        Student updatedStudent = studentRepository.save(st);

        return StudentMapper.mapToDto(updatedStudent);
    }


    @Override
    public void deleteStudent(Long id) {
        Student st = studentRepository
                .findById(id)
                .orElseThrow(()->new StudentNotFoundException("student id is not Exists with the given id"+id));
        studentRepository.deleteById(id);
    }
}
