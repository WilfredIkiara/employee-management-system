import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatCardModule } from "@angular/material/card";
import { MatSnackBarModule, MatSnackBar } from "@angular/material/snack-bar";
import { RouterModule, ActivatedRoute, Router } from "@angular/router";
import { EmployeeService, EmployeeRequest } from "../employee.service";

@Component({
  selector: "app-employee-form",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule,
    RouterModule,
  ],
  templateUrl: "./employee-form.component.html",
  styleUrl: "./employee-form.component.css",
})
export class EmployeeFormComponent implements OnInit {
  employeeForm: any;
  employeeId: number | null = null;
  isEditMode: boolean = false;
  departments: string[] = [
    "IT",
    "HR",
    "Finance",
    "Marketing",
    "Sales",
    "Operations",
  ];

  constructor(
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.employeeForm = {
      name: "",
      email: "",
      phoneNumber: "",
      department: "",
    };

    this.employeeId = this.route.snapshot.params["id"];
    if (this.employeeId) {
      this.isEditMode = true;
      this.loadEmployee();
    }
  }

  loadEmployee(): void {
    this.employeeService.getEmployeeById(this.employeeId!).subscribe({
      next: (employee) => {
        this.employeeForm = {
          name: employee.name,
          email: employee.email,
          phoneNumber: employee.phoneNumber,
          department: employee.department,
        };
      },
      error: (error) => {
        this.snackBar.open("Error loading employee details", "Close", {
          duration: 3000,
        });
      },
    });
  }

  onSubmit(): void {
    if (this.isEditMode) {
      this.updateEmployee();
    } else {
      this.createEmployee();
    }
  }

  createEmployee(): void {
    const employeeRequest: EmployeeRequest = {
      name: this.employeeForm.name,
      email: this.employeeForm.email,
      phoneNumber: this.employeeForm.phoneNumber,
      department: this.employeeForm.department,
    };

    this.employeeService.createEmployee(employeeRequest).subscribe({
      next: () => {
        this.snackBar.open("Employee created successfully", "Close", {
          duration: 3000,
        });
        this.router.navigate(["/employees"]);
      },
      error: (error) => {
        this.snackBar.open("Error creating employee", "Close", {
          duration: 3000,
        });
      },
    });
  }

  updateEmployee(): void {
    const employeeRequest: EmployeeRequest = {
      name: this.employeeForm.name,
      email: this.employeeForm.email,
      phoneNumber: this.employeeForm.phoneNumber,
      department: this.employeeForm.department,
    };

    this.employeeService
      .updateEmployee(this.employeeId!, employeeRequest)
      .subscribe({
        next: () => {
          this.snackBar.open("Employee updated successfully", "Close", {
            duration: 3000,
          });
          this.router.navigate(["/employees"]);
        },
        error: (error) => {
          this.snackBar.open("Error updating employee", "Close", {
            duration: 3000,
          });
        },
      });
  }

  onCancel(): void {
    this.router.navigate(["/employees"]);
  }
}
