const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// REGISTER
exports.register = async (req, res) => {
  const { name, email, password } = req.body;  
  const userExist = await User.findOne({ email });
  if (userExist) return res.status(400).json({ msg: "User Already Exists" });
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    name,
    email,
    password: hashedPassword
  });  
  res.json({ msg: "User Registered Successfully ✅" });
};


// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;  
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "User Not Found" });
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Invalid Password" });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token, user });
};
