import type { Metadata } from "next";

export const SITE_NAME = "Ask a Little AI";

/** Where the live site is. Update this if the site moves. */
export const SITE_URL =
  "https://harshkumarse92-ship-it.github.io/ask-a-little-ai";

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
    },
  };
};
