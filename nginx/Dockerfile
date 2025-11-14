# Stage 1: Build the Welcome Page Application
FROM node:18-alpine AS welcome_builder

WORKDIR /app/welcome-page

# Copy source code and install dependencies
COPY welcome-page/package*.json ./
RUN npm install
COPY welcome-page/ ./

# Run tests
RUN npm test -- --watchAll=false

# Build the application
RUN npm run build

# Stage 2: Build the Login Page Application
FROM node:18-alpine AS login_builder

WORKDIR /app/login-page

# Copy source code and install dependencies
COPY login-page/package*.json ./
RUN npm install
COPY login-page/ ./

# Run tests
RUN npm test -- --watchAll=false

# Build the application with the provided API base URL
ARG REACT_APP_API_BASE_URL=/api
RUN REACT_APP_API_BASE_URL=$REACT_APP_API_BASE_URL npm run build

# Stage 3: Create the final Nginx image
FROM nginx:1.25-alpine

# Copy the updated Nginx configuration
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built frontend applications to the Nginx server root
COPY --from=welcome_builder /app/welcome-page/build /usr/share/nginx/html
COPY --from=login_builder /app/login-page/build /usr/share/nginx/html/login

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
