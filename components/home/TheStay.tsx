import WhereToStay from "@/components/ui/WhereToStay";

export default function TheStay({
  eyebrow,
  heading,
  showFamilyLink,
}: {
  eyebrow?: string;
  heading?: string;
  showFamilyLink?: boolean;
} = {}) {
  return (
    <WhereToStay
      eyebrow={eyebrow}
      heading={heading}
      showFamilyLink={showFamilyLink}
    />
  );
}
