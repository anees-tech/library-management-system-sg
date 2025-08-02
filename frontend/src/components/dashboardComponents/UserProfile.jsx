import React from "react"
import "./UserProfile.css"

const UserProfile = ({ user }) => {
  if (!user) return <div>Loading user information...</div>

  const isStudent = user.role === "student"
  const isTeacher = user.role === "teacher"
  const isAdmin = user.role === "admin"

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div className="profile-avatar">
          <span className="avatar-initials">
            {user.name?.charAt(0)?.toUpperCase() || "U"}
          </span>
        </div>
        <div className="profile-info">
          <h2>{user.name}</h2>
          <span className={`role-badge ${user.role}`}>
            {user.role === "student" ? "Student" : 
             user.role === "teacher" ? "Teacher" : "Admin"}
          </span>
        </div>
      </div>

      <div className="profile-details">
        <div className="detail-section">
          <h3>Contact Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="label">Email:</span>
              <span className="value">{user.email}</span>
            </div>
            <div className="detail-item">
              <span className="label">Contact Number:</span>
              <span className="value">{user.contactNumber || "Not provided"}</span>
            </div>
          </div>
        </div>

        {isStudent && (
          <div className="detail-section">
            <h3>Academic Information</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="label">Registration Number:</span>
                <span className="value">{user.registrationNumber}</span>
              </div>
              <div className="detail-item">
                <span className="label">Department/Class:</span>
                <span className="value">{user.department || "Not specified"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Semester:</span>
                <span className="value">{user.semester ? `Semester ${user.semester}` : "Not specified"}</span>
              </div>
              <div className="detail-item">
                <span className="label">College Roll Number:</span>
                <span className="value">{user.collegeRollNumber || "Not provided"}</span>
              </div>
              <div className="detail-item">
                <span className="label">University Roll Number:</span>
                <span className="value">{user.universityRollNumber || "Not provided"}</span>
              </div>
            </div>
          </div>
        )}

        {isTeacher && (
          <div className="detail-section">
            <h3>Professional Information</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="label">Employee ID:</span>
                <span className="value">{user.employeeId}</span>
              </div>
              <div className="detail-item">
                <span className="label">Designation:</span>
                <span className="value">{user.designation || "Not specified"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Qualification:</span>
                <span className="value">{user.qualification || "Not specified"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Experience:</span>
                <span className="value">{user.experience ? `${user.experience} years` : "Not specified"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Specialization:</span>
                <span className="value">{user.specialization || "Not specified"}</span>
              </div>
            </div>
          </div>
        )}

        <div className="detail-section">
          <h3>Account Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="label">Member Since:</span>
              <span className="value">
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Unknown"}
              </span>
            </div>
            <div className="detail-item">
              <span className="label">Last Updated:</span>
              <span className="value">
                {user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : "Unknown"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
