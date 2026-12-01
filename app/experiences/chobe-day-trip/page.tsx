import ExperienceDetail from "@/components/ui/ExperienceDetail";
import { pageMetadata } from "@/lib/seo";
import { EXPERIENCE_SEO } from "@/lib/seo-config";
const seo = EXPERIENCE_SEO["chobe-day-trip"];
export const metadata = pageMetadata(seo.title, seo.description, seo.path);
export default function Page() {
  return <ExperienceDetail slug="chobe-day-trip" />;
}
