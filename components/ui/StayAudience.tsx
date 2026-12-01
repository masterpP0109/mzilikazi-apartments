import { PageIntro, Container, Eyebrow, TextLink } from "./Editorial";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { propertyPhotos } from "@/lib/property";
import { NIGHTLY_RATE_LABEL } from "@/lib/constants";
export default function StayAudience({ kind }: { kind: "family" | "work" }) {
  const family = kind === "family";
  return (
    <>
      <PageIntro
        eyebrow={family ? "Families & groups" : "Corporate & extended stays"}
        title={
          family
            ? "Family & Group Accommodation in Victoria Falls"
            : "Corporate & Extended-Stay Apartments in Victoria Falls"
        }
        media={family ? propertyPhotos.familyLiving : propertyPhotos.loungeCorner}
      >
        <p>
          {family
            ? `Private two-bedroom self-catering suites for up to four guests at ${NIGHTLY_RATE_LABEL} per night — giving families and friends room to relax together.`
            : `Furnished two-bedroom apartments at ${NIGHTLY_RATE_LABEL} per night with Wi-Fi, full kitchens, washing machines, and cleaner service for business travel and weekly stays.`}
        </p>
      </PageIntro>
      <section className="section">
        <Container>
          <div className="contact-layout">
            <div>
              <Eyebrow>A stay that fits</Eyebrow>
              <h2>
                {family
                  ? "Two-bedroom holiday apartments for families and groups."
                  : "Short-term furnished apartments for work and weekly stays."}
              </h2>
              <p style={{ marginTop: 24 }}>
                {family
                  ? "Share the number of adults and children, your preferred sleeping arrangements and any practical requirements. Ask for the available layouts and facilities for your dates."
                  : "Include your dates, number of guests and any workspace, connectivity or invoicing requirements. Ask for confirmation of the facilities and arrangements you need before booking."}
              </p>
              <div className="actions">
                <TextLink
                  href={
                    family ? "/plan?traveller=Family" : "/plan?traveller=Work"
                  }
                >
                  Plan the days around your stay
                </TextLink>
                <TextLink href="/apartments#compare">
                  Compare accommodation
                </TextLink>
                <TextLink href="/offers">View specials &amp; extended stays</TextLink>
                <TextLink href="/transfers">Airport transfers</TextLink>
              </div>
            </div>
            <EnquiryForm
              defaultPreference={
                family ? "Family or group stay" : "Work or conference stay"
              }
            />
          </div>
        </Container>
      </section>
    </>
  );
}
