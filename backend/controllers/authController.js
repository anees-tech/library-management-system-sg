import User from "../models/User.js"
import { validateUserData } from "../utils/validation.js"

// Register a new user
export const register = async (req, res) => {
  try {
    const { 
      name, 
      email, 
      password, 
      role, 
      contactNumber,
      // Student fields
      registrationNumber,
      collegeRollNumber,
      universityRollNumber,
      semester,
      department,
      // Teacher fields
      employeeId,
      designation,
      qualification,
      experience,
      specialization
    } = req.body

    // Validate input data
    const validation = validateUserData(req.body)
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors
      })
    }

    // Check if user with email already exists
    const existingUserByEmail = await User.findOne({ email })
    if (existingUserByEmail) {
      return res.status(400).json({
        success: false,
        message: "User with this email already exists",
      })
    }

    // Check for unique identifiers based on role
    if (role === 'student' && registrationNumber) {
      const existingUserByRegNo = await User.findOne({ registrationNumber })
      if (existingUserByRegNo) {
        return res.status(400).json({
          success: false,
          message: "User with this registration number already exists",
        })
      }
    }

    if (role === 'teacher' && employeeId) {
      const existingUserByEmpId = await User.findOne({ employeeId })
      if (existingUserByEmpId) {
        return res.status(400).json({
          success: false,
          message: "User with this employee ID already exists",
        })
      }
    }

    // Create user data object based on role
    const userData = {
      name,
      email,
      password, // Note: In a real app, you would hash this password
      role: role || "student",
      contactNumber,
    }

    // Add role-specific fields
    if (role === 'student') {
      userData.registrationNumber = registrationNumber
      userData.collegeRollNumber = collegeRollNumber
      userData.universityRollNumber = universityRollNumber
      userData.semester = semester
      userData.department = department
    } else if (role === 'teacher') {
      userData.employeeId = employeeId
      userData.designation = designation
      userData.qualification = qualification
      userData.experience = experience
      userData.specialization = specialization
    }

    // Create user
    const user = await User.create(userData)

    // Create user response without password
    const userResponse = { ...user._doc }
    delete userResponse.password

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: userResponse,
    })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message,
    })
  }
}

// Login user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // Check if user exists
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      })
    }

    // Check if password matches
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      })
    }

    // Create user response without password
    const userResponse = { ...user._doc }
    delete userResponse.password

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: userResponse,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    })
  }
}

// Get current user
export const getCurrentUser = async (req, res) => {
  try {
    const { userId } = req.body

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User ID is required",
      })
    }

    const user = await User.findById(userId).select("-password")
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      })
    }

    res.status(200).json({
      success: true,
      data: user,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get current user",
      error: error.message,
    })
  }
}
