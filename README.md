# JobBridge – Full-Stack Job Portal

JobBridge is a full-stack job portal application developed using Java, Spring Boot, MySQL, HTML, CSS and JavaScript. It allows users to browse job listings, view job details, search for opportunities and submit job applications.

## Technologies Used

**Backend**
- Java 25
- Spring Boot
- Spring Data JPA
- Hibernate
- RESTful APIs
- Maven

**Frontend**
- HTML5
- CSS3
- JavaScript
- Fetch API

**Database**
- MySQL

**Development Tools**
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git and GitHub

## Features

- Display available job listings.
- View individual job details.
- Search jobs by keyword.
- Create, update and delete job listings through REST APIs.
- Submit job applications.
- Store job listings and applications in MySQL.
- Connect frontend pages with backend REST APIs.

## Project Structure

```text
job-portal/
├── backend/
│   └── jobportal/
│       ├── src/
│       ├── pom.xml
│       └── mvnw
└── frontend/
    ├── index.html
    ├── job-details.html
    ├── apply.html
    ├── login.html
    ├── register.html
    ├── css/
    └── js/
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/darshano00300/jobbridge-job-portal.git
```

### 2. Create the MySQL database

```sql
CREATE DATABASE jobportal_db;
```

### 3. Configure database connection

Open `backend/jobportal/src/main/resources/application.properties` and configure your database credentials.

Set the `DB_PASSWORD` environment variable to your local MySQL password.

### 4. Run the Spring Boot backend

Open a terminal inside the `backend/jobportal` directory and execute:

```bash
.\mvnw.cmd spring-boot:run
```

### 5. Open the frontend

Open `frontend/index.html` in your browser.

Make sure the backend is running before using the job listing and application features.

## Future Improvements

- Implement backend authentication and authorization.
- Add recruiter and job seeker dashboards.
- Add resume upload functionality.
- Improve job filtering and application tracking.

## Developer

**Darshan O**

GitHub: https://github.com/darshano00300

