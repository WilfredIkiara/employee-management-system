import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatSnackBarModule, MatSnackBar } from "@angular/material/snack-bar";
import { RouterModule } from "@angular/router";
import { EmployeeService } from "../employee.service";

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    RouterModule,
  ],
  templateUrl: "./dashboard.component.html",
  styleUrl: "./dashboard.component.css",
})
export class DashboardComponent implements OnInit {
  totalEmployees: number = 0;
  departmentStats: { [key: string]: number } = {};

  constructor(
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadDashboardStats();
  }

  loadDashboardStats(): void {
    this.employeeService.getAllEmployees().subscribe({
      next: (employees) => {
        this.totalEmployees = employees.length;
        this.calculateDepartmentStats(employees);
      },
      error: (error) => {
        this.snackBar.open("Error loading dashboard statistics", "Close", {
          duration: 3000,
        });
      },
    });
  }

  private calculateDepartmentStats(employees: any[]): void {
    this.departmentStats = {};
    employees.forEach((employee) => {
      const dept = employee.department;
      this.departmentStats[dept] = (this.departmentStats[dept] || 0) + 1;
    });
  }

  getDepartmentCount(department: string): number {
    return this.departmentStats[department] || 0;
  }

  getTopDepartments(): { name: string; count: number }[] {
    return Object.entries(this.departmentStats)
      .map(([name, count]) => ({ name, count: count as number }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }
}
