import { notFound } from "next/navigation";
import { guideArticles } from "@/lib/planning";
import { PageIntro, Container, TextLink } from "@/components/ui/Editorial";
import { propertyMedia } from "@/lib/property";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
export function generateStaticParams() {
  return guideArticles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = guideArticles.find((a) => a.slug === slug);
  return a
    ? pageMetadata(a.title, a.summary, "/victoria-falls/" + slug, {
        ogType: "article",
      })
    : { title: "Guide not found" };
}
export default async function GuideArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = guideArticles.find((a) => a.slug === slug);
  if (!a) notFound();
  const isDecember = slug === "december-holiday-guide";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.summary,
            url: SITE_URL + "/victoria-falls/" + a.slug,
            publisher: {
              "@type": "LodgingBusiness",
              name: SITE_NAME,
              url: SITE_URL,
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <PageIntro
        eyebrow={"Victoria Falls Guide · " + a.category}
        title={a.title}
        media={propertyMedia.destination}
      >
        <p>{a.summary}</p>
      </PageIntro>
      <section className="section">
        <Container>
          <article className="guide-article">
            {a.sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            {a.sources?.length && (
              <section>
                <h2>Useful sources</h2>
                <ul>
                  {a.sources.map((s) => (
                    <li key={s.href}>
                      <a className="text-link" href={s.href}>
                        {s.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <section className="guide-stay-links" aria-label="Accommodation and stay links">
              <h2>Stay at Mzilikazi Apartments</h2>
              <p>
                Looking for private two-bedroom self-catering accommodation in
                Victoria Falls? Explore our apartments, seasonal offers, and
                transfer arrangements for your trip.
              </p>
              <div className="actions">
                <TextLink href="/apartments">
                  Explore two-bedroom apartments
                </TextLink>
                <TextLink
                  href={
                    isDecember
                      ? "/offers/december-accommodation-special"
                      : "/offers"
                  }
                >
                  {isDecember
                    ? "December accommodation specials"
                    : "Accommodation specials & packages"}
                </TextLink>
                <TextLink href="/transfers">Airport transfers</TextLink>
                <TextLink href="/contact">Request availability</TextLink>
              </div>
            </section>
            <div className="actions">
              <TextLink href="/plan">Make this part of your trip</TextLink>
              <TextLink href="/victoria-falls#guide">
                Back to the guide
              </TextLink>
            </div>
          </article>
          <section className="guide-category">
            <h3>Keep planning</h3>
            <div className="guide-links">
              {guideArticles
                .filter((g) => g.slug !== slug && g.category === a.category)
                .slice(0, 3)
                .map((g) => (
                  <TextLink href={"/victoria-falls/" + g.slug} key={g.slug}>
                    {g.title}
                  </TextLink>
                ))}
            </div>
          </section>
        </Container>
      </section>
    </>
  );
}
