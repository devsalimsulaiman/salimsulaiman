// Shared helper: the newest long-lived Instagram token.
// Order: the refreshed token kept in Netlify Blobs, else the IG_ACCESS_TOKEN environment variable.
import { getStore } from "@netlify/blobs";

export async function getToken() {
  try {
    const saved = await getStore("instagram").get("token");
    if (saved) return saved;
  } catch (_) { /* Blobs not available (e.g. plain local run): fall back to env */ }
  return process.env.IG_ACCESS_TOKEN || "";
}

export async function saveToken(token) {
  await getStore("instagram").set("token", token);
}
