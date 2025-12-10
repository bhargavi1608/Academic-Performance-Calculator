package com.acadamic.performance.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.acadamic.performance.model.Student;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    // You can add custom query methods if needed, for example:
    // List<Student> findByName(String name);
}
