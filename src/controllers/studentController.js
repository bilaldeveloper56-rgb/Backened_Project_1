import mongoose from "mongoose";
import { Student } from "../models/student.js";
import { User } from "../models/user.js";

export const createStudentController = async (req, res) => {
  try {
    const UserId = req.userId;
    const { name, email, phone, age, gender, course, address, feeStatus } =
      req.body;
    const isExistStudent = await Student.findOne({ email });
    if (isExistStudent) {
      return res.status(201).json({
        message: "Student Already Exist",
        success: false,
      });
    }
    const createStudent = new Student({
      name,
      email,
      age,
      gender,
      phone,
      course,
      address,
      feeStatus,
      createdBy: UserId,
    });
    await createStudent.save();
    res.status(400).json({
      message: "Student Created Successfully",
      data: createStudent,
      success: true,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message, success: false });
  }
};

export const allstudentbybothadmin = async (req, res) => {
  try {
    const check = await Student.find();
    res.status(400).json({
      message: "All student Created by Both Admin",
      data: check,
      success: true,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message, success: false });
  }
};

export const allstudentbysingleadmin = async (req, res) => {
  try {
    const adminId = req.userId;

    const adminstudent = await Student.find({
      createdBy: adminId,
    });

    res.status(400).json({
      message: "All student Created by One Admin",
      data: adminstudent,
      success: true,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message, success: false });
  }
};

export const getsinglestudent = async (req, res) => {
  try {
    const { studentid } = req.params;
    const checkid = await Student.findById(studentid);
    if (!checkid) {
      return res
        .status(400)
        .json({ message: "Please Enter ID", success: false });
    }
    res.status(402).json({
      message: "Student Avaible",
      data: checkid,
      success: true,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message, success: false });
  }
};

export const deletestudent = async (req, res) => {
  try {
    const UserId = req.userId;
    const { deleteid } = req.params;
    const isExistUser = await User.findById(UserId);
    if (!isExistUser) {
      message: "You can not delete this student";
      success: false;
    }

    const deletestudent = await Student.findById(deleteid);
    if (!deletestudent) {
      message: "Student not Found";
      success: false;
    }
    deletestudent.isDeleted = true;
    await deletestudent.save();
    res.status(400).json({
      message: "User deleted Successfully",
      data: deletestudent,
      success: true,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message, success: false });
  }
};

export const updatestudent = async (req, res) => {
  try {
    const UserId = req.userId;

    const { updateid } = req.params;

    const { name, email, phone, age, gender, course, address, feeStatus } =
      req.body;
    const student = await Student.findById(updateid);

    // Check student exists
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
        success: false,
      });
    }

    // Check ownership
    if (student.createdBy.toString() !== UserId) {
      return res.status(401).json({
        message: "Unauthorized access",
        success: false,
      });
    }

    // Update student
    student.name = name || student.name;
    student.email = email || student.email;
    student.phone = phone || student.phone;
    student.age = age || student.age;
    student.gender = gender || student.gender;
    student.course = course || student.course;
    student.address = address || student.address;
    student.feeStatus = feeStatus || student.feeStatus;

    await student.save();

    res.status(200).json({
      message: "Student updated successfully",
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

export const searchStudents = async (req, res) => {
  try {
    const UserId = req.userId;

    const { keyword } = req.query;

    const students = await Student.find({
      createdBy: UserId,

      $or: [
        {
          name: {
            $regex: keyword,
            $options: "i",
          },
        },

        {
          feeStatus: {
            $regex: keyword,
            $options: "i",
          },
        },

        {
          course: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    });

    res.status(200).json({
      message: "Students fetched successfully",
      success: true,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
