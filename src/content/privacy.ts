import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

/**
 * Privacy policy text. German is the legally relevant version; the English
 * text is a translation. Not legal advice: review whenever hosting changes.
 *
 * Paragraph strings may contain {email}, {github} and {linkedin}; the page
 * turns them into links.
 */
export type PrivacySection = { heading: string; body: string[] };

export type PrivacyPolicy = {
  title: string;
  /** The title as set on the page, with soft hyphens (­) where a long word may break. */
  heading?: string;
  intro: string;
  updated: string;
  sections: PrivacySection[];
};

const { name } = site.owner;

export const privacy: Record<Locale, PrivacyPolicy> = {
  de: {
    title: "Datenschutzerklärung",
    heading: "Datenschutz­erklärung",
    intro:
      "Diese Website ist eine persönliche Portfolio-Seite. Sie setzt keine Cookies, verwendet kein Tracking und keine Analyse-Tools und bindet keine Inhalte von Drittanbietern ein.",
    updated: "Stand: November 2026",
    sections: [
      {
        heading: "Verantwortlicher",
        body: [`${name}`, "E-Mail: {email}"],
      },
      {
        heading: "Server-Logfiles",
        body: [
          "Beim Aufruf der Website verarbeitet der Webserver automatisch technische Daten, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer, Browser und Betriebssystem (User-Agent) sowie den Statuscode der Antwort.",
          "Diese Daten werden nur benötigt, um die Website auszuliefern und ihre Sicherheit zu gewährleisten, etwa um Angriffe zu erkennen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt im sicheren und stabilen Betrieb der Website. Die Logfiles werden nach spätestens 14 Tagen gelöscht.",
        ],
      },
      {
        heading: "Cloudflare",
        body: [
          "Die Website wird über das Netzwerk von Cloudflare ausgeliefert (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA). Cloudflare leitet die Anfragen an den Webserver weiter und schützt ihn vor Angriffen. Dabei verarbeitet Cloudflare die oben genannten technischen Daten, insbesondere Ihre IP-Adresse.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt in einer sicheren und schnellen Auslieferung. Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert, das ein angemessenes Datenschutzniveau für Übermittlungen in die USA sicherstellt. Zur Abwehr von Angriffen kann Cloudflare technisch notwendige Cookies setzen. Details: https://www.cloudflare.com/de-de/privacypolicy/",
        ],
      },
      {
        heading: "Schriftarten",
        body: [
          "Alle Schriftarten werden von diesem Server geladen. Es findet keine Verbindung zu Google Fonts oder anderen Schriftanbietern statt.",
        ],
      },
      {
        heading: "Externe Links",
        body: [
          "Die Website verlinkt auf GitHub ({github}) und LinkedIn ({linkedin}). Erst wenn Sie einen dieser Links anklicken, werden Daten an den jeweiligen Anbieter übertragen; dort gelten dessen Datenschutzbestimmungen.",
        ],
      },
      {
        heading: "Hell- und Dunkelmodus",
        body: [
          "Wenn Sie den Schalter für den hellen oder dunklen Modus benutzen, speichert Ihr Browser diese Wahl im lokalen Speicher (localStorage). Die Einstellung bleibt auf Ihrem Gerät und wird nicht an den Server übertragen. Sie ist für die von Ihnen gewünschte Darstellung technisch erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können sie jederzeit in den Browsereinstellungen löschen.",
        ],
      },
      {
        heading: "Ihre Rechte",
        body: [
          "Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen die Verarbeitung (Art. 21). Wenden Sie sich dafür an die oben genannte E-Mail-Adresse.",
          "Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO).",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    intro:
      "This website is a personal portfolio. It sets no cookies, uses no tracking or analytics, and embeds no third-party content. The German version of this policy is the legally binding one.",
    updated: "Last updated: November 2026",
    sections: [
      {
        heading: "Controller",
        body: [`${name}`, "Email: {email}"],
      },
      {
        heading: "Server log files",
        body: [
          "When you visit this website, the web server automatically processes technical data that your browser sends: IP address, date and time, the requested page, referrer, browser and operating system (user agent), and the response status code.",
          "This data is only needed to deliver the website and keep it secure, for example to detect attacks. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is the secure and stable operation of the website. Log files are deleted after 14 days at the latest.",
        ],
      },
      {
        heading: "Cloudflare",
        body: [
          "The website is delivered through the Cloudflare network (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA). Cloudflare forwards requests to the web server and protects it from attacks. In doing so, Cloudflare processes the technical data listed above, in particular your IP address.",
          "The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is secure and fast delivery. Cloudflare is certified under the EU-US Data Privacy Framework, which ensures an adequate level of data protection for transfers to the USA. To fend off attacks, Cloudflare may set technically necessary cookies. Details: https://www.cloudflare.com/privacypolicy/",
        ],
      },
      {
        heading: "Fonts",
        body: [
          "All fonts are loaded from this server. No connection is made to Google Fonts or any other font provider.",
        ],
      },
      {
        heading: "External links",
        body: [
          "The website links to GitHub ({github}) and LinkedIn ({linkedin}). Data is only sent to these providers when you click one of these links; their privacy policies apply there.",
        ],
      },
      {
        heading: "Light and dark mode",
        body: [
          "When you use the light/dark mode switch, your browser stores that choice in local storage (localStorage). The setting stays on your device and is never sent to the server. It is technically necessary for the display you asked for (Section 25(2) no. 2 TDDDG). You can delete it in your browser settings at any time.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and objection to processing (Art. 21). Contact the email address above to exercise them.",
          "You can also lodge a complaint with a data protection supervisory authority (Art. 77 GDPR).",
        ],
      },
    ],
  },
};
