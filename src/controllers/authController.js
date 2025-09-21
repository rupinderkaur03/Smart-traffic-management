const User = require("../models/User");

// User Register
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ status: "error", message: "User already exists" });
    }

    const user = await User.create({ name, email, password, role });
    const token = user.getSignedJwtToken();

    res.status(201).json({
      status: "success",
      message: "User registered",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// User Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  // Find user with password
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return res.status(401).json({ status: "error", message: "Invalid credentials" });
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    return res.status(401).json({ status: "error", message: "Invalid credentials" });
  }

  const token = user.getSignedJwtToken();

  res.status(200).json({
    status: "success",
    message: "Logged in",
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
};

// Current User Profile
exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ status: "success", user });
};