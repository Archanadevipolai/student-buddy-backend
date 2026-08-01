require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

console.log("Key starts with:", process.env.GEMINI_API_KEY.substring(0, 6));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: "Reply with only: SUCCESS",
    });

    console.log(response.text);
  } catch (err) {
    console.error(err);
  }
}

main();