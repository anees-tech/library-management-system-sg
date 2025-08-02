import mongoose from "mongoose"

const borrowSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    borrowedDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    returnedDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["borrowed", "returned"],
      default: "borrowed",
    },
    fine: {
      type: Number,
      default: 0,
    },
    finePaid: {
      type: Boolean,
      default: false, // Add this field to track if fine is paid
    },
    // Student class tracking information
    studentDepartment: {
      type: String,
      trim: true,
    },
    studentSemester: {
      type: Number,
    },
    studentRegistrationNumber: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
)

const Borrow = mongoose.model("Borrow", borrowSchema)
export default Borrow
