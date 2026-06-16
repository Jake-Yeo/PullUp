FROM node:24-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json .

# Install dependencies
RUN npm ci

# Copy rest of the source code
COPY . .

# Expose Vite dev server port
EXPOSE 5173

CMD ["npm","run","dev"]