import { answers } from "@/lessons/answers";
import { getLessonHref, getLessonTitle, type LessonSlug } from "@/lessons/lessons";
import { SITE_NAME, SITE_URL } from "@/site";

type LessonDetailsProps = { slug: LessonSlug };

/** Facts about a lesson that search engines and AI tools can read. Not shown on screen. */
export const LessonDetails = ({ slug }: LessonDetailsProps) => {
  const details = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: getLessonTitle(slug),
    description: answers[slug].shortAnswer,
    url: `${SITE_URL}${getLessonHref(slug)}`,
    learningResourceType: "Game",
    educationalLevel: "Beginner",
    timeRequired: "PT2M",
    inLanguage: "en",
    isAccessibleForFree: true,
    license: "https://opensource.org/license/mit",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the text can never close the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(details).replace(/</g, "\\u003c"),
      }}
    />
  );
};
