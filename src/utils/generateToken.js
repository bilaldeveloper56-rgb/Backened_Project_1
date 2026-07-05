import jwt from "jsonwebtoken";

export const generateToken = (id) => {
  return jwt.sign({ userId: id }, process.env.token_key);
};
