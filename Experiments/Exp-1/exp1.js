const EventEmitter = require('events');

// PART 1: Custom EventEmitter

console.log("PART 1: Custom EventEmitter");

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}! Welcome to Node.js.`);
});

myEmitter.on('exit', () => {
    console.log("Exit event triggered. Goodbye!");
});

myEmitter.emit('greet', 'Pragya');
myEmitter.emit('exit');


// PART 2: DOM-like Event Handling

console.log("\nPART 2: DOM-like Event Handling");

const button = new EventEmitter();

button.on('click', () => {
    console.log("Button clicked!");
    console.log("Welcome to the application.");
});

button.on('submit', (username) => {
    console.log(`Form submitted by ${username}`);
});

button.emit('click');
button.emit('submit', 'Pragya');


// PART 3: Event Loop Visualization

console.log("\nPART 3: Event Loop Visualization");

console.log("1. Synchronous code started");

setTimeout(() => {
    console.log("4. setTimeout callback executed");
}, 0);

setImmediate(() => {
    console.log("5. setImmediate callback executed");
});

process.nextTick(() => {
    console.log("2. process.nextTick callback executed");
});

console.log("3. Synchronous code completed");