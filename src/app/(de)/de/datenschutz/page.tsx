import { PrivacyPage } from "@/components/privacy-page";
import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("de", "privacy", { title: privacy.de.title });

export default function Page() {
  return <PrivacyPage locale="de" />;
}
