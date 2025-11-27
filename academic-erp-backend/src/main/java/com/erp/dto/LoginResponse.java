package com.erp.dto;

import lombok.Data;

@Data
public class LoginResponse { // Renaming to UserInfoResponse is recommended
    private String email;
    private java.util.List<String> roles;
    private String firstName;

    public LoginResponse(String email, java.util.List<String> roles, String firstName) {
        this.email = email;
        this.roles = roles;
        this.firstName = firstName;
    }
}