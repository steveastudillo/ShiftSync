package com.shiftsync.dto;
import jakarta.validation.constraints.NotNull;
import java.time.Instant;

public record ShiftRequest(
    @NotNull(message = "Employee ID is required")
    Long employeeId,
    @NotNull(message = "Start time is required")
    Instant startTime,
    @NotNull(message = "End time is required")
    Instant endTime,
    String notes
) {
}