package com.erp.service;
import com.erp.entity.Employee;
import com.erp.repository.EmployeeRepository;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;
import java.util.Collections;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    private final EmployeeRepository employeeRepository;

    public CustomUserDetailsService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        // If password is NULL (OAuth user), use empty string to prevent crash.
        // If password exists (Local user), USE IT!
        String pwd = employee.getPassword() == null ? "" : employee.getPassword();

        return new User(employee.getEmail(), pwd, Collections.emptyList());
    }
}