const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const User = require('../models/User');

router.post('/', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'All fields are required.' });
        }

        // Checking el email mawgod wla la
        const registeredUser = await User.findOne({ email });
        if (!registeredUser) {
            return res.status(400).json({ message: 'This email is not registered. Please sign up first.' });
        }

        const newContact = new Contact({ name, email, message });
        await newContact.save();

        res.status(201).json({ message: 'Message sent successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error.' });
    }
});

module.exports = router;