# Backend Learning

This repository documents my journey into backend development. I'm learning how to build server-side applications with **Node.js** and **Express**, and how to connect them to a **MongoDB** database using **Mongoose**.

Each folder is a stage in that journey, starting with the basics and moving toward more structured, real-world projects.

## Repository Overview

| Folder | Description |
|---|---|
| `backend_basics/` | Where it all started: connecting to MongoDB, defining schemas and models, and running basic database operations. |
| `mongodb_basics/` | A complete CRUD REST API (POST, GET, PATCH, DELETE) built **without MVC**, with the logic kept together in one place. |
| `mongowithmvc/` | The same CRUD API rebuilt **with the MVC pattern**, separating models, controllers, and routes for cleaner code. |
| `Student_Attendance_System/` | A small project that brings these concepts together in a practical application. |

Comparing `mongodb_basics` with `mongowithmvc` shows how the same functionality becomes easier to read and maintain once it's properly structured.

## Tech Stack

- **Node.js** – JavaScript runtime
- **Express** – web framework for building APIs
- **MongoDB** – NoSQL database
- **Mongoose** – schema-based modeling for MongoDB

## Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/PraptiPanthi/backendLearning.git
cd backendLearning/<folder-name>
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the folder you're running:

```
DATABASE_URL=your_mongodb_connection_string
```

**4. Start the project**

```bash
node main.js
```

> Each folder is an independent project, so dependencies need to be installed inside the folder you want to run.

## API Endpoints

The CRUD projects follow standard REST conventions:

| Method | Action |
|---|---|
| `POST` | Create a new record |
| `GET` | Retrieve records |
| `PATCH` | Update an existing record |
| `DELETE` | Remove a record |

## Key Takeaways

- Connecting to MongoDB and handling connection events with Mongoose
- Designing schemas and models
- Building a RESTful CRUD API with Express
- Organizing code with the MVC pattern
- Writing asynchronous code with `async/await` and handling errors gracefully


## Author

**Prapti Panthi**
[GitHub](https://github.com/PraptiPanthi)
