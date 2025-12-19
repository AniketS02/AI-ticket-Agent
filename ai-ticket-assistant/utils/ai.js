import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeTicket = async (ticket) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
      Analyze the following support ticket and extract:
      1. Priority (low, medium, high)
      2. Helpful notes for the support agent
      3. Related technical skills required to solve it (as an array of strings)

      Ticket Title: ${ticket.title}
      Ticket Description: ${ticket.description}

      Return the response in valid JSON format like this:
      {
        "priority": "high",
        "helpfulNotes": "Check the server logs...",
        "relatedSkills": ["nodejs", "mongodb"]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean up the text to ensure it's valid JSON (sometimes Gemini adds markdown code blocks)
    const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Error analyzing ticket with AI:", error);
    return null;
  }
};

export default analyzeTicket;
