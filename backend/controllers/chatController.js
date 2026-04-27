import { getAIResponse } from "../services/aiService.js";

export const chatWithBot = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const reply = await getAIResponse(message);

    return res.status(200).json({
      success: true,
      reply,
    });

  } catch (error) {
    console.error("Chat Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};