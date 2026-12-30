// Q2. Express.js Server using fs Module

// Create a simple Express.js server that serves different HTML pages using the fs module. Create the following routes:
// - / – Display Welcome page.
// - /services – Display Services page.
// - /gallery – Display Gallery page.
// Create a separate HTML file for each route.


const express = require('express');
const fs = require('fs');
const app = express();
// Home route
app.get('/', (req, res) => {
    fs.readFile('./pages/home.html', 'utf8', (err, data) => {
        res.send(data);
    });
});
// Services route
app.get('/services', (req, res) => {
    fs.readFile('./pages/services.html', 'utf8', (err, data) => {
        res.send(data);
    });
});
// Gallery route
app.get('/gallery', (req, res) => {
    fs.readFile('./pages/gallery.html', 'utf8', (err, data) => {
        res.send(data);
    });
});
// Start server
app.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});
