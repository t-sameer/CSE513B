package com.erp.entity;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.List;

@Entity
@Table(name = "Domains")
@Data
public class Domain {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "domain_id")
    private Long domainId;

    private String program;
    private String batch;
    private Integer capacity;
    private String qualification;

    @OneToMany(mappedBy = "domain", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Student> students;
}