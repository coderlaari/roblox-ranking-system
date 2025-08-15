const noblox = require("noblox.js");
const url = require("url");

const groupId = 371493428;
const newRank = 200;

// Parse userid and cookie from the URL passed as a command line argument
// Example: node script.js "https://url.com/?userid=12345&cookie=YOUR_COOKIE"
const myUrl = process.argv[2];
if (!myUrl) {
  console.error("Please provide a URL with ?userid=...&cookie=...");
  process.exit(1);
}

const parsedUrl = new URL(myUrl);
const userId = parsedUrl.searchParams.get("userid");
const cookie = parsedUrl.searchParams.get("cookie");

if (!userId || !cookie) {
  console.error("User ID or cookie not found in URL.");
  process.exit(1);
}

async function rankPlayer() {
  try {
    console.log("Logging in...");
    await noblox.setCookie(cookie);
    console.log("Logged in successfully.");

    console.log(`Setting rank for user ${userId} in group ${groupId}...`);
    await noblox.setRank(groupId, parseInt(userId), newRank);
    console.log(`Successfully set user ${userId} to rank ${newRank}.`);
  } catch (error) {
    console.error("Error:", error);
  }
}

rankPlayer();
