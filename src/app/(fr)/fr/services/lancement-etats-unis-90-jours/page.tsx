import { LaunchPage } from "@/components/pages/LaunchPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "launch");

export default function Page() {
  return <LaunchPage locale="fr" />;
}
