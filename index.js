import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash";
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
app.post("/api/chat", async (req, res) => {
  const { conversation } = req.body;
  try {
    if (!Array.isArray(conversation))
      throw new Error("Conversation must be an array of messages.");
    const contents = conversation.map(({ role, content }) => ({
      role,
      parts: [{ text: content }],
    }));
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        temperature: 0.9,
        systemInstruction: "You are a helpful assistant.",
      },
    });
    res.status(200).json({ reply: response.text });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
