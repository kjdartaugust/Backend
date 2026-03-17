const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// 3. Middleware Section
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

// Custom Logger Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// 4. Static Files
app.use(express.static('public'));

// 2. Routes (GET)
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'public', 'about.html')));

// 5. Form Handling (POST)
app.post('/form', (req, res) => {
    console.log('Form Data Received:', req.body);
    res.send(`<h1>Submission Successful</h1><p>Received: ${JSON.stringify(req.body)}</p><a href="/">Back Home</a>`);
});

// Other HTTP Methods (Test with Postman/Thunder Client)
app.put('/update', (req, res) => res.send('PUT request successful: Data updated.'));
app.delete('/delete', (req, res) => res.send('DELETE request successful: Item removed.'));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
