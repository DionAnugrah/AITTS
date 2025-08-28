import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(cors());
app.use(express.json());

// Masukkan API key Gemini dari https://aistudio.google.com/app/apikey
const genAI = new GoogleGenerativeAI("AIzaSyAbcb6vngXOqv-XYlT4ICuDLtzh-9U686c");

// Gunakan model terbaru
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

app.post("/chat", async (req, res) => {
  try {
    const prompt = req.body.message;
    const result = await model.generateContent(prompt);
    res.json({ reply: result.response.text() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("✅ Server jalan di http://localhost:3000"));
