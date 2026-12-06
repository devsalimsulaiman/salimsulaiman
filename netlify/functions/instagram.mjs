// GET /api/instagram  →  { configured, profile, posts: [...] }
// Runs on Netlify, so the access token never reaches the browser.
import { getToken } from "../lib/token.mjs";

const FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
const LIMIT = 9;

const json = (body, status = 200, cache = true) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      // Cache at Netlify's edge for an hour so we stay far below Instagram's rate limits.
      "Netlify-CDN-Cache-Control": cache ? "public, s-maxage=3600, stale-while-revalidate=86400" : "no-store",
      "Cache-Control": "public, max-age=300"
    }
  });

export default async () => {
  const token = await getToken();
  if (!token) return json({ configured: false, posts: [] }, 200, false);

  try {
    const url = `https://graph.instagram.com/me/media?fields=${FIELDS}&limit=${LIMIT}&access_token=${encodeURIComponent(token)}`;
    const res = await fetch(url);
    if (!res.ok) {
      console.error("Instagram API error", res.status, await res.text());
      return json({ configured: true, posts: [], error: "upstream" }, 502, false);
    }
    const { data = [] } = await res.json();
    const posts = data
      .map((m) => ({
        id: m.id,
        caption: (m.caption || "").slice(0, 300),
        type: m.media_type,
        image: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url,
        permalink: m.permalink,
        timestamp: m.timestamp
      }))
      .filter((p) => p.image && p.permalink);
    return json({ configured: true, posts });
  } catch (err) {
    console.error(err);
    return json({ configured: true, posts: [], error: "network" }, 502, false);
  }
};

export const config = { path: "/api/instagram" };
