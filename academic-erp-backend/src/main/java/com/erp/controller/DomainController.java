package com.erp.controller;

import com.erp.dto.DomainDTO;
import com.erp.dto.StudentDTO;
import com.erp.entity.Domain;
import com.erp.entity.Student;
import com.erp.mapper.EntityMapper;
import com.erp.repository.StudentRepository;
import com.erp.service.DomainService;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/domains")
public class DomainController {

    private final DomainService domainService;

    private final StudentRepository studentRepo;

    private final EntityMapper mapper;

    public DomainController(DomainService domainService, StudentRepository studentRepo, EntityMapper mapper) {
        this.domainService = domainService;
        this.studentRepo = studentRepo;
        this.mapper = mapper;
    }

    // GET: Return DTOs
    @GetMapping
    public List<DomainDTO> getAll() {
        assertEmployeeEmail();
        return domainService.getAllDomains().stream()
                .map(mapper::toDomainDTO)
                .collect(Collectors.toList());
    }

    // POST: Accept DTO, Save Entity, Return DTO
    @PostMapping
    public ResponseEntity<DomainDTO> addDomain(@Valid @RequestBody DomainDTO domainDTO) {
        assertEmployeeEmail();
        Domain entity = mapper.toDomainEntity(domainDTO);
        Domain savedEntity = domainService.saveDomain(entity);
        return ResponseEntity.status(HttpStatus.CREATED).body(mapper.toDomainDTO(savedEntity));
    }

    // PUT: Accept DTO, Update Entity, Return DTO
    @PutMapping("/{id}")
    public ResponseEntity<DomainDTO> updateDomain(@PathVariable Long id, @Valid @RequestBody DomainDTO domainDTO) {
        assertEmployeeEmail();
        Domain entity = mapper.toDomainEntity(domainDTO);
        Domain updatedEntity = domainService.modifyDomain(id, entity);
        return ResponseEntity.ok(mapper.toDomainDTO(updatedEntity));
    }

    // GET Students: Return List<StudentDTO>
    @GetMapping("/{id}/students")
    public List<StudentDTO> getStudents(@PathVariable Long id) {
        assertEmployeeEmail();
        Domain d = new Domain();
        d.setDomainId(id);

        List<Student> students = studentRepo.findByDomain(d);

        return students.stream()
                .map(mapper::toStudentDTO)
                .collect(Collectors.toList());
    }

    private void assertEmployeeEmail() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Invalid user");
        }
        String email;
        Object principal = auth.getPrincipal();
        if (principal instanceof UserDetails ud) {
            email = ud.getUsername();
        } else if (principal instanceof String s) {
            email = s;
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Invalid user");
        }
        if (email == null || !email.toLowerCase().contains("employee")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Invalid user");
        }
    }
}