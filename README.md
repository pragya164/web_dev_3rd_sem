# Web Development – 3rd Semester

This repository contains my Web Development course experiments and assignments completed during the 3rd semester.

## Technologies Used

- HTML, CSS, JavaScript
- Node.js
- Express.js
- MongoDB Atlas
- Git and GitHub

## Repository Structure

```text
web_dev_3rd_sem/
│
├── Assignments/
├── Class/
├── Experiments/
│   ├── Exp-1/
│   ├── Exp-2/
│   ├── Exp-3/
│   ├── Exp-4/
│   ├── Exp-5/
│   ├── Exp-6/
│   ├── Exp-7/
│   ├── Exp-8/
│   └── Exp-9/
│
├── HTTP Server/
├── promise/
├── .env.example
├── .gitignore
└── README.md
```

## MongoDB and Express Project

Experiments 7, 8 and 9 cover MongoDB and Express.js.

### Experiment 7 – MongoDB Atlas Connection
- Connect Node.js with MongoDB Atlas.
- Access the `studentDB` database.
- Access the `students` collection.

### Experiment 8 – MongoDB CRUD Operations
- Insert student records.
- Retrieve students older than 20.
- Update student records.
- Delete student records.

### Experiment 9 – REST API using Express and MongoDB
Implemented the following API operations:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Setup Instructions

1. Install Node.js and npm.
2. Clone this repository.
3. Install the required dependencies.
4. Create a `.env` file in the root folder.
5. Add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

6. Run the required experiment using Node.js.

Example:

```bash
node Experiments/Exp-7/exp7.js
```

## Environment Variables

Sensitive information such as MongoDB credentials is stored in `.env`.

The `.env` file is excluded from Git using `.gitignore`. Use `.env.example` as a reference.

## Author

Pragya Singh

B.Tech – Computer Science and Engineering