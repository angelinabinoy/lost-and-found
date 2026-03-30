require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const User = require('./models/User');
const Item = require('./models/Item');
const Claim = require('./models/Claim');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lost-and-found')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// --- API Routes ---

// User Registration
app.post('/api/users/register', async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: "User already exists" });
        
        const user = new User({ name, email, password, phone, role: 'user' });
        await user.save();
        res.status(201).json({ message: "User registered successfully", userId: user._id, name: user.name });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// User Login
app.post('/api/users/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) return res.status(401).json({ message: "Invalid credentials" });
        
        res.status(200).json({ message: "Login successful", userId: user._id, role: user.role, name: user.name });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create Item (Lost or Found)
app.post('/api/items', async (req, res) => {
    try {
        const item = new Item(req.body);
        await item.save();
        res.status(201).json({ message: "Item reported successfully", item });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Items
app.get('/api/items', async (req, res) => {
    try {
        const filters = {};
        if (req.query.type && req.query.type !== 'all') filters.type = req.query.type;
        if (req.query.category && req.query.category !== 'all') filters.category = req.query.category;
        if (req.query.search) {
            filters.$or = [
                { name: { $regex: req.query.search, $options: 'i' } },
                { description: { $regex: req.query.search, $options: 'i' } }
            ];
        }
        
        const items = await Item.find(filters).populate('reportedBy', 'name');
        res.status(200).json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Item by ID
app.get('/api/items/:id', async (req, res) => {
    try {
        const item = await Item.findById(req.params.id).populate('reportedBy', 'name');
        if (!item) return res.status(404).json({ message: "Item not found" });
        res.status(200).json(item);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create Claim
app.post('/api/claims', async (req, res) => {
    try {
        const claim = new Claim(req.body);
        await claim.save();
        res.status(201).json({ message: "Request sent successfully!", claim });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Serve frontend in Production
const path = require('path');
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../frontend/dist')));
    
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, '../frontend', 'dist', 'index.html'));
    });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
