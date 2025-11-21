// server/routes/scriptRoutes.js
const express = require("express");
const OpenAI = require("openai");

const router = express.Router();

// OpenAI client (.env se key le raha hai)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// POST /api/scripts/generate
router.post("/generate", async (req, res) => {
  try {
    const { topic, tone, duration } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        error: "Topic is required",
      });
    }

    const safeTone = tone || "neutral";
    const safeDuration = duration || 1;

    const systemPrompt =
      "You are a professional YouTube script writer. " +
      "You always reply in pure JSON, no markdown, no extra text.";

    const userPrompt = `
Write a complete YouTube video script as JSON for this video.

Topic: "${topic}"
Tone: ${safeTone}
Approx duration: ${safeDuration} minute(s)

The JSON MUST have exactly this structure:

{
  "title": "string",
  "description": "string",
  "scenes": [
    {
      "time": "0:00-0:20",
      "text": "spoken narration/dialogue for this part",
      "broll": "what b-roll to show on screen",
      "shotNotes": "camera / framing / shot style notes"
    }
  ]
}

Rules:
- Only output valid JSON.
- Do NOT wrap it in markdown.
- Do NOT add explanations before or after.
`;

    // ✅ Simple chat.completions call, JSON mode on
    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return res.status(500).json({
        success: false,
        error: "No content returned from AI",
      });
    }

    let data;
    try {
      // json_object mode: content should be pure JSON string
      data = JSON.parse(content);
    } catch (parseErr) {
      console.error("JSON parse error:", parseErr);
      console.log("RAW content from AI:", content);
      return res.status(500).json({
        success: false,
        error: "AI response format error (could not parse JSON)",
      });
    }

    return res.json({ success: true, data });
  } catch (err) {
    console.error("OpenAI / route error:", err.response?.data || err.message || err);
    return res.status(500).json({
      success: false,
      error: "Server error while generating script",
    });
  }
});

module.exports = router;
