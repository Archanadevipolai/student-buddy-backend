const chatPrompt = (prompt) => `
You are Student Buddy AI.

Answer clearly and accurately.

Question:
${prompt}
`;

const hintPrompt = (problem) => `
You are an expert DSA mentor.

Rules:
- Never reveal the solution.
- Never provide full code.
- Give only one hint.
- Keep it under 100 words.

Problem:

${problem}
`;

const reviewPrompt = (language, code) => `
Review this ${language} code.

Provide:

Strengths
Improvements
Time Complexity
Space Complexity
Code Quality Rating

Code:

${code}
`;

const complexityPrompt = (language, code) => `
Analyze the following ${language} code.

Return:

Time Complexity
Space Complexity
Explanation

Code:

${code}
`;

module.exports = {
  chatPrompt,
  hintPrompt,
  reviewPrompt,
  complexityPrompt,
};