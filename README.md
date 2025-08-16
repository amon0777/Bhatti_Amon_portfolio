# Amon Bhatti Portfolio

A modern developer portfolio built with a **custom React component library** and styled using **styled-components**.  
The application is fully containerized with Docker for easy deployment.

---

## 🚀 Features
- Custom-built reusable React components (Button, Card, Label, Text, HeroImage)
- Styled with `styled-components` for modular and responsive design
- Showcases real-world projects with tech stack details
- Fully containerized for consistent deployment

---

## 📦 Getting Started

Follow these instructions to run the portfolio locally using **Docker** or directly via **Node.js**.

### 1️⃣ Prerequisites
- [Docker](https://docs.docker.com/get-docker/) installed on your system  
- (Optional) [Node.js](https://nodejs.org/) installed if running without Docker

---

### 2️⃣ Running with Docker

**Clone the repository:**
```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/amon-portfolio.git
cd amon-portfolio
Build the Docker image:

docker build -t amon_portfolio .


Run the container:

docker run -d -p 5575:80 --name amon_portfolio amon_portfolio


-p 5575:80 → Maps your local port 5575 to the container’s port 80

--name amon_portfolio → Gives the container a friendly name

Open in browser:

http://localhost:5575

3️⃣ Running Locally (Without Docker)

Install dependencies:

npm install


Start development server:

npm start


Runs on http://localhost:3000 by default