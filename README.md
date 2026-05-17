# TrafficGuard – Kubernetes-Based Traffic Violation Management System

## Overview

TrafficGuard is a full-stack traffic violation reporting and fine payment platform designed with modern DevOps practices. The application allows users to report traffic violations, check penalties, and manage fine payments through a responsive web interface.

The project was containerized using Docker and deployed locally on Kubernetes using Minikube. Monitoring and observability were implemented with Prometheus, while GitHub Actions was configured to automate Continuous Integration (CI) workflows.

This project demonstrates practical implementation of:

- Containerization
- Kubernetes orchestration
- CI/CD automation
- Monitoring and scaling
- Frontend and backend deployment management

---

## Features

- Traffic violation reporting
- Violation tracking system
- Fine payment interface
- Responsive React frontend
- Backend API integration
- Kubernetes pod scaling
- Prometheus monitoring
- GitHub Actions CI pipeline

---

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS

### Backend
- Node.js
- Express.js

### DevOps & Cloud-Native Tools
- Docker
- Kubernetes
- Minikube
- Prometheus
- GitHub Actions

---

## DevOps Implementation

### Docker
- Created Docker images for frontend and backend services
- Added `.dockerignore` optimization
- Built production-ready containers

### Kubernetes
- Configured deployments and services
- Managed frontend and backend pods
- Implemented replica scaling
- Exposed applications using Kubernetes services

### Monitoring
- Integrated Prometheus for metrics monitoring
- Verified backend service health using Prometheus queries

### CI/CD
- Implemented GitHub Actions workflow
- Automated:
  - dependency installation
  - frontend build validation
  - backend dependency verification

---

## Kubernetes Components

| Component | Purpose |
|---|---|
| Frontend Deployment | Hosts React frontend |
| Backend Deployment | Hosts API server |
| Services | Internal/external communication |
| Prometheus Deployment | Monitoring and metrics |
| Replica Scaling | High availability testing |

---

## Project Structure

```bash
TrafficGuard-master/
│
├── .github/workflows/
├── k8s/
├── server/
├── src/
├── Dockerfile
├── Docker-compose.yml
├── package.json
└── README.md
```

---

## Running Locally

### Install dependencies

```bash
npm install
```

### Run frontend

```bash
npm run dev
```

### Build production frontend

```bash
npm run build
```

---

## Docker Commands

### Build Docker image

```bash
docker build -t trafficguard-frontend .
```

### Load image into Minikube

```bash
minikube image load trafficguard-frontend
```

---

## Kubernetes Deployment

### Apply Kubernetes configuration

```bash
kubectl apply -f k8s/
```

### Check pods

```bash
kubectl get pods
```

### Scale frontend deployment

```bash
kubectl scale deployment frontend --replicas=4
```

---

## Prometheus Monitoring

### Open Prometheus

```bash
minikube service prometheus-service
```

### Health Query

```promql
up
```

---

## CI/CD Pipeline

GitHub Actions automatically:

- installs dependencies
- builds frontend
- validates project integrity on every push to `main`

Workflow file:

```bash
.github/workflows/ci.yml
```

---

## Future Improvements

- Deploy on AWS EKS / Azure AKS / Google GKE
- Add Ingress Controller
- Configure HTTPS with TLS
- Implement Helm Charts
- Add Grafana dashboards
- Configure production-grade CI/CD pipeline
- Add database integration

---

## Author

Siddhartha  
B.Tech – Cloud Computing  
DevOps & Cloud Enthusiast