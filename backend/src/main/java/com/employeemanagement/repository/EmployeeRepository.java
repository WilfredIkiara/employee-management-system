package com.employeemanagement.repository;

import com.employeemanagement.entity.Employee;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    boolean existsByEmail(String email);
    Optional<Employee> findByEmail(String email);
    boolean existsByEmailAndIdNot(String email, Long id);
    List<Employee> findByNameContainingIgnoreCase(String name);
    Page<Employee> findByNameContainingIgnoreCase(String name, Pageable pageable);
}