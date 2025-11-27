package com.erp.controller;

import com.erp.dto.TokenResponse;
import com.erp.entity.Employee;
import com.erp.repository.EmployeeRepository;
import com.erp.service.TokenService;
import com.erp.util.CookieUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Optional;

@Controller
@RequestMapping("/api/auth/oauth")
public class OAuthController {

    private static final Logger log = LoggerFactory.getLogger(OAuthController.class);

    private final TokenService tokenService;
    private final EmployeeRepository employeeRepository;
    private final CookieUtil cookieUtil;

    @Value("${spring.security.oauth2.client.registration.google.client-id}")
    private String clientId;

    @Value("${spring.security.oauth2.client.registration.google.redirect-uri}")
    private String redirectUri;

    @Value("${spring.security.oauth2.client.registration.google.scope}")
    private String scope;

    public OAuthController(TokenService tokenService, EmployeeRepository employeeRepository, CookieUtil cookieUtil) {
        this.tokenService = tokenService;
        this.employeeRepository = employeeRepository;
        this.cookieUtil = cookieUtil;
    }

    @GetMapping("/login")
    public void login(HttpServletResponse response) throws IOException {
        String formattedScope = String.join(" ", 
            java.util.Arrays.stream(scope.split(",")).map(String::trim).toArray(String[]::new)
        );

        String authUrl = "https://accounts.google.com/o/oauth2/v2/auth?" +
                "client_id=" + clientId +
                "&redirect_uri=" + redirectUri +
                "&response_type=code" +
                "&scope=" + formattedScope;

        log.info("Redirecting to Google Auth URL: {}", authUrl);
        response.sendRedirect(authUrl);
    }

    @GetMapping("/callback")
    public String callback(@RequestParam("code") String code, HttpServletRequest request, HttpServletResponse response) {
        Optional<TokenResponse> tokenResponseOpt = tokenService.exchangeCodeForTokens(code);

        if (tokenResponseOpt.isEmpty()) {
            return "redirect:http://localhost:3000/login?error=auth_failed";
        }

        TokenResponse tokens = tokenResponseOpt.get();
        String idToken = tokens.getIdToken();

        // Validate token and get user info
        var tokenInfoOpt = tokenService.validateIdToken(idToken);
        if (tokenInfoOpt.isEmpty()) {
            return "redirect:http://localhost:3000/login?error=invalid_token";
        }

        var tokenInfo = tokenInfoOpt.get();
        String email = tokenInfo.getEmail();

        // Enforce policy: only emails containing 'employee' are allowed access
        if (email == null || !email.toLowerCase().contains("employee")) {
            return "redirect:http://localhost:3000/oauth/redirect?error=invalid_user";
        }

        // Find or create user
        Employee employee = employeeRepository.findByEmail(email).orElseGet(() -> {
            Employee newEmployee = new Employee();
            newEmployee.setEmail(email);
            newEmployee.setFirstName(tokenInfo.getGivenName());
            newEmployee.setLastName(tokenInfo.getFamilyName());
            newEmployee.setPassword(null); // No password for OAuth users
            newEmployee.setDepartmentId(1); // Default department
            return employeeRepository.save(newEmployee);
        });

        // Store tokens in session and cookie
        HttpSession session = request.getSession(true);
        session.setAttribute("google_access_token", tokens.getAccessToken());
        session.setAttribute("google_refresh_token", tokens.getRefreshToken());

        response.addCookie(cookieUtil.createJwtCookie(idToken));

        String firstNameEncoded = java.net.URLEncoder.encode(employee.getFirstName(), StandardCharsets.UTF_8);
        return "redirect:http://localhost:3000/oauth/redirect?firstName=" + firstNameEncoded;
    }
}
