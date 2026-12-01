import Link from "next/link";
import { Container, Eyebrow, ImageFrame, TextLink } from "@/components/ui/Editorial";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { NIGHTLY_RATE_LABEL } from "@/lib/constants";
import { propertyPhotos } from "@/lib/property";

export default function OffersPreview() {
  return (
    <section
      className="section"
      id="offers"
      aria-labelledby="offers-section-title"
    >
      <Container>
        <div className="extras-shell">
          <ScrollReveal>
            <div className="section-heading">
              <div>
                <Eyebrow>Specials &amp; Extended Stays</Eyebrow>
                <h2 id="offers-section-title">
                  Stay Longer With Our Accommodation Specials
                </h2>
              </div>
              <TextLink href="/offers">View All Specials</TextLink>
            </div>
            <p className="intro-copy">
              Each private two-bedroom apartment is {NIGHTLY_RATE_LABEL} per
              night for up to four guests — with direct options for December
              holidays, multi-night stays, and airport transfers.
            </p>
          </ScrollReveal>

          <div className="two-card-grid">
            <article className="accommodation-card accommodation-card-compact">
              <ImageFrame
                media={propertyPhotos.exteriorFacade}
                ratio="landscape"
                sizes="(max-width: 639px) 92vw, 480px"
              />
              <div className="accommodation-card-body">
                <h3>December accommodation specials</h3>
                <p className="accommodation-card-summary">
                  Book a private two-bedroom holiday apartment for your
                  December Victoria Falls trip from {NIGHTLY_RATE_LABEL} per
                  night for up to four guests.
                </p>
                <div className="actions two-card-actions">
                  <Link
                    className="button button-secondary"
                    href="/offers/december-accommodation-special"
                  >
                    December Special
                  </Link>
                  <TextLink href="/victoria-falls/december-holiday-guide">
                    December planning guide
                  </TextLink>
                </div>
              </div>
            </article>

            <article className="accommodation-card accommodation-card-compact">
              <ImageFrame
                media={propertyPhotos.longStayKitchen}
                ratio="landscape"
                sizes="(max-width: 639px) 92vw, 480px"
              />
              <div className="accommodation-card-body">
                <h3>Extended stays &amp; Stay &amp; Ride transfers</h3>
                <p className="accommodation-card-summary">
                  Planning a four-night break, weekly stay, or business trip?
                  Enquire directly about longer-stay arrangements and airport
                  pickup packages.
                </p>
                <div className="actions two-card-actions">
                  <Link className="button button-secondary" href="/offers">
                    Explore Packages
                  </Link>
                  <TextLink href="/corporate-stays-victoria-falls">
                    Extended stays
                  </TextLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
