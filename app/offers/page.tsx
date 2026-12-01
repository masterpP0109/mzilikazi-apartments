import Link from "next/link";
import {
  Container,
  Eyebrow,
  ImageFrame,
  PageIntro,
  TextLink,
} from "@/components/ui/Editorial";
import FinalCTA from "@/components/home/FinalCTA";
import { NIGHTLY_RATE_LABEL } from "@/lib/constants";
import { ACCOMMODATION_OFFERS, DECEMBER_SPECIAL } from "@/lib/offers";
import { propertyPhotos, publishedAccommodations } from "@/lib/property";
import { PAGE_SEO } from "@/lib/seo-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  PAGE_SEO.offers.title,
  PAGE_SEO.offers.description,
  PAGE_SEO.offers.path,
  { absoluteTitle: PAGE_SEO.offers.absoluteTitle },
);

export default function OffersPage() {
  return (
    <>
      <PageIntro
        eyebrow="Offers & Extended Stays · Victoria Falls"
        title="Victoria Falls Accommodation Specials & Holiday Packages"
        media={propertyPhotos.exteriorVeranda}
        mediaRatio="wide"
        actions={
          <div className="actions">
            <Link
              className="button button-primary"
              href="/offers/december-accommodation-special"
            >
              View December Special
            </Link>
            <Link className="button button-secondary" href="/contact?source=/offers">
              Enquire Directly
            </Link>
          </div>
        }
      >
        <p>
          Private two-bedroom self-catering accommodation from{" "}
          <strong>{NIGHTLY_RATE_LABEL} per apartment per night</strong> for up
          to four guests. Explore seasonal availability, multi-night stays, and
          optional airport transfer arrangements.
        </p>
      </PageIntro>

      <section className="section stone" aria-labelledby="december-highlight-title">
        <Container>
          <div className="editorial-split">
            <div>
              <Eyebrow>Featured seasonal campaign</Eyebrow>
              <h2 id="december-highlight-title">
                December Accommodation Specials in Victoria Falls.
              </h2>
              <p style={{ marginTop: 18 }}>
                Planning a December holiday with family or friends? Book a
                private two-bedroom apartment from{" "}
                <strong>{DECEMBER_SPECIAL.approvedNightlyRate}</strong> for up
                to four guests — complete with a full kitchen, Wi-Fi, air
                conditioning, washing machine, and cleaner provided.
              </p>
              <p style={{ marginTop: 14 }}>
                Staying four nights or longer, or need Victoria Falls Airport
                (VFA) pickups? Tell us your dates and group size so our team can
                confirm current availability and tailored options directly.
              </p>
              <div className="actions" style={{ marginTop: 24 }}>
                <Link
                  className="button button-primary"
                  href="/offers/december-accommodation-special"
                >
                  Check December Availability
                </Link>
                <TextLink href="/apartments">Compare all three suites</TextLink>
              </div>
            </div>
            <div>
              <ImageFrame
                media={propertyPhotos.lounge}
                ratio="landscape"
                sizes="(max-width: 767px) 100vw, 520px"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="offers-grid-title">
        <Container>
          <div className="section-heading">
            <div>
              <Eyebrow>Ways to save &amp; plan</Eyebrow>
              <h2 id="offers-grid-title">
                Affordable self-catering stays for families, groups &amp; longer
                visits.
              </h2>
            </div>
            <TextLink href="/apartments">Explore Apartments</TextLink>
          </div>

          <div className="two-card-grid">
            {ACCOMMODATION_OFFERS.map((offer) => (
              <article
                key={offer.id}
                className="accommodation-card accommodation-card-compact"
              >
                <div className="accommodation-card-body">
                  <p className="eyebrow" style={{ marginBottom: 8 }}>
                    {offer.badge}
                  </p>
                  <h3>{offer.title}</h3>
                  <p className="accommodation-card-summary">{offer.summary}</p>
                  <p className="accommodation-card-price">
                    <strong>{offer.rateNote}</strong>
                  </p>
                  <ul className="amenity-grid" style={{ marginTop: 12 }}>
                    {offer.highlights.map((item) => (
                      <li key={item}>
                        <span aria-hidden="true">—</span> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="actions two-card-actions" style={{ marginTop: 18 }}>
                    <Link className="button button-primary" href={offer.ctaHref}>
                      {offer.ctaLabel}
                    </Link>
                    <TextLink href={offer.secondaryHref}>
                      {offer.secondaryLabel}
                    </TextLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section stone" aria-labelledby="suites-in-offers-title">
        <Container>
          <div className="section-heading">
            <div>
              <Eyebrow>Included across all three apartments</Eyebrow>
              <h2 id="suites-in-offers-title">
                Choose the two-bedroom suite that fits your group.
              </h2>
            </div>
            <TextLink href="/transfers">Airport &amp; local transfers</TextLink>
          </div>
          <div className="actions">
            {publishedAccommodations.map((suite) => (
              <TextLink key={suite.slug} href={`/apartments/${suite.slug}`}>
                {suite.name} ({NIGHTLY_RATE_LABEL}/night)
              </TextLink>
            ))}
            <TextLink href="/victoria-falls/budget">
              Holiday cost guide
            </TextLink>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
