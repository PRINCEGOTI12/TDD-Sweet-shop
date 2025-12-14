package com.sweetshop.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Map;

@RestController
public class HomeController {

    @GetMapping("/")
    public void index(HttpServletResponse response) throws IOException {
        // Redirect to frontend dev server by default
        response.sendRedirect("http://localhost:3000");
    }

    // Let Spring Boot's BasicErrorController handle /error to avoid mapping conflicts
}
