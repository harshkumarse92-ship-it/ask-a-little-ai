import type { MetadataRoute } from "next";
import { getLessonHref, lessons } from "@/lessons/lessons";
import { SITE_URL } from "@/site";

// The site is exported as plain files, so build this once.
export const dynamic = "force-static";

/** Lists every page, so search engines and AI tools can find them all. */
const sitemap = (): MetadataRoute.Sitemap =>
  ["/", "/answers", ...lessons.map(({ slug }) => getLessonHref(slug))].map(
    (path) => ({ url: `${SITE_URL}${path}` }),
  );

export default sitemap;
