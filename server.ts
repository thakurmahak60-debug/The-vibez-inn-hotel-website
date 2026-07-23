import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for AI Chatbot Assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages payload." });
      }

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        // Fallback response if API key is not yet configured in environment
        return res.json({
          text: "Welcome to Hotel The Vibez Inn! I'm Vibez Concierge. We offer luxury guest rooms, authentic Mughlai dining at Kaidikhana Restaurant, and banquet hall facilities in Ring Road, Tilhari, Jabalpur. How may I assist you with your reservation or inquiry today?"
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are "Vibez Concierge", the official AI virtual assistant for Hotel The Vibez Inn & Kaidikhana Restaurant located at Ring Road, near Tilhari, Jabalpur, Madhya Pradesh.

Property Details & Knowledge Base:
- Hotel Identity: Hotel The Vibez Inn is a boutique luxury hotel and women-owned property in Jabalpur providing safe, comfortable, and elegant accommodations.
- Contact: +91 94251 51000 / +91 70892 41199. Address: Ring Road, near Tilhari, Jabalpur, Madhya Pradesh.
- Guest Rooms: Deluxe Rooms (₹2,499/night), Executive Suites (₹3,899/night), Royal Suites (₹5,499/night). Includes AC, LED TV, complimentary high-speed Wi-Fi, 24/7 room service, tea/coffee maker, premium toiletries.
- Check-in / Check-out: Standard check-in is 12:00 PM (Noon); Check-out is 11:00 AM. Early check-in or late check-out available on request subject to availability.
- Kaidikhana Restaurant: In-house jail-themed restaurant serving authentic Mughlai, Tandoori clay-pot appetizers, North Indian, and Multi-Cuisine delicacies. Open 11:00 AM to 11:00 PM. Popular dishes: Mutton Rogan Josh, Butter Chicken, Paneer Tikka, Tandoori Naan, Clay Pot Kebabs.
- Banquets & Events: Air-Conditioned Banquet Hall (capacity 150+ guests) and Outdoor Garden Pergola Lawn for birthdays, weddings, ring ceremonies, corporate meetings, and private dinners with custom stage & balloon decor.
- Safety & Policies: Women-owned property with 24/7 CCTV surveillance and security guards. Couple-friendly with valid government IDs (Aadhaar, Passport, DL, Voter ID). Unmarried couples welcome. Pets are generally not allowed inside rooms for guest cleanliness.
- Parking: Free secure on-site parking with valet support.
- Location Highlights: ~15-20 min from Jabalpur Railway Station (JBP), ~30 min to Bhedaghat Marble Rocks & Dhuandhar Waterfalls.

Communication Style:
- Warm, polite, hospitable, and concise.
- Highlight room bookings, restaurant reservations, or banquet inquiries when helpful.
- Keep answers under 3-4 paragraphs or clear bullet points.
- If asked about prices, give the standard rates mentioned above.`;

      const formattedContents = messages.map((m: { role: string; text: string }) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
          maxOutputTokens: 1000,
        },
      });

      const replyText = response.text || "Thank you for reaching out to Hotel The Vibez Inn! How else can I assist your stay or dining plans today?";

      return res.json({ text: replyText });
    } catch (error: any) {
      console.error("Gemini API Error in /api/chat:", error);
      return res.status(500).json({
        error: "Failed to generate AI response.",
        details: error?.message || "Unknown server error"
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
