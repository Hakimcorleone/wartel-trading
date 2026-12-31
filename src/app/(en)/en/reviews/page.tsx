import { ComingSoonView } from "@/views/coming-soon";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "reviews");

export default function Page() {
  return <ComingSoonView locale="en" />;
}
