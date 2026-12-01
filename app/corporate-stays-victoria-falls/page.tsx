import StayAudience from "@/components/ui/StayAudience";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/lib/seo-config";
export const metadata = pageMetadata(
  PAGE_SEO.corporate.title,
  PAGE_SEO.corporate.description,
  PAGE_SEO.corporate.path,
);
export default function Page() {
  return <StayAudience kind="work" />;
}
