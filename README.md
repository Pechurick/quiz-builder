# 📝 Quiz Builder Application

A full-stack web application for creating and managing interactive quizzes. Built with **NestJS**, **React**, and **PostgreSQL**.

The application allows users to create quizzes with various question types (Boolean, Text, Checkbox), view a dashboard of available quizzes, and inspect quiz details in a read-only mode.

![Project Status](https://img.shields.io/badge/status-ready-green)

## 🛠 Tech Stack

- **Backend:** Node.js, NestJS, Prisma ORM, PostgreSQL
- **Frontend:** React (Vite), TypeScript, Tailwind CSS, React Hook Form
- **Tools:** Docker, Concurrently, ESLint, Prettier

---

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

- **Node.js** (v18 or higher)
- **Docker Desktop** (must be running for the database)

### 1. Installation

Open your terminal in the project root directory and install dependencies.
This command will automatically install dependencies for the root, backend, and frontend.

    npm install

### 2. Environment Configuration

You need to set up environment variables for both Backend and Frontend.

**Backend:**
Navigate to `/backend` and ensure you have a `.env` file (or create one) with your database connection string:

    DATABASE_URL="postgresql://postgres:password@localhost:5432/quiz_db?schema=public"

**Frontend:**
Navigate to `/frontend` and create a `.env` file to point to the API:

    VITE_API_URL=http://localhost:3000

### 3. Database Setup

Start the PostgreSQL container and apply database migrations.

    # 1. Start Docker container (run in root directory)
    docker-compose up -d

    # 2. Apply migrations (run in /backend directory)
    cd backend
    npx prisma migrate dev --name init
    cd ..

### 4. Run the Application

Start both Backend and Frontend with a single command from the root directory:

    npm start

- **Frontend:** Open http://localhost:5173 in your browser.
- **Backend API:** Running on http://localhost:3000.

---

## 🧪 Testing & Quality

To ensure code quality, you can run the linter for both projects.

    # Check Backend code
    cd backend
    npm run lint

    # Check Frontend code
    cd frontend
    npm run lint

---

## 📖 Features & Usage

1.  **Dashboard:**
    - View all created quizzes.
    - See the question count for each quiz.
    - Delete quizzes using the trash icon.
    - Fully responsive layout (Mobile/Desktop).

2.  **Create Quiz:**
    - Click **"+ Create Quiz"**.
    - Add a Title and Description.
    - Dynamically add/remove questions.
    - Support for **Text**, **Boolean (True/False)**, and **Checkbox** questions.
    - Validation prevents creating empty quizzes.

3.  **Quiz Details:**
    - Click on any quiz card.
    - View the quiz structure in **read-only mode** (as per requirements).

---

## 📡 API Endpoints

The backend exposes the following REST endpoints:

- `POST /quizzes` - Create a new quiz with nested questions.
- `GET /quizzes` - Fetch all quizzes (summary with counts).
- `GET /quizzes/:id` - Fetch full quiz details.
- `DELETE /quizzes/:id` - Delete a quiz.

---

## 📂 Project Structure

    quiz-builder/
    ├── backend/            # NestJS API application
    │   ├── src/quizzes/    # Business logic & DTOs
    │   └── prisma/         # Database schema
    ├── frontend/           # React application
    │   ├── src/pages/      # Dashboard, CreateQuiz, QuizDetails
    │   └── src/components/ # Reusable components (QuestionItem)
    ├── docker-compose.yml  # Database configuration
    └── package.json        # Root scripts for easy startup
