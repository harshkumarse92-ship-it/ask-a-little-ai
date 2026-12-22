import type { Metadata } from "next";

export const SITE_NAME = "Ask a Little AI";

/** Where the live site is. Update this if the site moves. */
export const SITE_URL =
  "https://harshkumarse92-ship-it.github.io/ask-a-little-ai";

/** Where the code is. */
export const REPOSITORY_URL =
  "https://github.com/harshkumarse92-ship-it/ask-a-little-ai";

/** Shown when someone shares a link. Lives in public/. */
const SOCIAL_IMAGE = {
  url: `${SITE_URL}/social-preview.png`,
  width: 1200,
  height: 630,
  alt: "Ask a Little AI. Learn how AI works, one small game at a time.",
};

type PageDetails = {
  /** Leave out the site name; it is added here. */
  title: string;
  description: string;
  /** Starts with a slash. "/" is the homepage. */
  path: string;
};

/** Tells search engines, AI tools and link previews what a page is about. */
export const getPageMetadata = ({
  title,
  description,
  path,
}: PageDetails): Metadata => {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en",
      images: [SOCIAL_IMAGE],
    },
    twitter: { card: "summary_large_image" },
  };
};
