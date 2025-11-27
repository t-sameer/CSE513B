package com.erp.service;

import com.erp.entity.Domain;
import com.erp.repository.DomainRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DomainService {
    private final DomainRepository domainRepo;

    public DomainService(DomainRepository domainRepo) {
        this.domainRepo = domainRepo;
    }

    public List<Domain> getAllDomains() { return domainRepo.findAll(); }
    public Domain saveDomain(Domain domain) { return domainRepo.save(domain); }

    @Transactional
    public Domain modifyDomain(Long id, Domain updated) {
        Domain existing = domainRepo.findById(id).orElseThrow();
        existing.setProgram(updated.getProgram());
        existing.setBatch(updated.getBatch());
        existing.setCapacity(updated.getCapacity());
        return domainRepo.save(existing);
    }
}