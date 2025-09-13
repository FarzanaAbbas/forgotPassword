const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const User = require('../model/user');

// Setup email (Gmail SMTP)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Register User
exports.register = async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ email, password: hashed });
  res.send('User registered');
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.send('If user exists, password reset email sent');

//   crypto.randomBytes(20) → gives 20 random bytes.

// .toString('hex') → converts those bytes into a 40-character hexadecimal string.
// That string becomes the secure reset token in the reset link.

  const token = crypto.randomBytes(20).toString('hex');
  user.resetToken = token;
  user.resetTokenExpiry = Date.now() + 3600000; // 1 hour
  await user.save();

  // Send reset link to the user's email
  const resetLink = `http://localhost:5173/reset-password/${token}`;  // Frontend URL
  const message = `Click to reset password: ${resetLink}`;

  await transporter.sendMail({
    to: user.email,
    from: process.env.EMAIL_USER,
    subject: 'Password Reset',
    text: message
  });

  res.send('If user exists, password reset email sent');
};
// Reset Password
exports.resetPassword = async (req, res) => {
  const { token } = req.params;  // Extract token from URL
  const { password } = req.body; // Get new password from the request body

  // Find user by token
  const user = await User.findOne({
    resetToken: token,
    resetTokenExpiry: { $gt: Date.now() } //Find users where resetTokenExpiry is greater than the current time.
  });

  if (!user) return res.status(400).send('Invalid or expired token');

  // Hash the new password and update the user
  const hashed = await bcrypt.hash(password, 10);
  user.password = hashed;
  user.resetToken = null;
  user.resetTokenExpiry = null;
  await user.save();

  res.send('Password reset successful');
};

// Login User
exports.login = async (req, res) => {
  const { email, password } = req.body;

  // Find the user by email
  const user = await User.findOne({ email });
  if (!user) return res.status(400).send('User does not exist');

  // Compare entered password with hashed password in DB
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).send('Invalid password');

  // You can optionally generate and send a JWT token or set a session here (not covered in this basic version)

  res.send('Login successful');
};
