package com.shiftsync.service;
import com.shiftsync.model.Shift;
import com.shiftsync.repository.ShiftRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.shiftsync.dto.ShiftRequest;
import com.shiftsync.model.Employee;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ShiftService {
    private final ShiftRepository shiftRepository;
    private final EmployeeService employeeService;
    public ShiftService(ShiftRepository shiftRepository, EmployeeService employeeService) {
        this.shiftRepository = shiftRepository;
        this.employeeService = employeeService;
    }

    public List<Shift> getAllShifts() {
        return shiftRepository.findAll();
    }

    public Shift getShiftById(Long id) {
        return shiftRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Shift not found"));
    }

    public List<Shift> getShiftsByEmployee(Long employeeId) {
        employeeService.getEmployeeById(employeeId);
        return shiftRepository.findByEmployee_IdOrderByStartTimeAsc(employeeId);
    }

    @Transactional
    public Shift createShift(ShiftRequest request) {
        if (!request.endTime().isAfter(request.startTime())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"End time must be after start time");
    }

    Employee employee = employeeService.getEmployeeById(request.employeeId());
    boolean conflict = shiftRepository.hasOverlappingShift(request.employeeId(), request.startTime(), request.endTime());
    if (conflict) {
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Employee already has a shift during this time");
    }

    Shift shift = new Shift(employee,request.startTime(),request.endTime(),request.notes());
        return shiftRepository.save(shift);
    }
}