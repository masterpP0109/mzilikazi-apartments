import WhereToStay from "@/components/ui/WhereToStay";
import ApartmentComparison from "@/components/ui/ApartmentComparison";
import { Container, PageIntro, TextLink } from "@/components/ui/Editorial";
import {
  publishedAccommodations,
  accommodationPreviews,
  propertyPhotos,
} from "@/lib/property";
import {
  AccommodationCard,
  AccommodationFallback,
} from "@/components/ui/AccommodationCard";
import FinalCTA from "@/components/home/FinalCTA";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/lib/seo-config";
import { NIGHTLY_RATE_LABEL } from "@/lib/constants";

export const metadata = pageMetadata(
  PAGE_SEO.apartments.title,
  PAGE_SEO.apartments.description,
  PAGE_SEO.apartments.path,
);

export default function ApartmentsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Stay with us · Victoria Falls"
        title="Victoria Falls Holiday Apartments"
        media={propertyPhotos.exteriorVeranda}
        mediaRatio="wide"
      >
        <p>
          Three private two-bedroom self-catering apartments sleeping up to four
          guests each — with full kitchens, air conditioning, Wi-Fi, and
          on-site parking at {NIGHTLY_RATE_LABEL} per night.
        </p>
        <div className="actions" style={{ marginTop: 18 }}>
          <TextLink href="/offers">View accommodation specials</TextLink>
          <TextLink href="/family-group-accommodation-victoria-falls">
            Family &amp; group stays
          </TextLink>
        </div>
      </PageIntro>
      <section
        id="rooms"
        className="section"
        tabIndex={-1}
        aria-label="Accommodation options"
      >
        <Container>
          {publishedAccommodations.length ? (
            <div className="accommodation-list property-accommodation-list">
              {publishedAccommodations.map((a, index) => (
                <AccommodationCard
                  key={a.slug}
                  apartment={a}
                  propertyPreview={
                    accommodationPreviews[index % accommodationPreviews.length]
                  }
                />
              ))}
            </div>
          ) : (
            <AccommodationFallback />
          )}
          <ApartmentComparison />
        </Container>
      </section>
      <WhereToStay showOptions={false} />
      <FinalCTA />
    </>
  );
}
