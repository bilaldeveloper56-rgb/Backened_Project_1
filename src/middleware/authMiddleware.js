import jwt from "jsonwebtoken";
import { User } from "../models/user.js";

export const authMiddleware = async (req, res, next) => {
  const authheader = req.headers.authorization?.split(" ")[1];
  if (!authheader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  try {
    const decode = jwt.verify(authheader, process.env.token_key);
    const isexistuser = await User.findById(decode.userId);
    if (!isexistuser) {
      return res.status(401).json({ message: "User not found" });
    }
    req.userId = decode.userId;
    next();
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};
