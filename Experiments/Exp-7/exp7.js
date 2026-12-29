// Experiment 7: Create Database and Collection using MongoDB Atlas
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

        console.log("Connected to MongoDB Atlas successfully!");

        const database = client.db("studentDB");

        const collection = database.collection("students");

        console.log("Database Name: studentDB");
        console.log("Collection Name: students");

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await client.close();
    }
}

main();