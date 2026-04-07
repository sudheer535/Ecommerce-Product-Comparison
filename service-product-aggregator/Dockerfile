FROM node:18-alpine

# Set the working directory inside the portable container
WORKDIR /app

# Copy the dependency manifest files first
COPY package*.json ./

# Install the exact dependencies needed
RUN npm install --production

# Copy the actual backend source code into the container
COPY src/ ./src/

# Expose the API port securely
EXPOSE 4001

# Command to run when the container starts
CMD ["node", "src/index.js"]
