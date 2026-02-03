const express = require('express');
const path = require('path');
const {fileURLToPath} = require('url');
const port = 3000;

var app = express();

app.use(express.static('public')); 
app.get("/", (req, res, next) => { 
 const __dirname = path.dirname(__filename);
 const _retfile = path.join(__dirname, '/index.html');

 res.sendFile(_retfile);
});

app.get("/contacts", (req, res, next) => { 
 const __dirname = path.dirname(__filename);
 const _retfile = path.join(__dirname, '/contacts.html');

 res.sendFile(_retfile);
});

app.listen(port, () => {
 console.log(`Web App is running on http://localhost:${port}`);
});