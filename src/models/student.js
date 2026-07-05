import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    age: {
      type: Number,
      required: true,
      min: 18,
      max: 40,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },

    course: {
      type: String,
      enum: ["Mern Stack", "Python", "Graphic Design", "Digital Marketing"],
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    feeStatus: {
      type: String,
      enum: ["Paid", "Pending"],
      default: "Pending",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export const Student = mongoose.model("Student", studentSchema);
