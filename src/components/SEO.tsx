import { Helmet } from "react-helmet-async";
import {
  SITE_URL, SITE_NAME, PERSON_ID, WEBSITE_ID, defaultTitle, defaultDescription,
  profileImage, profileImageAlt, fullName, buildPersonJsonLd, buildWebSiteJsonLd,
  type PageSeoProps,
} from "@/lib/seo";

export default function SEO({
  title = defaultTitle,
  description = defaultDescription,
  path = "/",
  jsonLd,
}: PageSeoProps) {
  const canonical = `${SITE_URL}${path}`;
  const extra = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonJsonLd(),
      buildWebSiteJsonLd(),
      {
        "@type": path === "/about" ? "ProfilePage" : path === "/projects" ? "CollectionPage" : "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        ...(path === "/about" || path === "/" ? { mainEntity: { "@id": PERSON_ID } } : {}),
        ...(path === "/projects" ? { mainEntity: { "@id": `${SITE_URL}/projects#project-list` } } : {}),
        inLanguage: "en",
      },
      ...extra,
    ],
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={fullName} />
      <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={path === "/about" ? "profile" : "website"} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:image" content={profileImage} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="768" />
      <meta property="og:image:height" content="1365" />
      <meta property="og:image:alt" content={profileImageAlt} />
      <meta property="og:locale" content="en_PK" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={profileImage} />
      <meta name="twitter:image:alt" content={profileImageAlt} />
      <script type="application/ld+json">{JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
    </Helmet>
  );
}
