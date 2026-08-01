const Problem = require("../models/Problem");

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const totalProblems = await Problem.countDocuments({ user: userId });

    const solved = await Problem.countDocuments({
      user: userId,
      status: "Solved",
    });

    const attempted = await Problem.countDocuments({
      user: userId,
      status: "Attempted",
    });

    const unsolved = await Problem.countDocuments({
      user: userId,
      status: "Unsolved",
    });

    const easy = await Problem.countDocuments({
      user: userId,
      difficulty: "Easy",
    });

    const medium = await Problem.countDocuments({
      user: userId,
      difficulty: "Medium",
    });

    const hard = await Problem.countDocuments({
      user: userId,
      difficulty: "Hard",
    });

    const bookmarked = await Problem.countDocuments({
      user: userId,
      bookmarked: true,
    });

    res.json({
      success: true,
      stats: {
        totalProblems,
        solved,
        attempted,
        unsolved,
        easy,
        medium,
        hard,
        bookmarked,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getDailyStreak = async (req, res) => {
  try {
    const problems = await Problem.find({
      user: req.user.id,
      status: "Solved",
      solvedAt: { $ne: null },
    })
      .sort({ solvedAt: -1 })
      .select("solvedAt");

    // Remove duplicate dates
    const uniqueDates = [
      ...new Set(
        problems.map((p) => p.solvedAt.toISOString().split("T")[0])
      ),
    ];

    let currentStreak = 0;
    let bestStreak = 0;
    let tempStreak = 0;

    if (uniqueDates.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const firstSolved = new Date(uniqueDates[0]);
      firstSolved.setHours(0, 0, 0, 0);

      const diff =
        (today - firstSolved) / (1000 * 60 * 60 * 24);

      // Current streak starts only if solved today or yesterday
      if (diff <= 1) {
        currentStreak = 1;

        for (let i = 1; i < uniqueDates.length; i++) {
          const prev = new Date(uniqueDates[i - 1]);
          const curr = new Date(uniqueDates[i]);

          const gap =
            (prev - curr) / (1000 * 60 * 60 * 24);

          if (gap === 1) {
            currentStreak++;
          } else {
            break;
          }
        }
      }

      // Best streak
      tempStreak = 1;
      bestStreak = 1;

      for (let i = 1; i < uniqueDates.length; i++) {
        const prev = new Date(uniqueDates[i - 1]);
        const curr = new Date(uniqueDates[i]);

        const gap =
          (prev - curr) / (1000 * 60 * 60 * 24);

        if (gap === 1) {
          tempStreak++;
        } else {
          tempStreak = 1;
        }

        bestStreak = Math.max(bestStreak, tempStreak);
      }
    }

    res.json({
      success: true,
      streak: {
        currentStreak,
        bestStreak,
        lastSolved: uniqueDates[0] || null,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

  const getProgressAnalytics = async (req, res) => {
  try {
    const analytics = [];

    for (let i = 6; i >= 0; i--) {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      start.setDate(start.getDate() - i);

      const end = new Date(start);
      end.setHours(23, 59, 59, 999);

      const solved = await Problem.countDocuments({
        user: req.user.id,
        status: "Solved",
        solvedAt: {
          $gte: start,
          $lte: end,
        },
      });

      analytics.push({
        date: start.toISOString().split("T")[0],
        solved,
      });
    }

    res.json({
      success: true,
      analytics,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDifficultyAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;

    const easy = await Problem.countDocuments({
      user: userId,
      difficulty: "Easy",
    });

    const medium = await Problem.countDocuments({
      user: userId,
      difficulty: "Medium",
    });

    const hard = await Problem.countDocuments({
      user: userId,
      difficulty: "Hard",
    });

    res.json({
      success: true,
      difficulty: {
        Easy: easy,
        Medium: medium,
        Hard: hard,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getPlatformAnalytics = async (req, res) => {
  try {
    const platforms = await Problem.aggregate([
      {
        $match: {
          user: Problem.db.base.Types.ObjectId.createFromHexString(req.user.id),
        },
      },
      {
        $group: {
          _id: "$platform",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          platform: "$_id",
          count: 1,
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.json({
      success: true,
      platforms,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    // ---------- Stats ----------
    const totalProblems = await Problem.countDocuments({ user: userId });

    const solved = await Problem.countDocuments({
      user: userId,
      status: "Solved",
    });

    const attempted = await Problem.countDocuments({
      user: userId,
      status: "Attempted",
    });

    const unsolved = await Problem.countDocuments({
      user: userId,
      status: "Unsolved",
    });

    const easy = await Problem.countDocuments({
      user: userId,
      difficulty: "Easy",
    });

    const medium = await Problem.countDocuments({
      user: userId,
      difficulty: "Medium",
    });

    const hard = await Problem.countDocuments({
      user: userId,
      difficulty: "Hard",
    });

    const bookmarked = await Problem.countDocuments({
      user: userId,
      bookmarked: true,
    });

    // ---------- Platform Analytics ----------
    const platforms = await Problem.aggregate([
      {
        $match: {
          user: Problem.db.base.Types.ObjectId.createFromHexString(userId),
        },
      },
      {
        $group: {
          _id: "$platform",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          platform: "$_id",
          count: 1,
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    // ---------- Difficulty ----------
    const difficulty = {
      Easy: easy,
      Medium: medium,
      Hard: hard,
    };

    // ---------- Weekly Progress ----------
    const progress = [];

    for (let i = 6; i >= 0; i--) {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      start.setDate(start.getDate() - i);

      const end = new Date(start);
      end.setHours(23, 59, 59, 999);

      const solvedCount = await Problem.countDocuments({
        user: userId,
        status: "Solved",
        solvedAt: {
          $gte: start,
          $lte: end,
        },
      });

      progress.push({
        date: start.toISOString().split("T")[0],
        solved: solvedCount,
      });
    }

    res.json({
      success: true,
      dashboard: {
        stats: {
          totalProblems,
          solved,
          attempted,
          unsolved,
          easy,
          medium,
          hard,
          bookmarked,
        },
        difficulty,
        platforms,
        progress,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getRevisionDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const dayAfterTomorrow = new Date(today);
    dayAfterTomorrow.setDate(today.getDate() + 2);

    const weekEnd = new Date(today);
    weekEnd.setDate(today.getDate() + 7);

    const overdue = await Problem.countDocuments({
      user: userId,
      nextRevision: { $lt: today },
    });

    const todayCount = await Problem.countDocuments({
      user: userId,
      nextRevision: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    const tomorrowCount = await Problem.countDocuments({
      user: userId,
      nextRevision: {
        $gte: tomorrow,
        $lt: dayAfterTomorrow,
      },
    });

    const thisWeek = await Problem.countDocuments({
      user: userId,
      nextRevision: {
        $gte: dayAfterTomorrow,
        $lte: weekEnd,
      },
    });

    res.json({
      success: true,
      revision: {
        overdue,
        today: todayCount,
        tomorrow: tomorrowCount,
        thisWeek,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMonthlyAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;

    const monthly = await Problem.aggregate([
      {
        $match: {
          user: Problem.db.base.Types.ObjectId.createFromHexString(userId),
          status: "Solved",
          solvedAt: { $ne: null },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$solvedAt" },
            month: { $month: "$solvedAt" },
          },
          solved: { $sum: 1 },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    const monthNames = [
      "",
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const analytics = monthly.map((item) => ({
      year: item._id.year,
      month: monthNames[item._id.month],
      solved: item.solved,
    }));

    res.json({
      success: true,
      analytics,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getYearlyAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;

    const yearly = await Problem.aggregate([
      {
        $match: {
          user: Problem.db.base.Types.ObjectId.createFromHexString(userId),
          status: "Solved",
          solvedAt: { $ne: null },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$solvedAt" },
          },
          solved: { $sum: 1 },
        },
      },
      {
        $sort: {
          "_id.year": 1,
        },
      },
    ]);

    const analytics = yearly.map((item) => ({
      year: item._id.year,
      solved: item.solved,
    }));

    res.json({
      success: true,
      analytics,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getHeatmapAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;

    const heatmap = await Problem.aggregate([
      {
        $match: {
          user: Problem.db.base.Types.ObjectId.createFromHexString(userId),
          status: "Solved",
          solvedAt: { $ne: null },
        },
      },
      {
        $group: {
          _id: {
            date: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$solvedAt",
              },
            },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: {
          "_id.date": 1,
        },
      },
    ]);

    const analytics = heatmap.map((item) => ({
      date: item._id.date,
      count: item.count,
    }));

    res.json({
      success: true,
      analytics,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  getDashboardStats,
  getDailyStreak,
  getProgressAnalytics,
  getDifficultyAnalytics,
  getPlatformAnalytics,
  getDashboardSummary,
  getRevisionDashboard,
  getMonthlyAnalytics,
  getYearlyAnalytics,
  getHeatmapAnalytics,
};