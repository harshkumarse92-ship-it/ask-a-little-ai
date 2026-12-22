import { answers } from "@/lessons/answers";
import { getLessonHref, type Lesson } from "@/lessons/lessons";
import { SITE_NAME, SITE_URL } from "@/site";

type LessonDetailsProps = { lesson: Lesson };

/** Facts about a lesson that search engines and AI tools can read. Not shown on screen. */
export const LessonDetails = ({
  lesson: { slug, title },
}: LessonDetailsProps) => {
  const details = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: title,
    description: answers[slug].shortAnswer,
    url: `${SITE_URL}${getLessonHref(slug)}`,
    learningResourceType: "Game",
    educationalLevel: "Beginner",
    timeRequired: "PT3M",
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
