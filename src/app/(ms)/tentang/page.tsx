import { ComingSoonView } from "@/views/coming-soon";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ms", "about");

export default function Page() {
  return <ComingSoonView locale="ms" />;
}
