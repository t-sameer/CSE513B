package com.erp.config;

import com.erp.entity.Employee;
import com.erp.repository.EmployeeRepository;
import com.erp.util.CookieUtil;
import com.erp.util.JwtUtil;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Collections;
import java.util.Optional;

@Component
public class CustomOAuth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {
    private final EmployeeRepository employeeRepository;
    private final JwtUtil jwtUtil;
    private final CookieUtil cookieUtil;

    public CustomOAuth2SuccessHandler(EmployeeRepository employeeRepository, JwtUtil jwtUtil, CookieUtil cookieUtil) {
        this.employeeRepository = employeeRepository;
        this.jwtUtil = jwtUtil;
        this.cookieUtil = cookieUtil;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String email = oAuth2User.getAttribute("email");

        // Enforce policy: only emails containing 'employee' are allowed access
        if (email == null || !email.toLowerCase().contains("employee")) {
            getRedirectStrategy().sendRedirect(request, response, "http://localhost:3000/oauth/redirect?error=invalid_user");
            return;
        }

        Optional<Employee> existing = employeeRepository.findByEmail(email);
        Employee employee;

        if (existing.isPresent()) {
            employee = existing.get();
        } else {
            employee = new Employee();
            employee.setEmail(email);
            employee.setFirstName(oAuth2User.getAttribute("given_name"));
            employee.setLastName(oAuth2User.getAttribute("family_name"));
            employee.setPassword(null);
            employee.setDepartmentId(1);
            employeeRepository.save(employee);
        }

        String token = jwtUtil.generateToken(new User(employee.getEmail(), "", Collections.emptyList()));

        response.addCookie(cookieUtil.createJwtCookie(token));
        getRedirectStrategy().sendRedirect(request, response, "http://localhost:3000/oauth/redirect");
    }
}