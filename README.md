# Flyrank Capstone Project

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-blue.svg)](https://nodejs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

A modern, production-grade web application built as the Capstone Project for the Flyrank Internship program. This repository demonstrates full-stack software engineering best practices, including robust architecture, responsive design, secure authentication, and database integrity.

---

## 🚀 Features

- **User Authentication & Authorization**: Secure signup, login, and role-based access control (RBAC) powered by industry-standard JWT/Auth libraries.
- **Dynamic Dashboard & Analytics**: Interactive data visualization, charts, and key performance indicators (KPIs) updated in real-time.
- **Resource Management (CRUD)**: Fully-featured Create, Read, Update, and Delete operations for core resources with server-side validation.
- **Responsive & Accessible UI**: A fully mobile-responsive interface styled beautifully following Material Design guidelines and modern CSS practices.
- **Robust API Layer**: Clean, RESTful API endpoints with structured error handling, rate limiting, and input validation.
- **Automated Testing**: Comprehensive unit and integration test coverage ensuring high reliability and regression prevention.

---

## 🛠️ Tech Stack

### Frontend
* **Framework**: React 18 / Next.js 14 (App Router)
* **Language**: TypeScript
* **Styling**: Tailwind CSS & Material UI (MUI)
* **State Management**: React Context API & TanStack Query (React Query)

### Backend
* **Runtime**: Node.js
* **Framework**: Next.js Server Actions & Route Handlers
* **Database ORM**: Prisma ORM
* **Authentication**: NextAuth.js / Jose JWT

### Database & Devops
* **Database**: PostgreSQL (hosted on Supabase or Neon)
* **Testing**: Jest & React Testing Library
* **CI/CD**: GitHub Actions
* **Deployment**: Vercel

---

## 📂 Project Structure

```text
flyrank-capstone/
├── .vscode/               # VS Code project settings and configurations
├── public/                # Static assets (images, icons, etc.)
├── src/
│   ├── app/               # Next.js App Router pages and API routes
│   ├── components/        # Reusable UI components (buttons, inputs, cards)
│   ├── hooks/             # Custom React hooks (useAuth, useFetch, etc.)
│   ├── lib/               # Utility libraries (Prisma client, configuration)
│   ├── services/          # API/Database communication layer
│   └── types/             # Shared TypeScript interfaces & types
├── .gitignore             # Standard git exclude file
├── GEMINI.md              # Project instructions and architecture notes
├── LICENSE                # MIT License
├── package.json           # Node.js dependencies and scripts
└── README.md              # Project documentation
```

---

## ⚙️ Getting Started

Follow these steps to set up and run the project locally on your machine.

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [PostgreSQL](https://www.postgresql.org/) (running locally or a cloud instance)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/flyrank-capstone.git
cd flyrank-capstone
```

### 2. Install Dependencies

Install all project dependencies using npm:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and define the following variables:

```env
# Database configuration
DATABASE_URL="postgresql://username:password@localhost:5432/flyrank_db?schema=public"

# Authentication secret
NEXTAUTH_SECRET="your_jwt_super_secret_key"
NEXTAUTH_URL="http://localhost:3000"

# Public API URL
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
```

### 4. Run Database Migrations

Generate your database tables and seed initial data:

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### 5. Start the Development Server

Start the local server in development mode:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

---

## 🧪 Testing & Linting

Keep the codebase clean, robust, and verified by running standard test and linting commands:

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Check for code linting errors
npm run lint

# Format code with Prettier
npm run format
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
