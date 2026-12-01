import Link from "next/link";
import AvailabilityPanel from "@/components/forms/AvailabilityPanel";
import FinalCTA from "@/components/home/FinalCTA";
import {
  Container,
  Eyebrow,
  ImageFrame,
  PageIntro,
  TextLink,
} from "@/components/ui/Editorial";
import { NIGHTLY_RATE_LABEL, SITE_NAME, whatsappUrl } from "@/lib/constants";
import { DECEMBER_SPECIAL } from "@/lib/offers";
import { propertyPhotos, publishedAccommodations } from "@/lib/property";
import { PAGE_SEO } from "@/lib/seo-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  PAGE_SEO.decemberSpecial.title,
  PAGE_SEO.decemberSpecial.description,
  PAGE_SEO.decemberSpecial.path,
  { absoluteTitle: PAGE_SEO.decemberSpecial.absoluteTitle },
);

export default function DecemberAccommodationSpecialPage() {
  const whatsapp = whatsappUrl(
    `Hello ${SITE_NAME}, I saw your December Accommodation Specials page and would like to check December availability and rates.`,
  );

  return (
    <>
      <PageIntro
        eyebrow="December Holiday Accommodation · Victoria Falls"
        title={DECEMBER_SPECIAL.title}
        media={propertyPhotos.exteriorVeranda}
        mediaRatio="wide"
        actions={
          <div className="actions">
            <Link
              className="button button-primary"
              href={DECEMBER_SPECIAL.enquiryHref}
            >
              Check December Availability
            </Link>
            {whatsapp ? (
              <a
                className="button button-secondary"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Enquire on WhatsApp
              </a>
            ) : (
              <Link className="button button-secondary" href="/apartments">
                View All Apartments
              </Link>
            )}
          </div>
        }
      >
        <p>
          Stay in a private two-bedroom self-catering apartment in Victoria
          Falls from <strong>{DECEMBER_SPECIAL.approvedNightlyRate}</strong>{" "}
          for up to four guests — with full kitchen facilities, air
          conditioning, Wi-Fi, and secure on-site parking.
        </p>
      </PageIntro>

      <section className="section" aria-labelledby="december-offer-details-title">
        <Container>
          <div className="detail-layout">
            <div className="detail-content">
              <section>
                <Eyebrow>Approved accommodation rate</Eyebrow>
                <h2 id="december-offer-details-title">
                  Private two-bedroom comfort for December in Victoria Falls.
                </h2>
                <p style={{ marginTop: 16 }}>
                  Whether you are travelling with family, visiting with friends,
                  or planning a festive break near the Falls, our three
                  two-bedroom suites give up to four guests space to cook, rest,
                  and unwind together at{" "}
                  <strong>{DECEMBER_SPECIAL.approvedNightlyRate}</strong>.
                </p>
                {DECEMBER_SPECIAL.validityDates && (
                  <p className="form-note" style={{ marginTop: 12 }}>
                    Offer validity: {DECEMBER_SPECIAL.validityDates}
                  </p>
                )}
              </section>

              <section>
                <h2>What is included in your December stay</h2>
                <ul className="amenity-grid">
                  {DECEMBER_SPECIAL.highlights.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">—</span> {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2>Extended stays &amp; airport transfers</h2>
                <p>
                  {DECEMBER_SPECIAL.extendedStayOffer
                    ? DECEMBER_SPECIAL.extendedStayOffer
                    : `Staying four nights or longer this December? Share your arrival and departure dates to request availability, multi-night stay options, and Victoria Falls Airport (VFA) transfer arrangements alongside your apartment booking.`}
                </p>
                <div className="actions" style={{ marginTop: 18 }}>
                  <TextLink href="/transfers">
                    View Victoria Falls airport &amp; local transfers
                  </TextLink>
                  <TextLink href="/victoria-falls/december-holiday-guide">
                    Read our December holiday planning guide
                  </TextLink>
                </div>
              </section>

              <section>
                <h2>Our three two-bedroom suites</h2>
                <div className="two-card-grid" style={{ marginTop: 18 }}>
                  {publishedAccommodations.map((suite) => (
                    <article
                      key={suite.slug}
                      className="accommodation-card accommodation-card-compact"
                    >
                      {suite.gallery[0] && (
                        <ImageFrame
                          media={suite.gallery[0]}
                          ratio="landscape"
                          sizes="(max-width: 639px) 92vw, 360px"
                        />
                      )}
                      <div className="accommodation-card-body">
                        <h3>{suite.name}</h3>
                        <p className="accommodation-card-summary">
                          {suite.cardSummary ?? suite.description}
                        </p>
                        <p className="accommodation-card-price">
                          <strong>{NIGHTLY_RATE_LABEL} / night</strong>{" "}
                          <span>per apartment</span>
                        </p>
                        <div className="actions">
                          <Link
                            className="button button-secondary"
                            href={`/apartments/${suite.slug}`}
                          >
                            View Suite
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <aside
              className="detail-sidebar"
              aria-label="Check December availability"
            >
              <div className="suite-sidebar-summary">
                <p className="eyebrow">December rate</p>
                <p className="suite-sidebar-rate">
                  <strong>{NIGHTLY_RATE_LABEL}</strong>{" "}
                  <span>/ night per apartment</span>
                </p>
                <p className="form-note">
                  Up to 4 guests · Two-bedroom self-catering suite · Availability
                  and final total are confirmed personally before payment.
                </p>
              </div>
              <AvailabilityPanel preference="December Accommodation Special" />
              <div className="actions" style={{ marginTop: 16 }}>
                {whatsapp && (
                  <a
                    className="text-link"
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Enquire on WhatsApp →
                  </a>
                )}
                <TextLink href="/offers">View all accommodation specials</TextLink>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
