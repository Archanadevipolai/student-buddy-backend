const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    platform: {
      type: String,
      enum: ["LeetCode", "Codeforces", "CodeChef", "HackerRank"],
      default: "LeetCode",
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },

    url: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Solved", "Attempted", "Unsolved"],
      default: "Unsolved",
    },

    notes: {
      type: String,
      default: "",
    },

    code: {
      type: String,
      default: "",
    },

    language: {
      type: String,
      default: "JavaScript",
    },

    tags: [
      {
        type: String,
      },
    ],

    companies: [
      {
        type: String,
      },
    ],

    bookmarked: {
      type: Boolean,
      default: false,
    },

    timeComplexity: {
      type: String,
      default: "",
    },

    spaceComplexity: {
      type: String,
      default: "",
    },

    solvedAt: {
      type: Date,
      default: null,
    },

    nextRevision: {
      type: Date,
      default: null,
    },

    revisionCount: {
      type: Number,
      default: 0,
    },

    aiHint: {
      type: String,
      default: "",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Problem", problemSchema);