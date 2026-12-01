import { PageIntro, Container, TextLink } from "@/components/ui/Editorial";
import TheStay from "@/components/home/TheStay";
import LocalTeam from "@/components/home/LocalTeam";
import Proof from "@/components/home/Proof";
import { propertyPhotos } from "@/lib/property";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/lib/seo-config";
export const metadata = pageMetadata(
  PAGE_SEO.ourStory.title,
  PAGE_SEO.ourStory.description,
  PAGE_SEO.ourStory.path,
);
export default function OurStory() {
  return (
    <>
      <PageIntro
        eyebrow="Mzilikazi · Victoria Falls"
        title="About Mzilikazi Apartments Victoria Falls"
        media={propertyPhotos.exteriorEntrance}
        mediaRatio="wide"
      >
        <p>
          Mzilikazi Apartments was created for travellers who want a practical,
          comfortable base in Victoria Falls, with enough space to rest, cook,
          and plan the days around the Falls at their own pace.
        </p>
        <p>
          The name reflects the local heritage of the region, while the stay itself
          is shaped around warm, easy hospitality, genuinely useful local knowledge,
          and a home-like rhythm that feels personal rather than formal.
        </p>
        <div className="actions" style={{ marginTop: 18 }}>
          <TextLink href="/apartments">Explore our apartments</TextLink>
          <TextLink href="/offers">View accommodation specials</TextLink>
        </div>
      </PageIntro>
      <TheStay />
      <LocalTeam />
      <Proof />
      <section className="section">
        <Container>
          <div className="actions">
            <TextLink href="/transfers">Airport &amp; local transfers</TextLink>
            <TextLink href="/contact">Request availability</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
