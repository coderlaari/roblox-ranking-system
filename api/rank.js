import noblox from "noblox.js";

const groupId = 371493428;
const newRank = 200;

export default async function handler(req, res) {
  // Allow only POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Get userid from query or body
  const userId = req.query.userid || req.body?.userid;

  // Cookie comes from Vercel env
  const cookie = process.env.COOKIE;

  if (!userId) {
    return res.status(400).json({ error: "Missing userid" });
  }

  if (!cookie) {
    return res
      .status(500)
      .json({ error: "Server missing COOKIE env variable" });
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
