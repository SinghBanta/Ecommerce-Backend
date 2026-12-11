
const User = require('../../models/userSchema');
const { hashPassword } = require('../../services/bcrypt');
// const { sendWelcomeEmail } = require('../../utils/sendEmail');

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: 'Username, email, and password are required'
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: 'Email already registered'
      });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();

    // Send welcome email
      // sendWelcomeEmail(email, username).catch(err => {
      //   console.error('Welcome email error:', err);
      // });

    return res.status(201).json({
      message: 'User registered successfully'
    });

  } catch (error) {
    console.error('Registration error:', error);

    return res.status(500).json({
      message: 'Internal server error'
    });
  }
};

module.exports = register;
