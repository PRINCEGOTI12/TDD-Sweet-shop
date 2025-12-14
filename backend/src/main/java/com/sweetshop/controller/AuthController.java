package com.sweetshop.controller;

import com.sweetshop.model.User;
import com.sweetshop.security.JwtUtil;
import com.sweetshop.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;
    private final JwtUtil jwtUtil;

    public AuthController(AuthService authService, JwtUtil jwtUtil) {
        this.authService = authService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        // Server-side registration is permanently disabled to prevent storing
        // profile data in MongoDB Atlas. Frontend stores registration locally.
        return ResponseEntity.status(403).body(Map.of("error", "Registration is disabled on the server"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
      try {
        String username = body.get("username");
        String password = body.get("password");
        User user = authService.authenticate(username, password);
        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
        return ResponseEntity.ok(Map.of("token", token));
      } catch (RuntimeException ex) {
        return ResponseEntity.status(400).body(Map.of("error", ex.getMessage()));
      } catch (Exception ex) {
        return ResponseEntity.status(500).body(Map.of("error", "Internal server error"));
      }
    }
}
