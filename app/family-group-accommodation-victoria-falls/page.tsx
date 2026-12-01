import StayAudience from "@/components/ui/StayAudience";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/lib/seo-config";
export const metadata = pageMetadata(
  PAGE_SEO.family.title,
  PAGE_SEO.family.description,
  PAGE_SEO.family.path,
);
export default function Page() {
  return <StayAudience kind="family" />;
}
