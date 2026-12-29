
// Experiment 9: REST API using Express and MongoDB
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const dns = require('dns');
dns.setServers(['8.8.8.8']);

const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const PORT = 5000;

app.use(express.json());

// MongoDB Atlas connection
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let collection;

// POST: Add a new student
app.post('/students', async (req, res) => {
    try {
        const result = await collection.insertOne(req.body);

        res.status(201).json({
            message: "Student added successfully",
            studentId: result.insertedId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET: Retrieve all students
app.get('/students', async (req, res) => {
    try {
        const students = await collection.find().toArray();

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT: Update student by ID
app.put('/students/:id', async (req, res) => {
    try {
        const id = req.params.id;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const result = await collection.updateOne(
            { _id: new ObjectId(id) },
            { $set: req.body }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({
            message: "Student updated successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE: Delete student by ID
app.delete('/students/:id', async (req, res) => {
    try {
        const id = req.params.id;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const result = await collection.deleteOne({
            _id: new ObjectId(id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Connect to MongoDB and start server
async function startServer() {
    try {
        await client.connect();

        const database = client.db("studentDB");
        collection = database.collection("students");

        console.log("Connected to MongoDB Atlas!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Database connection error:", error);
    }
}

startServer();
