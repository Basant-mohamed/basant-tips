import { social } from "./site";

export type Video = { id: string; title: string; published: string; isShort: boolean };

function decode(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

/** Latest videos from the channel's public RSS feed. Re-fetched at most once a day. */
export async function getLatestVideos(limit = 6): Promise<Video[]> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${social.youtubeChannelId}`,
      { next: { revalidate: 86400 } },
    );
    if (!res.ok) return [];
    const xml = await res.text();
    const entries = xml.split("<entry>").slice(1);
    return entries.slice(0, limit).map((e) => {
      const id = e.match(/<yt:videoId>([^<]+)</)?.[1] ?? "";
      const rawTitle = decode(e.match(/<title>([^<]+)</)?.[1] ?? "");
      // Drop hashtags so titles read cleanly.
      const title = rawTitle.replace(/#\S+/g, "").replace(/\s+/g, " ").trim() || rawTitle;
      const published = e.match(/<published>([^<]+)</)?.[1] ?? "";
      const isShort = /\/shorts\//.test(e);
      return { id, title, published, isShort };
    }).filter((v) => v.id);
  } catch {
    return [];
  }
}
