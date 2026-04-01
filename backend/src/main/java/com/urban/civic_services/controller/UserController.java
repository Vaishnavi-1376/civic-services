package com.urban.civic_services.controller;

import com.urban.civic_services.model.AuthRequest;
import com.urban.civic_services.model.AuthResponse;
import com.urban.civic_services.model.User;
import com.urban.civic_services.security.JwtUtil;
import com.urban.civic_services.service.UserService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api")
public class UserController {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    public UserController(UserService userService, JwtUtil jwtUtil) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/auth/register")
    public AuthResponse registerUser(@RequestBody AuthRequest request) {
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setName(request.getName());

        User saved = userService.registerUser(user);
        String token = jwtUtil.generateToken(saved.getEmail());
        return new AuthResponse(token, "Registration successful", saved.getEmail(), saved.getName(), saved.getRole());
    }

    @PostMapping("/auth/login")
    public AuthResponse login(@RequestBody AuthRequest loginRequest) {
        User user = userService.findByEmail(loginRequest.getEmail());
        if (user != null && userService.checkPassword(loginRequest.getPassword(), user.getPassword())) {
            String token = jwtUtil.generateToken(user.getEmail());
            return new AuthResponse(token, "Login successful", user.getEmail(), user.getName(), user.getRole());
        } else {
            throw new IllegalArgumentException("Invalid email or password.");
        }
    }

    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }
}