package com.urban.civic_services.controller;

import com.urban.civic_services.model.User;
import com.urban.civic_services.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @PostMapping("/login")
public String login(@RequestBody User loginRequest) {
    User user = userService.findByEmail(loginRequest.getEmail());
    
    if (user != null && userService.checkPassword(loginRequest.getPassword(), user.getPassword())) {
        return "Login Successful! Welcome " + user.getName();
    } else {
        return "Invalid email or password.";
    }
}

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }
}