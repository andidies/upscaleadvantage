import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "privacy");

export default function Page() {
  return <PrivacyPage locale="fr" />;
}
