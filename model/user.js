const mongoose = require('mongoose');
const { Schema, model } = mongoose;
const crypto = require('crypto');

const userSchema = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  salt: {
    type: String,
  },
  password: {
    type: String,
    required: true,
  },
  profileImg: {
    type: String,
    default: '/images/user.png',
  },
  role: {
    type: String,
    enum: ['USER', 'ADMIN'],
    default: 'USER',
  },
}, {
  timestamps: true,
});

// Hash password before saving
userSchema.pre('save', function (next) {
  // Only hash if password is new or modified
  if (!this.isModified('password')) return next();

  // Generate a random salt
  this.salt = crypto.randomBytes(16).toString('hex');

  // Hash the password using the salt
  this.password = crypto
    .createHmac('sha256', this.salt)
    .update(this.password)
    .digest('hex');

  next();
});

// Instance method to validate password
userSchema.methods.validatePassword = function (candidatePassword) {
  const hash = crypto
    .createHmac('sha256', this.salt)
    .update(candidatePassword)
    .digest('hex');
  return this.password === hash;
};

const User = model('user', userSchema);

module.exports = User;
