import type { Metadata } from "next";
import Location from "@/components/home/Location";
import FAQ from "@/components/home/FAQ";
import Hero from "@/components/home/Hero";
import AvailabilityPanel from "@/components/forms/AvailabilityPanel";
import ApartmentsPreview from "@/components/home/ApartmentsPreview";
import TheStay from "@/components/home/TheStay";
import OffersPreview from "@/components/home/OffersPreview";
import VictoriaFallsExtras from "@/components/home/VictoriaFallsExtras";
import Proof from "@/components/home/Proof";
import FinalCTA from "@/components/home/FinalCTA";
import { Container } from "@/components/ui/Editorial";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/lib/seo-config";

export const metadata: Metadata = pageMetadata(
  PAGE_SEO.home.title,
  PAGE_SEO.home.description,
  PAGE_SEO.home.path,
  { absoluteTitle: PAGE_SEO.home.absoluteTitle },
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="availability-band" aria-label="Have dates in mind">
        <Container>
          <div className="availability-band-header">
            <p className="eyebrow">Have dates already?</p>
            <p className="form-note">
              Enter your arrival, departure and guests to carry them straight into
              your enquiry.
            </p>
          </div>
          <AvailabilityPanel />
        </Container>
      </section>
      <ApartmentsPreview />
      <TheStay
        eyebrow="Families, friends & small groups"
        heading="Family-Friendly Accommodation With Space for Everyone"
        showFamilyLink
      />
      <OffersPreview />
      <Location />
      <VictoriaFallsExtras />
      <Proof />
      <FAQ compact />
      <FinalCTA />
    </>
  );
}
