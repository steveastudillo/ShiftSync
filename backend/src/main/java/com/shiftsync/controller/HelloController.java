package com.shiftsync.controller;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.Map;

@RestController
public class HelloController {
    @GetMapping("/api/v1/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Welcome to ShiftSync!"
        );
    }

    @GetMapping("/api/v1/status")
    public Map<String, String> status() {
        return Map.of("application", "ShiftSync","status", "UP","version", "0.1.0");
    }
}