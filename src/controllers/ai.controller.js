const { generateContent } = require("../services/gemini.service");

const getHint = async (req, res) => {
  try {
    const { title, difficulty, description } = req.body;

    const prompt = `
You are a DSA mentor.

Problem:
Title: ${title}

Difficulty: ${difficulty}

Description:
${description}

Do NOT give the solution.

Give:
1. Hint 1
2. Hint 2
3. Approach

Maximum 150 words.
`;

    const hint = await generateContent(prompt);

    res.json({
      success: true,
      hint,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// AI Explain Code
// ======================

const explainCode = async (req, res) => {
   console.log("✅ EXPLAIN API HIT");
  try {
    const { language, code } = req.body;

    const prompt = `
You are an expert DSA mentor.

Explain this ${language} code.

${code}

Give:

1. What the code does
2. Line-by-line explanation
3. Algorithm used
4. Time Complexity
5. Space Complexity
6. Why this approach works

Use markdown formatting.
`;

    const explanation = await generateContent(prompt);

    res.json({
      success: true,
      explanation,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// AI Complexity Analyzer
// ======================

const analyzeComplexity = async (req, res) => {
  try {
    const { language, code } = req.body;

    const prompt = `
You are an expert Data Structures and Algorithms mentor.

Analyze the following ${language} code.

${code}

Return your answer in this exact format:

Time Complexity:
<complexity>

Space Complexity:
<complexity>

Explanation:
<Explain why>

Optimization:
<If there is a better approach, explain it. Otherwise write "Current solution is already optimal.">
`;

    const analysis = await generateContent(prompt);

    res.status(200).json({
      success: true,
      analysis,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// AI Code Review
// ======================

const reviewCode = async (req, res) => {
  try {
    const { language, code } = req.body;

    const prompt = `
You are a Senior Software Engineer conducting a code review.

Review the following ${language} code.

${code}

Provide:

1. Code Quality
2. Possible Bugs
3. Edge Cases
4. Performance Improvements
5. Best Practices
6. Overall Rating (1-10)

Use markdown formatting.
`;

    const review = await generateContent(prompt);

    res.status(200).json({
      success: true,
      review,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// AI Dry Run
// ======================

const dryRunCode = async (req, res) => {
  try {
    const { language, code, input } = req.body;

    const prompt = `
You are an expert programming mentor.

Perform a dry run of the following ${language} code.

Code:
${code}

Input:
${input}

Explain:

1. Initial Variables
2. Every Iteration
3. Variable Changes
4. Decision Making
5. Final Output

Use markdown formatting.
`;

    const dryRun = await generateContent(prompt);

    res.status(200).json({
      success: true,
      dryRun,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================
// AI Interview Questions
// ======================

const generateInterviewQuestions = async (req, res) => {
  try {
    const { topic, difficulty = "Medium", count = 5 } = req.body;

    const prompt = `
You are an experienced DSA interviewer.

Generate ${count} ${difficulty}-level interview questions on the topic "${topic}".

For each question provide:
1. Question
2. Difficulty
3. Expected Concepts
4. Interview Tips

Return in markdown format.
`;

    const questions = await generateContent(prompt);

    res.status(200).json({
      success: true,
      questions,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const Problem = require("../models/Problem");

const generateRevisionPlan = async (req, res) => {
  try {
    const problems = await Problem.find({
      user: req.user.id,
    }).select("title difficulty status tags platform");

    const prompt = `
You are an expert DSA mentor.

Here is the user's problem history:

${JSON.stringify(problems, null, 2)}

Generate:

1. Strong Topics
2. Weak Topics
3. Recommended Topics
4. Recommended Difficulty
5. 7-Day Revision Plan
6. Final Advice

Return in markdown.
`;

    const plan = await generateContent(prompt);

    res.json({
      success: true,
      plan,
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
  getHint,
  explainCode,
  analyzeComplexity,
  reviewCode,
  dryRunCode,
  generateInterviewQuestions,
  generateRevisionPlan,
};