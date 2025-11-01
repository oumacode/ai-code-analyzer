import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini client. It automatically finds the API key
// you put in the .env.local file.
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export default async function handler(req, res) {
  // We only want to allow POST requests to this route
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { code } = req.body; // Get the code from the front-end

    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    // --- This is where you talk to Gemini ---
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // This prompt is very important.
    // It tells the AI exactly what you want it to do.
    const prompt = `
      You are an expert code reviewer.
      Analyze the following code block for bugs, errors, and potential improvements.
      Provide the complete, corrected version of the code.

      IMPORTANT: Only output the raw, corrected code.
      Do not include any explanatory text, markdown formatting (like \`\`\`javascript),
      or any other text before or after the code.

      Original Code:
      ---
      ${code}
      ---

      Corrected Code:
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const correctedCode = response.text();
    // ----------------------------------------

    // Send the AI's response back to your React app
    res.status(200).json({ correctedCode });

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    res.status(500).json({ error: 'Failed to analyze code' });
  }
}
