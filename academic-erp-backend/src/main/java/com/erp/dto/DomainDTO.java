package com.erp.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class DomainDTO {
    private Long domainId;

    @NotBlank(message = "Program name cannot be blank")
    @Size(max = 100, message = "Program name cannot exceed 100 characters")
    private String program;

    @NotBlank(message = "Batch cannot be blank")
    @Size(max = 50, message = "Batch cannot exceed 50 characters")
    private String batch;

    @NotNull(message = "Capacity cannot be null")
    @Min(value = 1, message = "Capacity must be at least 1")
    private Integer capacity;

    @Size(max = 100, message = "Qualification cannot exceed 100 characters")
    private String qualification;
}