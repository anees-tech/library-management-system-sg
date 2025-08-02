"use client"
import React from "react"

import { useState } from "react"
import { Link } from "react-router-dom"
import "../styles/Auth.css"

const Signup = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    contactNumber: "",
    // Student fields
    registrationNumber: "",
    collegeRollNumber: "",
    universityRollNumber: "",
    semester: "",
    department: "",
    // Teacher fields
    employeeId: "",
    designation: "",
    qualification: "",
    experience: "",
    specialization: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})

  const validateForm = () => {
    const errors = {}

    // Simple validations
    if (!formData.name.trim()) {
      errors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid"
    }

    if (!formData.password) {
      errors.password = "Password is required"
    } else if (formData.password.length < 4) {
      errors.password = "Password must be at least 4 characters"
    }

    // Role-specific validations - just check required fields
    if (formData.role === 'student') {
      if (!formData.registrationNumber.trim()) {
        errors.registrationNumber = "Registration number is required"
      }
    }

    if (formData.role === 'teacher') {
      if (!formData.employeeId.trim()) {
        errors.employeeId = "Employee ID is required"
      }
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleRoleChange = (e) => {
    const newRole = e.target.value
    setFormData({
      ...formData,
      role: newRole,
      // Clear role-specific fields when role changes
      registrationNumber: "",
      collegeRollNumber: "",
      universityRollNumber: "",
      semester: "",
      department: "",
      employeeId: "",
      designation: "",
      qualification: "",
      experience: "",
      specialization: "",
    })
  }

  const renderStudentFields = () => (
    <>
      <div className="form-group">
        <label htmlFor="registrationNumber">Registration Number *</label>
        <input
          type="text"
          id="registrationNumber"
          name="registrationNumber"
          value={formData.registrationNumber}
          onChange={handleChange}
          required
          placeholder="e.g., 2021-GCUF-056622"
          className={fieldErrors.registrationNumber ? 'error' : ''}
        />
        {fieldErrors.registrationNumber && (
          <span className="field-error">{fieldErrors.registrationNumber}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="collegeRollNumber">College Roll No</label>
          <input
            type="text"
            id="collegeRollNumber"
            name="collegeRollNumber"
            value={formData.collegeRollNumber}
            onChange={handleChange}
            placeholder="e.g., 63"
          />
        </div>

        <div className="form-group">
          <label htmlFor="universityRollNumber">University Roll No</label>
          <input
            type="text"
            id="universityRollNumber"
            name="universityRollNumber"
            value={formData.universityRollNumber}
            onChange={handleChange}
            placeholder="e.g., 662463"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="semester">Semester</label>
          <select
            id="semester"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
          >
            <option value="">Select Semester</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
              <option key={sem} value={sem}>{sem}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Electronics">Electronics</option>
            <option value="Electrical Engineering">Electrical Engineering</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Civil Engineering">Civil Engineering</option>
            <option value="Business Administration">Business Administration</option>
            <option value="English Literature">English Literature</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
          </select>
        </div>
      </div>
    </>
  )

  const renderTeacherFields = () => (
    <>
      <div className="form-group">
        <label htmlFor="employeeId">Employee ID *</label>
        <input
          type="text"
          id="employeeId"
          name="employeeId"
          value={formData.employeeId}
          onChange={handleChange}
          required
          placeholder="e.g., EMP-2024-001"
          className={fieldErrors.employeeId ? 'error' : ''}
        />
        {fieldErrors.employeeId && (
          <span className="field-error">{fieldErrors.employeeId}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="designation">Designation</label>
          <select
            id="designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
          >
            <option value="">Select Designation</option>
            <option value="Assistant Professor">Assistant Professor</option>
            <option value="Associate Professor">Associate Professor</option>
            <option value="Professor">Professor</option>
            <option value="Lecturer">Lecturer</option>
            <option value="Senior Lecturer">Senior Lecturer</option>
            <option value="Visiting Faculty">Visiting Faculty</option>
            <option value="Lab Instructor">Lab Instructor</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="experience">Experience (Years)</label>
          <input
            type="number"
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            min="0"
            placeholder="e.g., 5"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="qualification">Highest Qualification</label>
        <select
          id="qualification"
          name="qualification"
          value={formData.qualification}
          onChange={handleChange}
        >
          <option value="">Select Qualification</option>
          <option value="Bachelor's">Bachelor's</option>
          <option value="Master's">Master's</option>
          <option value="M.Phil">M.Phil</option>
          <option value="PhD">PhD</option>
          <option value="Post Doc">Post Doc</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="specialization">Specialization/Subject Area</label>
        <input
          type="text"
          id="specialization"
          name="specialization"
          value={formData.specialization}
          onChange={handleChange}
          placeholder="e.g., Machine Learning, Database Systems, etc."
        />
      </div>
    </>
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setFieldErrors({})

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.errors) {
          setFieldErrors(data.errors)
        } else {
          setError(data.message || "Registration failed")
        }
        throw new Error(data.message || "Registration failed")
      }

      onLogin(data.data)
    } catch (error) {
      if (!fieldErrors || Object.keys(fieldErrors).length === 0) {
        setError(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Library Management System</h1>
          <h2>Sign Up</h2>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
              className={fieldErrors.name ? 'error' : ''}
            />
            {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              className={fieldErrors.email ? 'error' : ''}
            />
            {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className={fieldErrors.password ? 'error' : ''}
            />
            {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="contactNumber">Contact Number</label>
            <input
              type="text"
              id="contactNumber"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="e.g., 0318-7583489"
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role *</label>
            <select id="role" name="role" value={formData.role} onChange={handleRoleChange} required>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Role-specific fields */}
          {formData.role === 'student' && renderStudentFields()}
          {formData.role === 'teacher' && renderTeacherFields()}

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup
