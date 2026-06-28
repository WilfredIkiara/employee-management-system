# Employee Management System

A full-stack Employee Management System built with Spring Boot (backend) and Angular (frontend).

## Project Structure

```
employee-management-system/
├── backend/                 # Spring Boot Backend
│   ├── src/main/java/com/employeemanagement/
│   │   ├── controller/     # REST Controllers
│   │   ├── service/        # Business Logic
│   │   ├── repository/     # Data Access Layer
│   │   ├── entity/         # JPA Entities
│   │   ├── dto/            # Data Transfer Objects
│   │   └── exception/      # Custom Exceptions
│   └── src/main/resources/
│       └── application.properties
│
└── frontend/               # Angular Frontend
    └── src/
        ├── app/
        │   ├── employees/  # Employee Feature Module
        │   │   ├── employee-list/     # List all employees
        │   │   ├── employee-form/     # Add/Edit employee
        │   │   ├── employee-details/  # View employee details
        │   │   └── dashboard/         # Statistics dashboard
        │   └── ...
        └── environments/   # Environment configurations
```

## Features

### Backend Features

- RESTful API with Spring Boot
- Spring Data JPA for database operations
- MySQL database
- DTO pattern for data transfer
- Comprehensive validation
- Custom exception handling
- Layered architecture (Controller-Service-Repository)
- Search functionality
- Pagination support

### Frontend Features

- Angular 17+ with standalone components
- Angular Material UI components
- Reactive forms with validation
- Employee list with search
- Add/Edit employee forms
- Employee details view
- Dashboard with statistics
- Responsive design
- Success/error notifications

### Bonus Features

- Search employees by name
- Dashboard showing:
  - Total employees count
  - Employees per department
  - Department statistics with progress bars
- Responsive design for mobile devices

## Technology Stack

### Backend

- Java 17+
- Spring Boot 3.2.0
- Spring Data JPA
- MySQL Database
- Maven
- Lombok

### Frontend

- Angular 17+
- Angular Material
- TypeScript
- RxJS
- Reactive Forms

## Prerequisites

Before running this application, make sure you have the following installed:

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0 or higher
- Node.js 18+ and npm
- Angular CLI (optional, can use npx)

## Database Setup

1. Install MySQL if not already installed
2. Create a database named `employee_management_db`:
   ```sql
   CREATE DATABASE employee_management_db;
   ```
3. Update database credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

## Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd employee-management-system/backend
   ```

2. Install dependencies and build:

   ```bash
   mvn clean install
   ```

3. Run the application:

   ```bash
   mvn spring-boot:run
   ```

   The backend will start on `http://localhost:8080/api`

4. Access the API:
   - Base URL: `http://localhost:8080/api`
   - API Documentation: Available via endpoints listed below

## Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd employee-management-system/frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm start
   ```

   Or using Angular CLI:

   ```bash
   ng serve
   ```

   The frontend will start on `http://localhost:4200`

4. Access the application:
   - Open browser and navigate to `http://localhost:4200`

## API Endpoints

### Employee Endpoints

| Method | Endpoint                            | Description                   |
| ------ | ----------------------------------- | ----------------------------- |
| POST   | `/api/employees`                    | Create a new employee         |
| GET    | `/api/employees`                    | Get all employees             |
| GET    | `/api/employees/{id}`               | Get employee by ID            |
| PUT    | `/api/employees/{id}`               | Update employee               |
| DELETE | `/api/employees/{id}`               | Delete employee               |
| GET    | `/api/employees/search?name={name}` | Search employees by name      |
| GET    | `/api/employees/paginated`          | Get employees with pagination |
| GET    | `/api/employees/dashboard/stats`    | Get dashboard statistics      |

### Request/Response Examples

#### Create Employee

**Request:**

```json
POST /api/employees
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phoneNumber": "+1234567890",
  "department": "IT"
}
```

**Response:**

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phoneNumber": "+1234567890",
  "department": "IT",
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

## Validation Rules

### Backend Validation

- **Name**: Required, max 100 characters
- **Email**: Required, must be valid email format, must be unique
- **Phone Number**: Required, must be 10-15 digits, can start with +
- **Department**: Required, max 50 characters

### Frontend Validation

- Real-time form validation
- Required field indicators
- Email format validation
- Phone number format validation
- Error messages displayed below each field

## Project Architecture

### Backend Architecture

```
Controller Layer (REST endpoints)
    ↓
Service Layer (Business logic)
    ↓
Repository Layer (Data access)
    ↓
Database (MySQL)
```

### Frontend Architecture

```
Components (UI)
    ↓
Services (API communication)
    ↓
Backend API
```

## Key Design Decisions

1. **Layered Architecture**: Separation of concerns with Controller-Service-Repository pattern
2. **DTO Pattern**: Separate DTOs for requests and responses to decouple API from entity
3. **Validation**: Bean validation on backend, reactive forms on frontend
4. **Exception Handling**: Global exception handler with custom exceptions
5. **Standalone Components**: Angular 17+ standalone components for better performance
6. **Angular Material**: Consistent UI/UX with Material Design
7. **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

## Troubleshooting

### Backend Issues

- **Port 8080 already in use**: Change `server.port` in `application.properties`
- **Database connection error**: Verify MySQL is running and credentials are correct
- **Table not found**: Ensure `spring.jpa.hibernate.ddl-auto=update` is set

### Frontend Issues

- **Module not found errors**: Run `npm install` to install dependencies
- **CORS errors**: Backend is configured to allow all origins in development
- **TypeScript errors**: Ensure all dependencies are installed correctly

## Development

### Adding New Features

1. Backend: Add entity → Repository → Service → Controller
2. Frontend: Add component → Service method → Route

### Database Changes

- Modify entity class
- Hibernate will auto-update the schema (development mode)
- For production, use Flyway or Liquibase for migrations

## License

This project is created for educational purposes.

## Author

Employee Management System - Full Stack Demo
