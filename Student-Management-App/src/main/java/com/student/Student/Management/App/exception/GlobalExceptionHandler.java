package com.student.Student.Management.App.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(StudentNotFoundException.class)
    public static ResponseEntity<Map<String,Object>> globalException(StudentNotFoundException studentNotFoundException){
        Map<String,Object> error = new HashMap<>();
        error.put("time", LocalDateTime.now());
        error.put("status", HttpStatus.NOT_FOUND.value());
        error.put("error", "Student Not Found");
        error.put("message", studentNotFoundException.getMessage());

        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
    }
}
