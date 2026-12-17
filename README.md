# Backend Learning

This repository documents my journey into backend development. I'm learning how to build server-side applications with **Node.js** and **Express**, and how to connect them to a **MongoDB** database using **Mongoose**.

Each folder is a stage in that journey, starting with the basics and moving toward more structured, real-world projects.

## Repository Overview

| Folder | Description |
|---|---|
| `backend_basics/` | Where it all started: connecting to MongoDB, defining schemas and models, and running basic database operations such as `updateOne` and `deleteOne`. |
| `mongodb_basics/` | A complete CRUD REST API (POST, GET, PATCH, DELETE) built **without MVC**, with the logic kept together in one place. |
| `mongowithmvc/` | The same CRUD API rebuilt **with the MVC pattern**, separating models, controllers, and routes for cleaner code. |
| `Mongo_Aggregate/` | Practice with the MongoDB **aggregation pipeline**, using `$match` to filter documents and `$group` to summarize them. |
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

## MongoDB Operators Covered

| Category | Operators |
|---|---|
| Comparison | `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin` |
| Logical | `$and`, `$or`, `$nor`, `$not` |
| Evaluation | `$regex`, `$expr`, `$mod` |
| Update | `$set`, `$unset`, `$inc`, `$push`, `$addToSet`, `$pull` |
| Delete | `deleteOne()`, `deleteMany()` |

**Example: updating a user's email with Mongoose**

```javascript
const result = await userModel.updateOne(
  { name: "Prabesh Panthi" },
  { $set: { email: "prabeshpanthi24@gmail.com" } }
);

console.log(result.matchedCount);   // documents found
console.log(result.modifiedCount);  // documents actually changed
```

## Aggregation Pipeline

The `Mongo_Aggregate/` folder explores how MongoDB processes data in stages. Documents flow through a pipeline, and each stage transforms them before passing them to the next.

| Stage | Purpose | SQL equivalent |
|---|---|---|
| `$match` | Filters documents, keeping only those that meet a condition | `WHERE` |
| `$group` | Groups documents by a field and calculates values such as totals, averages, and counts | `GROUP BY` |

**Example: average marks per city, only for students who passed**

```javascript
const result = await userModel.aggregate([
  { $match: { marks: { $gte: 40 } } },
  {
    $group: {
      _id: "$city",
      totalStudents: { $sum: 1 },
      averageMarks: { $avg: "$marks" },
      highestMarks: { $max: "$marks" }
    }
  }
]);

console.log(result);
```

**How it works**

1. `$match` runs first and keeps only documents with `marks` of 40 or more.
2. `$group` collects the remaining documents by `city` (`_id: "$city"`).
3. Accumulators such as `$sum`, `$avg`, and `$max` calculate a value for each group.

**Common accumulators used with `$group`**

| Accumulator | Result |
|---|---|
| `$sum` | Total (use `1` to count documents) |
| `$avg` | Average |
| `$min` / `$max` | Smallest / largest value |
| `$push` | Array of all values in the group |

> **Tip:** Put `$match` as early as possible in the pipeline. It reduces the number of documents that later stages must process, which makes the query faster.

## Key Takeaways

- Connecting to MongoDB and handling connection events with Mongoose
- Designing schemas and models
- Building a RESTful CRUD API with Express
- Organizing code with the MVC pattern
- Writing asynchronous code with `async/await` and handling errors gracefully
- Querying with comparison, logical, and evaluation operators
- Updating and deleting documents safely, and reading `matchedCount`, `modifiedCount`, and `deletedCount`
- Filtering and summarizing data with the aggregation pipeline (`$match`, `$group`)

## Learning Roadmap

- [x] Connecting to MongoDB with Mongoose
- [x] CRUD operations
- [x] REST API with Express
- [x] MVC architecture
- [x] Query and update operators
- [x] Aggregation: `$match`, `$group`
- [ ] Aggregation: `$sort`, `$project`, `$limit`, `$lookup`, `$unwind`
- [ ] Schema validation and indexes
- [ ] Authentication (JWT)

## Security Note

Never commit your `.env` file. Keep it listed in `.gitignore` so your database credentials stay private.

## Author

**Prapti Panthi**
[GitHub](https://github.com/PraptiPanthi)
