package com.acadamic.performance.service;

import com.acadamic.performance.model.Student;
import com.acadamic.performance.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    public Student getStudentById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    public Student saveStudent(Student student) {
        // Calculate percentage
        int total = student.getSubject1() + student.getSubject2() +
                    student.getSubject3() + student.getSubject4() +
                    student.getSubject5();

        double percentage = total / 5.0;
        student.setPercentage(percentage);

        // Assign grade
        String grade;
        if (percentage >= 90) grade = "A";
        else if (percentage >= 75) grade = "B";
        else if (percentage >= 50) grade = "C";
        else grade = "F";
        student.setGrade(grade);

        return repository.save(student);
    }

    public void deleteStudent(Long id) {
        repository.deleteById(id);
    }
}
