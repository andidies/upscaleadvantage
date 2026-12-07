import { LaunchPage } from "@/components/pages/LaunchPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "launch");

export default function Page() {
  return <LaunchPage locale="en" />;
}
