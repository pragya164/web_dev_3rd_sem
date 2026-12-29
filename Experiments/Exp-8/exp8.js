
 // Experiment 8: MongoDB CRUD Operations
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const dns = require('dns');
dns.setServers(['8.8.8.8']);

const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

async function main() {
    try {
        await client.connect();
        console.log("Connected to MongoDB Atlas!");

        const database = client.db("studentDB");
        const collection = database.collection("students");

        // 1. Insert 5 student records
        if (await collection.countDocuments() === 0) {
            const students = [
                { name: "Aarav", age: 19, course: "CSE" },
                { name: "Priya", age: 21, course: "IT" },
                { name: "Rahul", age: 22, course: "CSE" },
                { name: "Neha", age: 20, course: "AIML" },
                { name: "Karan", age: 23, course: "DS" }
            ];

            const insertResult = await collection.insertMany(students);
            console.log("Inserted students:", insertResult.insertedCount);
        } else {
            console.log("Student records already exist. Skipping insertion.");
        }

        // 2. Find all students older than 20
        const olderStudents = await collection.find({
            age: { $gt: 20 }
        }).toArray();

        console.log("Students older than 20:");
        console.log(olderStudents);

        // 3. Update student's age using $set
        const updateResult = await collection.updateOne(
            { name: "Priya" },
            { $set: { age: 24 } }
        );

        console.log("Updated students:", updateResult.modifiedCount);

        // 4. Delete one student
        const deleteResult = await collection.deleteOne({
            name: "Neha"
        });

        console.log("Deleted students:", deleteResult.deletedCount);

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await client.close();
    }
}

main();
