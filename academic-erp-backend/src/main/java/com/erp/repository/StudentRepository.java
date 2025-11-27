package com.erp.repository;

import com.erp.entity.Student;
import com.erp.entity.Domain;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByDomain(Domain domain);
}