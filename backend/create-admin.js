// Test script to create a default admin user
// Run this once: node create-admin.js

import mongoose from "mongoose"
import User from "./models/User.js"

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect("mongodb://localhost:27017/library-management")
    console.log("Connected to MongoDB")

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: "admin@library.com" })
    if (existingAdmin) {
      console.log("Admin user already exists!")
      process.exit(0)
    }

    // Create admin user
    const admin = await User.create({
      name: "Library Administrator",
      email: "admin@library.com",
      password: "admin123", // In production, this should be hashed
      role: "admin",
      contactNumber: "0300-1234567",
    })

    console.log("Admin user created successfully!")
    console.log("Email: admin@library.com")
    console.log("Password: admin123")
    console.log("Role: admin")

    process.exit(0)
  } catch (error) {
    console.error("Error creating admin user:", error)
    process.exit(1)
  }
}

createAdmin()
