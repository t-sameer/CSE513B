package com.erp.filter;

import com.erp.service.CustomUserDetailsService;
import com.erp.service.TokenService;
import com.erp.util.CookieUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtRequestFilter extends OncePerRequestFilter {

    private final CustomUserDetailsService userDetailsService;
    private final TokenService tokenService;
    private final CookieUtil cookieUtil;

    public JwtRequestFilter(CustomUserDetailsService userDetailsService, TokenService tokenService, CookieUtil cookieUtil) {
        this.userDetailsService = userDetailsService;
        this.tokenService = tokenService;
        this.cookieUtil = cookieUtil;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {

        String idToken = cookieUtil.getJwtFromCookie(request);

        if (idToken != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            var tokenInfoOpt = tokenService.validateIdToken(idToken);

            if (tokenInfoOpt.isPresent()) {
                String email = tokenInfoOpt.get().getEmail();
                UserDetails userDetails = this.userDetailsService.loadUserByUsername(email);

                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities());
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }
        chain.doFilter(request, response);
    }
}