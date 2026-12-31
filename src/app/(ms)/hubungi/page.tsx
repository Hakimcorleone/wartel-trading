import { ComingSoonView } from "@/views/coming-soon";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ms", "contact");

export default function Page() {
  return <ComingSoonView locale="ms" />;
}
