import { AboutPage } from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "about");

export default function Page() {
  return <AboutPage locale="fr" />;
}
