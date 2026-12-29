
# Student Records REST API

A RESTful API built using Node.js, Express.js, MongoDB and Mongoose to manage student records with complete CRUD operations.

## Features

- Create a new student
- Get all students
- Get a student by ID
- Update student details
- Delete a student
- MongoDB database integration
- Input validation using Mongoose
- MongoDB ObjectId validation
- Proper error handling
- Environment variable configuration

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- JavaScript

## Project Structure

```text
Assignment 5/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── studentController.js
│
├── models/
│   └── Student.js
│
├── routes/
│   └── studentRoutes.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/pragya164/web_dev_3rd_sem.git
```

### 2. Navigate to Assignment 5

```bash
cd "web_dev_3rd_sem/Assignments/Assignment 5"
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own MongoDB Atlas connection string.

### 5. Start the Server

```bash
npm start
```

Server will run at:

`http://localhost:5000`

## API Endpoints

Base URL: `http://localhost:5000/api/students`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a student |
| GET | `/` | Get all students |
| GET | `/:id` | Get student by ID |
| PUT | `/:id` | Update student |
| DELETE | `/:id` | Delete student |

## Sample Student JSON

```json
{
  "name": "Pragya Singh",
  "email": "pragya.student01@gmail.com",
  "age": 20,
  "course": "B.Tech CSE"
}
```

## Sample API Requests

### Create Student

```http
POST /api/students
```

### Get All Students

```http
GET /api/students
```

### Get Student By ID

```http
GET /api/students/:id
```

### Update Student

```http
PUT /api/students/:id
```

### Delete Student

```http
DELETE /api/students/:id
```

## Error Handling

The API handles:

- Invalid MongoDB ObjectIds
- Student not found
- Duplicate email addresses
- Missing required fields
- Invalid student data
- Server errors

## Testing

All five CRUD operations were tested successfully using PowerShell HTTP requests.

## Author

**Pragya Singh**

GitHub: https://github.com/pragya164
