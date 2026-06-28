package com.employeemanagement.service;

import com.employeemanagement.dto.EmployeeRequestDTO;
import com.employeemanagement.dto.EmployeeResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface EmployeeService {
    List<EmployeeResponseDTO> getAllEmployees();
    Page<EmployeeResponseDTO> getAllEmployees(Pageable pageable);
    EmployeeResponseDTO getEmployeeById(Long id);
    EmployeeResponseDTO createEmployee(EmployeeRequestDTO employeeDTO);
    EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO employeeDTO);
    void deleteEmployee(Long id);
    List<EmployeeResponseDTO> searchEmployeesByName(String name);
    Page<EmployeeResponseDTO> searchEmployeesByName(String name, Pageable pageable);
}