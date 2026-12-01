import { PrivacyPage } from "@/components/privacy-page";
import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "privacy", { title: privacy.en.title });

export default function Page() {
  return <PrivacyPage locale="en" />;
}
