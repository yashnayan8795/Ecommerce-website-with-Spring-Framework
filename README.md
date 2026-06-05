# E-Commerce Microservice Architecture

This is a full-stack e-commerce web application where users can browse products, view product details, and search through a catalogue. The backend is built with Spring Boot and organized into independent services — a product service for handling all product-related data, an API gateway that acts as the single entry point for the frontend, and a discovery server that keeps track of all running services. The frontend is built with React and communicates with the backend entirely through the gateway.

The entire application is containerized using Docker and can be brought up locally with a single command. A Jenkins pipeline is also included for automating the build, test, and containerization process.

## Table of Contents
- [Architecture Overview](#architecture-overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [CI/CD Pipeline](#cicd-pipeline)
- [Testing](#testing)

## Architecture Overview

The system is designed around a standard microservice pattern using Spring Cloud components.

```mermaid
graph TD;
    subgraph Frontend
        UI[React Web App]
    end;
    subgraph Backend
        GW[API Gateway]
        DS[Discovery Server]
        PS[Product Service]
    end;

    UI -->|API Requests| GW;
    GW -->|Service Discovery| DS;
    GW -->|Routes Traffic| PS;
    PS -->|Registers| DS;
```

1. **Discovery Server (Netflix Eureka)**: Acts as a service registry. All microservices register themselves here upon startup, allowing them to locate each other dynamically without hardcoded URLs.
2. **API Gateway (Spring Cloud Gateway)**: Serves as the single entry point for the frontend. It resolves routes via the Discovery Server and forwards requests to the appropriate backend service.
3. **Product Service**: The core domain service responsible for managing product data, handling CRUD operations, image storage, and search functionality.
4. **Frontend**: A decoupled React application that consumes the backend APIs through the API Gateway.

## Technology Stack

### Backend
* **Java 21** & **Spring Boot 3.3**
* **Spring Cloud 2023.0.2** (Netflix Eureka, Spring Cloud Gateway)
* **H2 Database**: An in-memory database utilized for streamlined local development and testing.
* **Maven**: Build tool and dependency management.

### Frontend
* **React 18** & **Vite**: For a fast, modern build environment.
* **Tailwind CSS**: For responsive, custom utility-class styling.

### DevOps & Infrastructure
* **Docker & Docker Compose**: For containerization and local orchestration.
* **Jenkins**: A declarative pipeline (`Jenkinsfile`) is provided for continuous integration, handling the build, test, and containerization processes.

## Project Structure

The repository is organized into backend and frontend domains:

```text
.
├── backend
│   ├── api-gateway          # Spring Cloud Gateway service
│   ├── discovery-server     # Netflix Eureka registry
│   └── product-service      # Core business logic and data access
├── frontend
│   └── web-app              # React application
├── docker-compose.yml       # Orchestrates the entire stack
└── Jenkinsfile              # CI/CD pipeline definition
```

## Prerequisites

To run this project locally, you will need:
- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- [Java 21](https://adoptium.net/) (If running services outside of Docker)
- [Node.js](https://nodejs.org/) (v20+, if running the frontend outside of Docker)
- Git

## Getting Started

### Using Docker Compose (Recommended)

The simplest way to run the complete architecture is using Docker Compose. This will build the images and start all services in the correct order.

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/Ecommerce-website-with-Spring-Framework.git
   cd Ecommerce-website-with-Spring-Framework
   ```

2. Start the infrastructure:
   ```bash
   docker-compose up --build -d
   ```

3. Access the services:
   - **Frontend UI**: http://localhost:5173
   - **API Gateway**: http://localhost:8080
   - **Eureka Dashboard**: http://localhost:8761

### Running Services Individually (Development Mode)

For local development and debugging, you may want to run the services individually without Docker.

1. **Start the Discovery Server:**
   ```bash
   cd backend/discovery-server
   ./mvnw spring-boot:run
   ```
2. **Start the API Gateway:**
   ```bash
   cd backend/api-gateway
   ./mvnw spring-boot:run
   ```
3. **Start the Product Service:**
   ```bash
   cd backend/product-service
   ./mvnw spring-boot:run
   ```
4. **Start the Frontend:**
   ```bash
   cd frontend/web-app
   npm install
   npm run dev
   ```

## CI/CD Pipeline

The project includes a `Jenkinsfile` at the root directory to demonstrate automated continuous integration. 

The pipeline defines the following stages:
1. **Checkout**: Retrieves the latest code from the repository.
2. **Build and Test**: Uses the OS-specific Maven wrapper to compile the backend code and execute unit tests.
3. **Archive Artifact**: Archives the generated `.jar` files for deployment.
4. **Build Docker Image**: Constructs the Docker images using the multi-stage `Dockerfile` definitions.

## Testing

* **Unit Tests**: Backend tests can be executed by running `./mvnw test` within the respective service directories.
* **API Testing**: A Postman collection (`Ecom-Proj.postman_collection.json`) is included in the root directory. You can import this into Postman to manually test and verify all available endpoints.

