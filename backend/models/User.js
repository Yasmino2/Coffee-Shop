const mongoose = require('mongoose');
const { validate } = require('./Contact');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        trim: true,
        unique : true,
        validate: {
            validator: function(v) {
                return /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,6}$/.test(v);
            },
            message: 'Please enter a valid email address.'
        },
        required: true
    },
    password: {
    type: String,
    required: true,
    minlength: 6,
    validate: {
      validator: function(v) {
        return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9_-]{6,}$/.test(v);
      },
      message: 'Password must be at least 6 characters.'
    }
  }
});

module.exports = mongoose.model('User', userSchema);