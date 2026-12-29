
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Database Connection
connectDB();

// Welcome Route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Student Records REST API is running'
    });
});

// Student Routes
app.use('/api/students', studentRoutes);

// Handle Invalid Routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    res.status(500).json({
        success: false,
        message: 'Internal Server Error'
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
