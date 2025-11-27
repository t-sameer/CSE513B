package com.erp.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "employees")
@Data
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "employee_id")
    private Integer employeeId;

    private String firstName;
    private String lastName;

    @Column(nullable = false, unique = true)
    private String email;

    private String title;
    private String password; // Nullable

    @Column(name = "department_id")
    private Integer departmentId;
}