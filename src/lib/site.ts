export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://basantstips.com").replace(/\/$/, "");

/** The picture shown when a link is shared (kept small: some apps skip large ones). */
export const shareImage = { url: "/brand/og-tips-coffee.jpg", width: 1200, height: 675 };

export const social = {
  youtube: "https://www.youtube.com/@bassantstips397",
  youtubeChannelId: "UCTkMk3dw6uR9Q7HOaT2-rOQ",
  linkedin: "https://www.linkedin.com/in/basantmohamed/",
  facebook: "https://www.facebook.com/profile.php?id=100083680021059",
  udemy: "https://www.udemy.com/course/object-oriented-programming-solid-principles/",
};

/** Absolute URL for a locale-prefixed path, e.g. url("ar", "/courses"). */
export function url(locale: string, path = "") {
  return `${siteUrl}/${locale}${path === "/" ? "" : path}`;
}

/** hreflang alternates for a path that exists in both languages. */
export function alternates(locale: string, path = "") {
  return {
    canonical: url(locale, path),
    languages: {
      ar: url("ar", path),
      en: url("en", path),
      "x-default": url("ar", path),
    },
  };
}
