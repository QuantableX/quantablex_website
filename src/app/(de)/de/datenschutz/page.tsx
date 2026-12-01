import { PrivacyPage } from "@/components/privacy-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("de", "privacy");

export default function Page() {
  return <PrivacyPage />;
}
