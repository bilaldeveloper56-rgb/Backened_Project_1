import mongoose from "mongoose";
export const connection = async (req, res) => {
  try {
    await mongoose.connect(process.env.Secret_Key);
    console.log("Database Connect Successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
