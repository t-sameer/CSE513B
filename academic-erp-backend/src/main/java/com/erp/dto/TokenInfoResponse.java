package com.erp.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class TokenInfoResponse {
    private String iss;
    private String azp;
    private String aud;
    private String sub;
    private String email;

    @JsonProperty("email_verified")
    private boolean emailVerified;

    private String atHash;
    private String name;
    private String picture;

    @JsonProperty("given_name")
    private String givenName;

    @JsonProperty("family_name")
    private String familyName;

    private String locale;
    private String iat;
    private String exp;
    private String alg;
    private String kid;
    private String typ;
}
