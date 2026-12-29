const mongoose = require('mongoose');
const Student = require('../models/Student');

// Validate MongoDB ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);