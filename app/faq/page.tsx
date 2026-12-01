import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import { PageIntro, TextLink } from "@/components/ui/Editorial";
import { propertyPhotos } from "@/lib/property";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/lib/seo-config";
export const metadata = pageMetadata(
  PAGE_SEO.faq.title,
  PAGE_SEO.faq.description,
  PAGE_SEO.faq.path,
);
export default function FAQPage() {
  return (
    <>
      <PageIntro
        eyebrow="Good to know"
        title="Victoria Falls Self-Catering Apartment FAQs"
        media={propertyPhotos.lounge}
      >
        <p>
          Practical answers about arrival, check-in, self-catering facilities,
          rates and planning your time in Victoria Falls.
        </p>
        <div className="actions" style={{ marginTop: 18 }}>
          <TextLink href="/apartments">Compare our three apartments</TextLink>
          <TextLink href="/offers">View accommodation specials</TextLink>
        </div>
      </PageIntro>
      <FAQ />
      <FinalCTA />
    </>
  );
}
