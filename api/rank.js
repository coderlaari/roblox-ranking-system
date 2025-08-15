import noblox from "noblox.js";

const groupId = 371493428;
const newRank = 200;

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const userId = req.query.userid || req.body?.userid;

  // Get cookie from environment variable
  let cookie = process.env.COOKIE;

  if (!userId) {
    return res.status(400).json({ error: "Missing userid" });
  }

  if (!cookie) {
    return res
      .status(500)
      .json({ error: "Server missing COOKIE env variable" });
  }

  // Remove Roblox warning text if present
  const warningPrefix = "_|WARNING:";
  if (cookie.startsWith(warningPrefix)) {
    const parts = cookie.split("|_");
    if (parts.length > 1) {
      cookie = "|_" + parts[parts.length - 1]; // Keep only the last token part
    }
  }

  try {
    console.log("Logging in...");
    await noblox.setCookie(cookie);
    console.log("Logged in successfully.");

    console.log(`Setting rank for user ${userId} in group ${groupId}...`);
    await noblox.setRank(groupId, parseInt(userId), newRank);

    return res
      .status(200)
      .json({ message: `User ${userId} set to rank ${newRank}` });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: error.message });
  }
}
