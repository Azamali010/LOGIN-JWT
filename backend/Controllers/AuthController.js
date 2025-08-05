const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const UserModel = require("../Models/users");

const signup = async (req, res) => {
    console.log("Received signup request:", req.body);
  try {
    console.log("Signup request received:", req.body);

    const { username, password, email } = req.body || {};

    // const username = req.body?.username || {};
    // const password = req.body?.password || {};
    // const email = req.body?.email || {};
    
    const user = await UserModel.findOne({ email });
    if (user) {
      console.log(user, "User already exists");
      return res
        .status(409)
        .json({ message: "User already exists you can login", success: false });
    }
    const payload = {};
    const userModel = new UserModel({payload, username, email, password });
    userModel.password = await bcrypt.hash(password, 10);
    await userModel.save();
    res
      .status(201)
      .json({ message: "User created successfully", success: true });
  } catch (error) {
    console.error("Error during signup:", error);
    res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
};

const login = async (req, res) => {
  console.log("Received login request:", req.body);
  try {
    const { email, password } = req.body || {};
    const user = await UserModel.findOne({ email });
    if (!user) {
      console.log("Failed login attempt: User not found");
      return res
        .status(403)
        .json({ message: "Email or password is incorrect", success: false });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("Invalid password");
      return res
        .status(401)
        .json({ message: "Invalid password", success: false });
    }
    const payload = {email:user.email, _id:user._id }
    const jwtToken = jwt.sign({payload, email: user.email, _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.status(200).json({ message: "Login successful", success: true, token: jwtToken, email, username: user.username });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

module.exports = {
  signup,
  login,
};
