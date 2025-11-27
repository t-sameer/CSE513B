package com.erp.dto;

import lombok.Data;

@Data
public class StudentDTO {
    private Long studentId;
    private String rollNumber;
    private String firstName;
    private String lastName;
    private String email;
    // We can exclude internal fields like 'cgpa' or 'graduationYear' if not needed by the specific view
}