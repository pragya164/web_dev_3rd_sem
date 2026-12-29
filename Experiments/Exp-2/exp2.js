const fs = require('fs');

const fileName = 'sample.txt';

// CREATE
fs.writeFileSync(fileName, 'Hello! This is Experiment 2.');
console.log('File created successfully.');

// READ
const data = fs.readFileSync(fileName, 'utf8');
console.log('File content:', data);

// UPDATE
fs.appendFileSync(fileName, '\nThis content is added during update operation.');
console.log('File updated successfully.');

// READ AFTER UPDATE
const updatedData = fs.readFileSync(fileName, 'utf8');
console.log('Updated file content:\n' + updatedData);

// DELETE
fs.unlinkSync(fileName);
console.log('File deleted successfully.');
