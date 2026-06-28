import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { MatTableModule } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatSortModule } from "@angular/material/sort";
import { MatCardModule } from "@angular/material/card";
import { MatSnackBarModule, MatSnackBar } from "@angular/material/snack-bar";
import { RouterModule } from "@angular/router";
import { EmployeeService, Employee } from "../employee.service";

@Component({
  selector: "app-employee-list",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatSortModule,
    MatCardModule,
    MatSnackBarModule,
    RouterModule,
  ],
  templateUrl: "./employee-list.component.html",
  styleUrl: "./employee-list.component.css",
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  displayedColumns: string[] = [
    "name",
    "email",
    "phoneNumber",
    "department",
    "actions",
  ];
  searchTerm: string = "";

  constructor(
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getAllEmployees().subscribe({
      next: (employees) => {
        this.employees = employees;
      },
      error: (error) => {
        this.snackBar.open("Error loading employees", "Close", {
          duration: 3000,
        });
      },
    });
  }

  searchEmployees(): void {
    if (this.searchTerm.trim()) {
      this.employeeService.searchEmployeesByName(this.searchTerm).subscribe({
        next: (employees) => {
          this.employees = employees;
        },
        error: (error) => {
          this.snackBar.open("Error searching employees", "Close", {
            duration: 3000,
          });
        },
      });
    } else {
      this.loadEmployees();
    }
  }

  deleteEmployee(id: number): void {
    if (confirm("Are you sure you want to delete this employee?")) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          this.snackBar.open("Employee deleted successfully", "Close", {
            duration: 3000,
          });
          this.loadEmployees();
        },
        error: (error) => {
          this.snackBar.open("Error deleting employee", "Close", {
            duration: 3000,
          });
        },
      });
    }
  }
}
