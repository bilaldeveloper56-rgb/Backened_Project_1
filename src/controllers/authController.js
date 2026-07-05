import { User } from "../models/user.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/generateToken.js";
export const Signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const isEmailExist = await User.findOne({ email });
    if (isEmailExist) {
      return res.status(400).json({
        message: "User Already Exist",
        success: false,
      });
    }
    const hashpassword = await bcrypt.hash(password, 10);
    const createUser = new User({ name, email, password: hashpassword });
    await createUser.save();
    res.status(201).json({
      message: "User created successfully",
      success: true,
      data: createUser,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existUser = await User.findOne({ email });
    if (!existUser) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const ismatchpassword = await bcrypt.compare(password, existUser.password);
    if (!ismatchpassword) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const token = generateToken(existUser._id);
    res
      .status(200)
      .json({
        message: "Login successful",
        token,
        success: true,
        data: existUser,
       });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
