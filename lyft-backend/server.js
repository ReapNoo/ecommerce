const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors()); // Allow requests from our React app
app.use(express.json()); // Allow us to parse JSON bodies in POST requests

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Replace with your MySQL username
    password: '0000', // Replace with your MySQL password
    database: 'lyft_gym'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to the lyft_gym MySQL database.');
});

// Fetch all products for the Supplements and Clothing pages
app.get('/api/products', (req, res) => {
    const query = 'SELECT * FROM products';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching products:', err);
            return res.status(500).json({ error: 'Failed to fetch products from database' });
        }
        res.json(results);
    });
});

// Middleware to check if the name already exists
const checkNameExists = (req, res, next) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });

    const query = 'SELECT name FROM members WHERE name = ?';
    db.query(query, [name], (err, results) => {
        if (err) return res.status(500).json({ error: 'Database validation error' });
        
        if (results.length > 0) {
            // 409 Conflict status code is standard for duplicate entries
            return res.status(409).json({ error: 'NAME ALREADY EXISTS. PLEASE CHOOSE A DIFFERENT NAME.' });
        }
        
        // If the array is empty, the name is unique. Proceed to the next function.
        next(); 
    });
};

// 1. SIGN UP: Now uses the checkNameExists middleware before executing
app.post('/api/members/signup', checkNameExists, (req, res) => {
    const { name } = req.body;
    const generatedNumericId = `${Math.floor(1000 + Math.random() * 9000)}`;

    const query = 'INSERT INTO members (member_id, name, is_active) VALUES (?, ?, true)';
    db.query(query, [generatedNumericId, name], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database enrollment failed' });
        }
        res.json({ message: 'WELCOME TO THE COMMUNITY!', member_id: generatedNumericId });
    });
});

// 2. CHECK STATUS: Check if an ID is active
app.get('/api/members/status/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT name, is_active FROM members WHERE member_id = ?';
    
    db.query(query, [id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (results.length === 0) return res.status(404).json({ error: 'ID not found' });
        
        res.json(results[0]);
    });
});

// 3. FORGOT ID: Look up an ID by name
app.get('/api/members/lookup', (req, res) => {
    const { name } = req.query;
    if (!name) return res.status(400).json({ error: 'Name query parameter is required' });

    const query = 'SELECT member_id FROM members WHERE name = ?';
    db.query(query, [name], (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (results.length === 0) return res.status(404).json({ error: 'No member found with that name' });
        
        res.json({ member_id: results[0].member_id });
    });
});

// 4. CHECKOUT: Verify member ID and log a new order purchase record
app.post('/api/orders/checkout', (req, res) => {
    const { member_id, product_id } = req.body;

    if (!member_id || !product_id) {
        return res.status(400).json({ error: 'Missing Member ID or Product Selection' });
    }

    // First check: Does this member ID actually exist and are they active?
    const checkMemberQuery = 'SELECT is_active FROM members WHERE member_id = ?';
    db.query(checkMemberQuery, [member_id], (err, memberResults) => {
        if (err) return res.status(500).json({ error: 'Database verification failed' });
        if (memberResults.length === 0) {
            return res.status(404).json({ error: 'Access Denied: Invalid Member ID' });
        }
        
        // Second step: Create the order transaction record row
        const insertOrderQuery = 'INSERT INTO orders (member_id, product_id) VALUES (?, ?)';
        db.query(insertOrderQuery, [member_id, product_id], (orderErr, orderResult) => {
            if (orderErr) return res.status(500).json({ error: 'Transaction failed to log' });
            res.json({ message: 'Purchase successful! Order logged in database.' });
        });
    });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});