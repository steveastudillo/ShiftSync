package com.shiftsync.controller;
import com.shiftsync.model.Shift;
import com.shiftsync.service.ShiftService;
import org.springframework.web.bind.annotation.*;
import com.shiftsync.dto.ShiftRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import java.util.List;

@RestController
@RequestMapping("/api/v1/shifts")
public class ShiftController {
    private final ShiftService shiftService;
    public ShiftController(ShiftService shiftService) {
        this.shiftService = shiftService;
    }

    @GetMapping
    public List<Shift> getAllShifts() {
        return shiftService.getAllShifts();
    }

    @GetMapping("/{id}")
    public Shift getShiftById(@PathVariable("id") Long id) {
        return shiftService.getShiftById(id);
    }

    @GetMapping("/employee/{employeeId}")
    public List<Shift> getShiftsByEmployee(
            @PathVariable("employeeId") Long employeeId) {
        return shiftService.getShiftsByEmployee(employeeId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Shift createShift(@Valid @RequestBody ShiftRequest request) {
        return shiftService.createShift(request);
    }
}