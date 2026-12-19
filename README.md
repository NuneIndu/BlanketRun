# Blanket Run – Winter Donation Coordination System

## 1. About the Project

Blanket Run is a winter donation coordination system that connects donors, shelters, and volunteers to help distribute blankets and other winter essentials to people in need.

The application helps manage donations, shelter requirements, matching, and pickup coordination.

## 2. Problem Statement

During winter, many people struggle to access blankets and other warm essentials. Donors, shelters, and volunteers often face difficulties coordinating donations and distribution.

Blanket Run provides a centralized platform to make this process easier and more organized.

## 3. Objectives

- Connect donors with shelters.
- Manage winter donations.
- Track shelter requirements.
- Automatically match donations with shelter requests.
- Help volunteers coordinate pickups.
- Ensure proper quantity allocation.

## 4. Features

- Register winter donations.
- Register shelter requests.
- Automatically match donations with shelter requests.
- Allocate quantities based on availability and demand.
- Prevent duplicate pickup allocations.
- Allow volunteers to claim pickups.
- Track pickup status:
  - AVAILABLE
  - CLAIMED
  - IN_TRANSIT
  - DELIVERED

## 5. Screenshots



### Donation Management
![Donation Management](<img width="1902" height="908" alt="image" src="https://github.com/user-attachments/assets/3e2e931e-c274-409f-96d8-c71f657195a0" />
)

### Shelter Requests
![Shelter Requests](<img width="1873" height="895" alt="image" src="https://github.com/user-attachments/assets/0dfce50b-e46b-425e-b6c6-f264c7ddae64" />
)
<img width="1872" height="886" alt="image" src="https://github.com/user-attachments/assets/6845a2f0-b819-4518-8182-2326aa41291f" />


### Pickup Management
![Pickup Management](<img width="1890" height="842" alt="image" src="https://github.com/user-attachments/assets/8658ea74-2e8d-452a-bd7e-4b3ba416d5bb" />
)
<img width="1876" height="716" alt="image" src="https://github.com/user-attachments/assets/e85cec0a-4e48-4e64-93d7-f54a9327c520" />
<img width="1908" height="637" alt="image" src="https://github.com/user-attachments/assets/23093577-22e4-48b2-a9dd-1d967d9a1b06" />
<img width="1897" height="645" alt="image" src="https://github.com/user-attachments/assets/94770a57-f4c1-4295-b31a-fcce353c8696" />




## 6. Technologies Used

### Frontend
- HTML
- CSS
- JavaScript
- Bootstrap

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- REST API

### Database
- H2 Database

## 7. Project Structure

```text
BlanketRun/
├── backend/
│   ├── src/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
├── screenshots/
│   ├── home.png
│   ├── donations.png
│   ├── requests.png
│   └── pickups.png
├── index.html
├── app.js
├── apiClient.js
└── README.md
```

## 8. How to Run the Project

### Prerequisites
- Java 21
- Git
- Visual Studio Code
- Web browser

### Step 1: Clone the Repository

```bash
git clone https://github.com/NuneIndu/BlanketRun.git
```

### Step 2: Start the Backend

Open the backend folder in the terminal.

Run:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### Step 3: Start the Frontend

1. Open the project in Visual Studio Code.
2. Open `index.html`.
3. Right-click and select **Open with Live Server**.

### Step 4: Access the Database

H2 Database Console:

`http://localhost:8080/h2-console`

## 9. Future Enhancements

- Online deployment.
- User authentication.
- Real-time notifications.
- Improved volunteer coordination.
- Donation and delivery reports.

## 10. GitHub Repository

[Blanket Run – GitHub Repository](https://github.com/NuneIndu/BlanketRun)

## 11. Conclusion

Blanket Run aims to make winter donation distribution easier and more organized by connecting donors, shelters, and volunteers through a simple digital platform. It helps improve coordination, manage resources, and support people in need during winter.
