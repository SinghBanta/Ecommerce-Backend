const User = require('../../models/userSchema');
const { comparePassword } = require('../../services/bcrypt');
const { generateToken } = require('../../services/jwt');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }

    // Find user by email
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    // Compare password with bcrypt hash
    const isMatch = await comparePassword(
      password,
      existingUser.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    // Generate JWT token
    const token = generateToken(existingUser._id);

    return res.status(200).json({
      message: 'User login successfully',
      token,
      user: {
        id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email
      }
    });

  } catch (error) {
    console.error('Login error:', error.message);

    return res.status(500).json({
      message: 'Internal server error'
    });
  }
};

module.exports = login;