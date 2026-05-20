const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());


// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Routes
const authRoutes = require('./routes/auth');
const contactRoutes = require('./routes/cont');

app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

// testing
app.get('/', (req, res) => {
    res.send('My Coffee Shop is Ready!!!');
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is on port ${PORT}`);
});