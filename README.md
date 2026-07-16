# 🏠 Maa Karma Hostel Management System

A full-stack Hostel Management System designed to simplify hostel administration and improve the experience for students. The system provides secure authentication, room management, complaint handling, notices, mess management, enquiries, and administrative dashboards through RESTful APIs.

---

## 🚀 Features

- 🔐 JWT-based User Authentication & Authorization
- 👤 User & Manager Management
- 🛏️ Room Allocation and Availability Tracking
- 📝 Complaint Registration and Status Tracking
- 📢 Notice Management
- 🍽️ Mess Menu and Price Management
- 📩 Student Enquiry Management
- 📊 Dashboard Statistics APIs
- 📧 Email Notification Support
- 🗄️ Database Version Control using Flyway

---

## 🛠️ Tech Stack

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- REST API

### Database
- PostgreSQL
- Flyway Migration

### Authentication
- JWT (JSON Web Token)

### Build Tool
- Maven

---

## 📂 Project Structure

```
hostel-backend
│
├── controller
├── service
├── repository
├── entity
├── dto
├── config
├── security
├── exception
├── util
└── resources
```

---

## 📌 Modules

### Authentication
- User Login
- JWT Token Generation
- Secure API Access

### User Management
- User Profile
- Manager Profile
- Role-Based Access

### Room Management
- Add Rooms
- View Available Rooms
- Update Room Details
- Room Allocation

### Complaint Management
- Register Complaints
- Update Complaint Status
- View Complaint History

### Notice Management
- Create Notices
- View Notices
- Pin Important Notices

### Mess Management
- Weekly Menu
- Daily Menu
- Meal Prices

### Enquiry Management
- Student Enquiries
- Enquiry Status Tracking

### Dashboard
- Hostel Statistics
- Occupancy Information
- Overall System Insights

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/maa-karma-hostel.git
```

### Navigate to Project

```bash
cd hostel-backend
```

### Configure Database

Update the database configuration inside:

```
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/hostel_db
spring.datasource.username=postgres
spring.datasource.password=your_password
```

---

## ▶️ Run the Project

Using Maven

```bash
mvn spring-boot:run
```

Or

```bash
./mvnw spring-boot:run
```

Application will start at:

```
http://localhost:8080
```

---

## 🔑 Main API Endpoints

| Module | Endpoint |
|---------|----------|
| Authentication | `/api/auth` |
| Users | `/api/users` |
| Managers | `/api/managers` |
| Rooms | `/api/rooms` |
| Complaints | `/api/complaints` |
| Notices | `/api/notices` |
| Mess | `/api/mess` |
| Enquiries | `/api/enquiries` |
| Statistics | `/api/stats` |

---

## 📸 Future Enhancements

- Student Dashboard
- Online Fee Payment
- Attendance Management
- Visitor Management
- Hostel Leave Requests
- Room Booking System
- Analytics Dashboard
- Mobile Application

---
