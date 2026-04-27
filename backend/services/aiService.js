import OpenAI from "openai";
import MissingPerson from "../models/MissingPerson.js";

let openai = null;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
} else {
  console.log("⚠️ No OpenAI key → fallback mode");
}

export const getAIResponse = async (message) => {
  try {
    const msg = message.toLowerCase().trim();

    if (!msg || msg.length < 2) {
      return "Please type more details 🙏";
    }

    // ==============================
// 🔍 SEARCH MISSING PERSON (FINAL FIX)
// ==============================
const isSearchIntent = /find|search|look for|missing|lost/i.test(msg);

if (isSearchIntent) {

  // 🧠 Extract location after "in"
  let locationMatch = msg.match(/in ([a-zA-Z ]+)/i);

  // 🧠 Extract name after "find/search"
  let nameMatch = msg.match(/(find|search|look for) ([a-zA-Z ]+)/i);

  let searchQuery = "";

  if (locationMatch) {
    searchQuery = locationMatch[1].trim();
  } else if (nameMatch) {
    searchQuery = nameMatch[2].trim();
  } else {
    // fallback: remove keywords
    searchQuery = msg
      .replace(/find|search|look for|missing|lost/gi, "")
      .trim();
  }

  if (!searchQuery) {
    return "🔍 Please provide a name or location (e.g., 'missing in Kochi')";
  }

  console.log("Search Query:", searchQuery);

  const persons = await MissingPerson.find({
    $or: [
      { name: { $regex: searchQuery, $options: "i" } },
      { lastSeenLocation: { $regex: searchQuery, $options: "i" } }
    ]
  }).limit(5);

  if (persons.length > 0) {
    return persons.map(p => `
👤 Name: ${p.name || "N/A"}
🎂 Age: ${p.age || "N/A"}
📍 Last Seen: ${p.lastSeenLocation || "N/A"}
    `).join("\n------------------\n");
  } else {
    return `❌ No results found for "${searchQuery}"`;
  }
}

    // ==============================
    // 🆕 RECENT CASES
    // ==============================
    if (msg.includes("recent") || msg.includes("latest")) {
      const persons = await MissingPerson.find()
        .sort({ createdAt: -1 })
        .limit(5);

      if (persons.length > 0) {
        return persons.map(p =>
          `🆕 ${p.name} | Age: ${p.age} | 📍 ${p.lastSeenLocation}`
        ).join("\n");
      } else {
        return "No recent cases available.";
      }
    }

    // ==============================
    // 📝 REPORT HELP
    // ==============================
    if (msg.includes("report") || msg.includes("how to report")) {
      return `
📝 To report a missing person:

1. Go to "Report Missing" page
2. Fill details (Name, Age, Photo, Last Seen)
3. Submit the form

📌 Admin will verify and approve the report.
      `;
    }

    // ==============================
    // 👮 ADMIN HELP
    // ==============================
    if (msg.includes("admin")) {
      return `
👮 Admin Features:

- Approve or reject users
- Manage missing reports
- View analytics
- Monitor system activity

Only authorized admins can access this.
      `;
    }

    // ==============================
    // 📞 CONTACT / HELP
    // ==============================
    if (msg.includes("help") || msg.includes("urgent")|| msg.includes("contact")) {
      return `
📞 Need Help?
 
- Report cases quickly
- Contact local authorities
- urgent

🚨 If urgent, contact police immediately.
      `;
    }

    // ==============================
    // 🤖 SMART AI RESPONSE (CONTEXT AWARE)
    // ==============================
    if (openai) {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `
You are an AI assistant for a Missing Person Finder web application.

Your responsibilities:
- Help users find missing persons
- Guide users on reporting cases
- Explain app features clearly
- Provide safety advice
- Keep answers SHORT, clear, and helpful
- If user asks something unrelated, answer normally but simply

Tone:
Friendly, supportive, human-like.
            `,
          },
          {
            role: "user",
            content: message,
          },
        ],
      });

      return completion.choices[0].message.content;
    }

    // ==============================
    // ⚠️ FALLBACK
    // ==============================
    return `
🤖 I can help you with:

🔍 Find missing persons  
🆕 View recent cases  
📝 How to report  
👮 Admin features  

Try: "find Rahul", "recent cases", "how to report"
    `;

  } catch (error) {
    console.error("AI Service Error:", error);
    return "⚠️ Something went wrong. Please try again.";
  }
};