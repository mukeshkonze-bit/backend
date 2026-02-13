const User = require("../models/User");

// GET ALL USERS
exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// GET SINGLE USER
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    res.json(user);

  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
};

// ADD USER
// ADD USER (Email Duplicate Check)
exports.addUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ✅ Step 1: Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        msg: "Email already exists ❌"
      });
    }

    // ✅ Step 2: Create new user
    const user = await User.create({
      name,
      email,
      password
    });

    res.json({
      msg: "User Added Successfully ✅",
      user
    });

  } catch (error) {
    res.status(500).json({
      msg: "Server Error ❌",
      error: error.message
    });
  }
};


// UPDATE USER
exports.updateUser = async (req, res) => {
  const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(updated);
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: "User Deleted ✅" });
};
