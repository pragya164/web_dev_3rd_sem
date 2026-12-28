
const http = require('http');

const PORT = 3000;

// Create HTTP Server
const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`).pathname;
    const method = req.method;

    // Route 1: GET /
    // Return plain text greeting
    if (method === 'GET' && url === '/') {

        res.writeHead(200, {
            'Content-Type': 'text/plain',
            'Cache-Control': 'no-cache'
        });

        res.end('Hello! Welcome to our Node.js HTTP Server.');

    }

    // Route 2: GET /about
    // Return HTML page with custom headers
    else if (method === 'GET' && url === '/about') {

        res.writeHead(200, {
            'Content-Type': 'text/html',
            'Cache-Control': 'public, max-age=3600'
        });

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>About Us</title>
            </head>
            <body>
                <h1>About Us</h1>
                <p>This is a simple Node.js HTTP Server.</p>
                <p>We are using the built-in HTTP module.</p>
            </body>
            </html>
        `);

    }

    // Route 3: GET /info
    // Return server and request metadata in JSON
    else if (method === 'GET' && url === '/info') {

        res.writeHead(200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store'
        });

        const info = {
            server: 'Node.js HTTP Server',
            port: PORT,
            method: req.method,
            url: req.url,
            httpVersion: req.httpVersion,
            clientIP: req.socket.remoteAddress,
            userAgent: req.headers['user-agent'],
            timestamp: new Date().toISOString()
        };

        res.end(JSON.stringify(info, null, 2));

    }

    // Route 4: Any other route or method
    // Return 404 Not Found
    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain',
            'Cache-Control': 'no-store'
        });

        res.end('404 Not Found - The requested route does not exist.');

    }

});

// Start the server
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Port: ${PORT}`);
});
