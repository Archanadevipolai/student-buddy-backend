const Problem = require("../models/Problem");

const revisionSchedule = require("../utils/revisionSchedule");
const User = require("../models/User");

// ================= CREATE PROBLEM =================
const createProblem = async (req, res) => {
  console.log("✅ CREATE PROBLEM API HIT");
console.log(req.body);
  try {
    const {
      title,
      platform,
      difficulty,
      url,
      notes,
      language,
      tags,
      companies,
      timeComplexity,
      spaceComplexity,
    } = req.body;

    // Validation
    if (!title || !difficulty || !url) {
      return res.status(400).json({
        success: false,
        message: "Title, Difficulty and URL are required",
      });
    }

    // Check if the problem already exists for this user
const existingProblem = await Problem.findOne({
  user: req.user.id,
  title,
  platform,
});

if (existingProblem) {
  return res.status(400).json({
    success: false,
    message: "Problem already exists",
  });
}

    const problem = await Problem.create({
      title,
      platform,
      difficulty,
      url,
      notes,
      language,
      tags,
      companies,
      timeComplexity,
      spaceComplexity,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Problem added successfully",
      problem,
    });

  } catch (error) {
    console.log("======== CREATE PROBLEM ERROR ========");
    console.error(error);
    console.log(error.message);
  console.log(error.stack);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= GET ALL PROBLEMS =================
const getAllProblems = async (req, res) => {
  try {
    // Query Parameters
    const {
      difficulty,
      status,
      bookmarked,
      platform,
       sort,
      page = 1,
      limit = 10,
    } = req.query;

    // Base Filter
    const filter = {
      user: req.user.id,
    };

    // Optional Filters
    if (difficulty) {
      filter.difficulty = difficulty;
    }

    if (status) {
      filter.status = status;
    }

    if (platform) {
      filter.platform = platform;
    }

    if (bookmarked !== undefined) {
      filter.bookmarked = bookmarked === "true";
    }

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    // Total Documents
    const total = await Problem.countDocuments(filter);

    // Sorting
let sortOption = { createdAt: -1 }; // Default: Newest

if (sort === "oldest") {
  sortOption = { createdAt: 1 };
}

if (sort === "difficulty") {
  sortOption = { difficulty: 1 };
}

if (sort === "status") {
  sortOption = { status: 1 };
}

    // Fetch Problems
    const problems = await Problem.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      count: problems.length,
      problems,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= GET SINGLE PROBLEM =================
const getProblemById = async (req, res) => {
  try {
    const problem = await Problem.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    res.status(200).json({
      success: true,
      problem,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= UPDATE PROBLEM =================
const updateProblem = async (req, res) => {
  console.log("Params:", req.params);
console.log("Body:", req.body);
  try {
    const problem = await Problem.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    const updatedProblem = await Problem.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Problem updated successfully",
      problem: updatedProblem,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= DELETE PROBLEM =================
const deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    await Problem.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Problem deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= TOGGLE BOOKMARK =================
const toggleBookmark = async (req, res) => {
  console.log("✅ TOGGLE BOOKMARK API HIT");
  try {
    const problem = await Problem.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    // Toggle bookmark
    problem.bookmarked = !problem.bookmarked;

    await problem.save();

    res.status(200).json({
      success: true,
      message: problem.bookmarked
        ? "Problem bookmarked successfully"
        : "Problem removed from bookmarks",
      problem,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= MARK AS SOLVED =================

// ================= MARK AS SOLVED =================

const markAsSolved = async (req, res) => {
  console.log("✅ MARK AS SOLVED API HIT");

  try {
    const problem = await Problem.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    if (problem.status === "Solved") {
      return res.status(400).json({
        success: false,
        message: "Problem is already solved",
      });
    }

    problem.status = "Solved";
    problem.solvedAt = new Date();

    const revisionIndex = Math.min(
      problem.revisionCount,
      revisionSchedule.length - 1
    );

    const nextRevision = new Date();

    nextRevision.setDate(
      nextRevision.getDate() + revisionSchedule[revisionIndex]
    );

    problem.nextRevision = nextRevision;

    problem.revisionCount = 1;

    await problem.save();

    await User.findByIdAndUpdate(req.user.id, {
      $inc: {
        solvedProblems: 1,
      },
    });

    res.status(200).json({
      success: true,
      message: "Problem marked as solved",
      problem,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= COMPLETE REVISION =================

const completeRevision = async (req, res) => {
  console.log("✅ COMPLETE REVISION API HIT");

  try {

    const problem = await Problem.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    if (problem.status !== "Solved") {
      return res.status(400).json({
        success: false,
        message: "Solve the problem first",
      });
    }

    problem.revisionCount += 1;

    const revisionIndex = Math.min(
      problem.revisionCount - 1,
      revisionSchedule.length - 1
    );

    const nextRevision = new Date();

    nextRevision.setDate(
      nextRevision.getDate() + revisionSchedule[revisionIndex]
    );

    problem.nextRevision = nextRevision;

    await problem.save();

    res.status(200).json({
      success: true,
      message: "Revision completed",
      problem,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
// ================= SEARCH PROBLEMS =================
const searchProblems = async (req, res) => {
  try {
    const { keyword } = req.query;

    const problems = await Problem.find({
      user: req.user.id,
      title: {
        $regex: keyword,
        $options: "i", // Case-insensitive search
      },
    });

    res.status(200).json({
      success: true,
      count: problems.length,
      problems,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createProblem,
   getAllProblems,
   getProblemById,
   updateProblem,
   deleteProblem,
   toggleBookmark,
   markAsSolved,
   completeRevision,
   searchProblems,

};