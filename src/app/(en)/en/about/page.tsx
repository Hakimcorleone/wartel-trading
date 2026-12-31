import { ComingSoonView } from "@/views/coming-soon";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "about");

export default function Page() {
  return <ComingSoonView locale="en" />;
}
