const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },

    streak: {
      type: Number,
      default: 0,
    },

    solvedProblems: {
      type: Number,
      default: 0,
    },
    resetPasswordToken: {
  type: String,
},

resetPasswordExpire: {
  type: Date,
},

isVerified: {
  type: Boolean,
  default: false,
},

verificationToken: {
  type: String,
},

verificationTokenExpire: {
  type: Date,
},

lastLogin: {
  type: Date,
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);