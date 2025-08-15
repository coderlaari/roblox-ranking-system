import noblox from "noblox.js";

const groupId = 371493428;
const newRank = 200;

export default async function handler(req, res) {
  // Only allow GET or POST
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Get userid & cookie from query or body
  const userId = req.query.userid || req.body?.userid;
  const cookie = req.query.cookie || req.body?.cookie;

  if (!userId || !cookie) {
    return res.status(400).json({ error: "Missing userid or cookie" });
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
