# Use an official Node.js runtime as a parent image
FROM node:14

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install any needed packages
RUN npm install

# Copy the rest of the application's source code
COPY . .

# Build the React application
RUN npm run build

# Serve the application using a lightweight server
RUN npm install -g serve
CMD ["serve", "-s", "build", "-l", "3000"]
