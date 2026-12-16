const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 100,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    maxlength: 254,
  },
  passwordHash: {
    type: String,
    required: true,
    minlength: 1,
  },
});

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
