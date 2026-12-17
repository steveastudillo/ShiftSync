package com.shiftsync.service;
import com.shiftsync.model.Employee;
import com.shiftsync.repository.EmployeeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.shiftsync.dto.EmployeeRequest;
import java.util.List;

@Service
public class EmployeeService {
    private final EmployeeRepository employeeRepository;
    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Employee not found"));
    }
    public Employee createEmployee(EmployeeRequest request) {
        if (employeeRepository.existsByEmailIgnoreCase(request.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already exists");
    }

    Employee employee = new Employee(request.firstName(),request.lastName(),request.email(),request.role());
        return employeeRepository.save(employee);
    }
    public Employee updateEmployee(Long id, EmployeeRequest request) {
        Employee employee = getEmployeeById(id);
            if (employeeRepository.existsByEmailIgnoreCaseAndIdNot(request.email(), id)) {
                throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already exists");
    }

    employee.updateDetails(request.firstName(),request.lastName(),request.email(),request.role());
        return employeeRepository.save(employee);
    }
    
    public void deleteEmployee(Long id) {
        Employee employee = getEmployeeById(id);
        employeeRepository.delete(employee);
    }
}