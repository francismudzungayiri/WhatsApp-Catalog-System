import User from "../models/user-model.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// Register a new user
export const registerUser = async (req, res) => {
  const { name, email, password, phone, whatsappNumber } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }
    const new_user = await User.create({
      name,
      email,
      password,
      phone,
      whatsappNumber,
    });
    res.status(201).json({
      token: generateToken(new_user._id),
      user: {
        id: new_user._id,
        name: new_user.name,
        email: new_user.email,
        phone: new_user.phone,
        whatsappNumber: new_user.whatsappNumber,
        role: new_user.role,
      },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Login a user
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const findUser = await User.findOne({ email });
    // If user is not found or password does not match, return an error
    if (!findUser || !(await findUser.matchPassword(password))) {
      res.status(400).json({ message: "Invalid email or password" });
    }
    res.status(200).json({
      token: generateToken(findUser._id),
      user: {
        id: findUser._id,
        name: findUser.name,
        email: findUser.email,
        phone: findUser.phone,
        whatsappNumber: findUser.whatsappNumber,
        role: findUser.role,
      },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
