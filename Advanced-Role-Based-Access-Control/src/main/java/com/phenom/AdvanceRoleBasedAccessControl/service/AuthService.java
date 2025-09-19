package com.phenom.AdvanceRoleBasedAccessControl.service;

import com.phenom.AdvanceRoleBasedAccessControl.model.Role;
import com.phenom.AdvanceRoleBasedAccessControl.model.User;
import com.phenom.AdvanceRoleBasedAccessControl.repository.UserRepository;
import com.phenom.AdvanceRoleBasedAccessControl.util.Jwtutil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private Jwtutil jwtutil;

    // 🔑 Login method
    public String login(String email, String rawPassword) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, rawPassword)
        );

        if (!authentication.isAuthenticated()) {
            throw new RuntimeException("Invalid email or password");
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(email);

        // ✅ fetch role from DB
        String role = getUserRole(email);

        // ✅ Pass both username and role to Jwtutil
        return jwtutil.generateToken(userDetails.getUsername(), role);
    }

    // ➕ Register user
    public User registerUser(User user) {
        return userRepository.save(user);
    }

    // 🎯 Helper method to get role
    public String getUserRole(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Role role = user.getRole();
        return role.name();   // ✅ Convert enum Role → String
    }
}

