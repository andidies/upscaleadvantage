import { ServicesPage } from "@/components/pages/ServicesPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "services");

export default function Page() {
  return <ServicesPage locale="fr" />;
}
