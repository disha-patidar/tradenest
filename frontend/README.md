# TradeNest – Stock Trading Platform

TradeNest is a full-stack stock trading platform inspired by modern trading applications. It provides an interactive interface for exploring stock market data, visualizing price movements, and managing user interactions.

The application is built using the MERN stack and Dockerized to simplify application setup and deployment.

## 🚀 Features

- **User Authentication:** Secure user authentication using JWT.
- **Role-Based Access:** Role-based authorization for managing access to application features.
- **Stock Market Data:** Fetches stock market data using the Twelve Data API.
- **Interactive Charts:** Visualizes stock price movements using Chart.js.
- **Responsive UI:** User interface designed using React.js, Tailwind CSS, and Material UI.
- **Full-Stack Architecture:** Separate frontend and backend for better code organization.
- **Dockerized Application:** Containerized application for a consistent development and execution environment.

## 🛠️ Tech Stack

| Category         | Technologies                        |
| ---------------- | ----------------------------------- |
| Frontend         | React.js, Tailwind CSS, Material UI |
| Backend          | Node.js, Express.js                 |
| Database         | MongoDB                             |
| Authentication   | JSON Web Tokens (JWT)               |
| Charts           | Chart.js                            |
| Stock Market API | Twelve Data API                     |
| Containerization | Docker, Docker Compose              |

## 📁 Project Structure

```text
TradeNest/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── .dockerignore
├── .env.example
└── README.md
```

_Note: The directory structure may vary depending on the actual project implementation._

## ⚙️ Getting Started

### Prerequisites

Ensure that the following tools are installed:

- [Docker](https://www.docker.com/)
- Docker Compose
- Git (optional, for cloning the repository)

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd TradeNest
```

### 2. Configure Environment Variables

Create the required environment configuration files based on your backend and frontend setup.

Example backend environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
TWELVE_DATA_API_KEY=your_twelve_data_api_key
```

Add any additional environment variables required by your application.

**Important:** Never commit actual API keys, database credentials, or JWT secrets to a public repository.

### 3. Run the Application Using Docker

Build and start the application containers:

```bash
docker compose up --build
```

To run the containers in the background:

```bash
docker compose up --build -d
```

To stop the application:

```bash
docker compose down
```

Make sure the environment variables and port mappings match your `docker-compose.yml` configuration.

### 4. Access the Application

Once the containers are running, open the configured frontend URL in your browser.

Example:

```text
http://localhost:3000
```

The actual URL and port depend on your Docker configuration.

## 🔐 Security

- JWT-based authentication and authorization.
- Environment variables for sensitive configuration.
- Role-based access control.
- API keys and credentials excluded from version control.

## 🎯 Project Objective

The objective of TradeNest is to develop a full-stack stock trading platform while gaining practical experience in frontend development, backend API development, database integration, authentication, third-party API integration, and Docker-based containerization.

## 👩‍💻 Author

**Disha Patidar**

B.Tech – Information Technology
Shri Govindram Seksaria Institute of Technology and Science (SGSITS), Indore

## 📌 Note

TradeNest is a learning and development project. Stock market data availability depends on the configured API provider and its subscription limits. The application should not be considered a live brokerage or financial advisory platform unless those capabilities are specifically implemented.
