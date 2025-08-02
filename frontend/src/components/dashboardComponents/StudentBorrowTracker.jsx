import React, { useState, useEffect } from "react"
import "./StudentBorrowTracker.css"

const StudentBorrowTracker = ({ user }) => {
  const [allBorrows, setAllBorrows] = useState([])
  const [filteredBorrows, setFilteredBorrows] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  const API_BASE_URL = "http://localhost:5000/api"

  useEffect(() => {
    fetchAllBorrows()
  }, [])

  // Search effect
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredBorrows(allBorrows)
    } else {
      const searchLower = searchTerm.toLowerCase()
      const filtered = allBorrows.filter(borrow => 
        (borrow.user?.name && borrow.user.name.toLowerCase().includes(searchLower)) ||
        (borrow.studentRegistrationNumber && borrow.studentRegistrationNumber.toLowerCase().includes(searchLower)) ||
        (borrow.user?.registrationNumber && borrow.user.registrationNumber.toLowerCase().includes(searchLower)) ||
        (borrow.studentDepartment && borrow.studentDepartment.toLowerCase().includes(searchLower)) ||
        (borrow.book?.title && borrow.book.title.toLowerCase().includes(searchLower)) ||
        (borrow.book?.author && borrow.book.author.toLowerCase().includes(searchLower))
      )
      setFilteredBorrows(filtered)
    }
  }, [allBorrows, searchTerm])

  const fetchAllBorrows = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/borrows`)
      const data = await response.json()
      
      if (data.success) {
        setAllBorrows(data.data)
        setFilteredBorrows(data.data)
      }
    } catch (error) {
      console.error("Error fetching borrows:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const clearSearch = () => {
    setSearchTerm("")
  }

  if (loading) {
    return <div className="loading">Loading student borrow data...</div>
  }

  return (
    <div className="student-borrow-tracker">
      <div className="tracker-header">
        <h2>Student Book Borrowing Tracker</h2>
        <p>Search and track which students from which classes have borrowed books</p>
      </div>

      <div className="search-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by student name, registration number, department, book title, or author..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          {searchTerm && (
            <button onClick={clearSearch} className="clear-search-btn">
              Clear
            </button>
          )}
        </div>
        {filteredBorrows.length !== allBorrows.length && (
          <div className="search-results-info">
            Showing {filteredBorrows.length} of {allBorrows.length} records
          </div>
        )}
      </div>

      <div className="borrow-stats">
        <div className="stat-card">
          <h3>Total Borrows</h3>
          <span className="stat-number">{filteredBorrows.length}</span>
        </div>
        <div className="stat-card">
          <h3>Active Borrows</h3>
          <span className="stat-number">
            {filteredBorrows.filter(b => b.status === "borrowed").length}
          </span>
        </div>
        <div className="stat-card">
          <h3>Returned Books</h3>
          <span className="stat-number">
            {filteredBorrows.filter(b => b.status === "returned").length}
          </span>
        </div>
      </div>

      <div className="borrows-table-container">
        <table className="borrows-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Registration No.</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Book Title</th>
              <th>Author</th>
              <th>Borrowed Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Fine</th>
            </tr>
          </thead>
          <tbody>
            {filteredBorrows.map(borrow => (
              <tr key={borrow._id} className={borrow.status === "borrowed" ? "active-borrow" : "returned-borrow"}>
                <td>{borrow.user?.name || "Unknown"}</td>
                <td>{borrow.studentRegistrationNumber || borrow.user?.registrationNumber || "N/A"}</td>
                <td>{borrow.studentDepartment || "Not specified"}</td>
                <td>{borrow.studentSemester ? `Semester ${borrow.studentSemester}` : "Not specified"}</td>
                <td>{borrow.book?.title || "Unknown Book"}</td>
                <td>{borrow.book?.author || "Unknown Author"}</td>
                <td>{new Date(borrow.borrowedDate).toLocaleDateString()}</td>
                <td>{new Date(borrow.dueDate).toLocaleDateString()}</td>
                <td>
                  <span className={`status-badge ${borrow.status}`}>
                    {borrow.status === "borrowed" ? "Active" : "Returned"}
                  </span>
                </td>
                <td>
                  {borrow.fine > 0 ? (
                    <span className="fine-amount">
                      Rs. {borrow.fine}
                      {borrow.finePaid ? " (Paid)" : " (Unpaid)"}
                    </span>
                  ) : (
                    "No Fine"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredBorrows.length === 0 && searchTerm && (
          <div className="no-data">
            <p>No borrowing records found matching "{searchTerm}".</p>
            <button onClick={clearSearch} className="clear-search-btn">
              Clear search to see all records
            </button>
          </div>
        )}

        {filteredBorrows.length === 0 && !searchTerm && (
          <div className="no-data">
            <p>No borrowing records found.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default StudentBorrowTracker
