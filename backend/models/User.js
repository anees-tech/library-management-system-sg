import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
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
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "student",
    },
    
    // Common fields
    contactNumber: {
      type: String,
      required: true,
      trim: true,
    },
    
    // Student-specific fields
    registrationNumber: {
      type: String,
      sparse: true, // allows multiple null values
      trim: true,
    },
    collegeRollNumber: {
      type: String,
      trim: true,
    },
    universityRollNumber: {
      type: String,
      trim: true,
    },
    semester: {
      type: Number,
      min: 1,
      max: 8,
    },
    department: {
      type: String,
      trim: true,
    },
    
    // Teacher-specific fields
    employeeId: {
      type: String,
      sparse: true, // allows multiple null values
      trim: true,
    },
    designation: {
      type: String,
      trim: true,
    },
    qualification: {
      type: String,
      trim: true,
    },
    experience: {
      type: Number,
      min: 0,
    },
    specialization: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
)

export default mongoose.model("User", userSchema)
