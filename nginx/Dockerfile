# Stage 1: Build the Frontend Application
FROM node:18-alpine AS builder

WORKDIR /app/frontend

# Copy source code and install dependencies
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./

# Run tests
RUN npm test -- --watchAll=false

# Build the application with the provided API base URL
ARG REACT_APP_API_BASE_URL=/api
RUN REACT_APP_API_BASE_URL=$REACT_APP_API_BASE_URL npm run build

# Stage 2: Create the final Nginx image
FROM nginx:1.25-alpine

# Copy the updated Nginx configuration
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built frontend application to the Nginx server root
COPY --from=builder /app/frontend/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
