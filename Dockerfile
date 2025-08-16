# Stage 1: Build the React application
FROM node:18-alpine AS builder
WORKDIR /bhatti_amon_portfolio_site
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY --from=builder /bhatti_amon_portfolio_site/build .
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
