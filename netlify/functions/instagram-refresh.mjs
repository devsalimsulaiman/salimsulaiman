// Scheduled weekly: long-lived Instagram tokens last 60 days, so refresh it
// well before then and keep the new one in Netlify Blobs.
import { getToken, saveToken } from "../lib/token.mjs";

export default async () => {
  const token = await getToken();
  if (!token) return new Response("No token configured", { status: 200 });
  const res = await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`);
  if (!res.ok) {
    console.error("Token refresh failed", res.status, await res.text());
    return new Response("Refresh failed", { status: 502 });
  }
  const { access_token, expires_in } = await res.json();
  if (access_token) await saveToken(access_token);
  console.log(`Instagram token refreshed; valid for ${Math.round((expires_in || 0) / 86400)} more days`);
  return new Response("ok");
};

export const config = { schedule: "@weekly" };
