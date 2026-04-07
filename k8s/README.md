# Kubernetes Deployment Guide

This repository contains the baseline Kubernetes `Deployment` and `Service` descriptors.

## Prerequisites
- **Docker**: For building the images locally.
- **Minikube / Docker Desktop / EKS**: A running Kubernetes cluster.
- **kubectl**: CLI tool configured to communicate with your cluster.

## Step 1: Build Docker Images (Local Cluster)
Before applying the manifests to a local cluster (like Minikube), you need to build the Docker image for the aggregator service and push it to the cluster's registry.

If you are using Docker Desktop Kubernetes:
```bash
cd ../service-product-aggregator
# You must create a Dockerfile here first:
# FROM node:20-alpine
# WORKDIR /app
# COPY package*.json ./
# RUN npm install --production
# COPY . .
# EXPOSE 4001
# CMD ["npm", "start"]

docker build -t my-registry/product-aggregator:v1 .
```

## Step 2: Apply the Manifests

Apply Redis cache first:
```bash
kubectl apply -f k8s/redis-deployment.yaml
```

Then apply the aggregator microservice:
```bash
kubectl apply -f k8s/aggregator-deployment.yaml
```

## Step 3: Verify the Deployment
```bash
kubectl get pods
# Make sure `product-aggregator` has 3 replicas running
kubectl get svc
```

## Next Steps for Production
- Add **Ingress Controllers** (NGINX Ingress) to route external traffic to your services.
- Define a **StatefulSet** for MongoDB if deploying databases inside K8s.
- Incorporate **Horizontal Pod Autoscaling (HPA)** for dynamic scaling based on CPU and memory metrics.
