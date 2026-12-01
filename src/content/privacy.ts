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
    updated: "Stand: Dezember 2026",
    sections: [
      {
        heading: "Verantwortlicher",
        body: [`${name}`, "E-Mail: {email}"],
      },
      {
        heading: "Hosting und Zugriffsdaten",
        body: [
          "Die Website läuft auf einem eigenen Server in Deutschland. Beim Aufruf verarbeitet der Webserver die technischen Daten, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer sowie Browser und Betriebssystem (User-Agent).",
          "Diese Daten werden nur verwendet, um die angeforderte Seite auszuliefern. Der Webserver führt keine Zugriffsprotokolle (Logfiles) und speichert die Daten nicht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt in der Auslieferung und im sicheren Betrieb der Website. Die Bereitstellung der Daten ist weder gesetzlich noch vertraglich vorgeschrieben, ohne sie kann die Website aber nicht angezeigt werden.",
        ],
      },
      {
        heading: "Cloudflare",
        body: [
          "Die Website wird über das Netzwerk von Cloudflare ausgeliefert (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA). Cloudflare nimmt die Anfragen entgegen, leitet sie verschlüsselt an den Webserver weiter und schützt ihn vor Angriffen. Dabei verarbeitet Cloudflare die oben genannten Zugriffsdaten, insbesondere Ihre IP-Adresse.",
          "Cloudflare verarbeitet die Daten als Auftragsverarbeiter auf Grundlage eines Vertrags zur Auftragsverarbeitung (Art. 28 DSGVO). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt in einer sicheren und schnellen Auslieferung. Für Übermittlungen in die USA ist Cloudflare nach dem EU-US Data Privacy Framework zertifiziert (Angemessenheitsbeschluss, Art. 45 DSGVO); zusätzlich enthält der Vertrag die EU-Standardvertragsklauseln (Art. 46 DSGVO).",
          "Wie lange Cloudflare die Daten speichert, richtet sich nach den Bestimmungen von Cloudflare. Zur Abwehr von Angriffen kann Cloudflare technisch notwendige Cookies setzen (§ 25 Abs. 2 Nr. 2 TDDDG). Details: https://www.cloudflare.com/de-de/privacypolicy/",
        ],
      },
      {
        heading: "Kontakt per E-Mail",
        body: [
          "Wenn Sie per E-Mail Kontakt aufnehmen, werden Ihre Angaben (E-Mail-Adresse, gegebenenfalls Name und der Inhalt Ihrer Nachricht) verarbeitet, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; geht es um einen Vertrag oder dessen Anbahnung, Art. 6 Abs. 1 lit. b DSGVO.",
          "Das Postfach wird bei Gmail geführt. Ihre Nachricht wird daher auch auf Servern von Google verarbeitet (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Dabei können Daten in die USA übermittelt werden; Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert. Die Nachrichten werden gelöscht, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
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
          "Die Website verlinkt auf GitHub ({github}), auch für Quellcode und Downloads, und auf LinkedIn ({linkedin}). Erst wenn Sie einen dieser Links anklicken, werden Daten an den jeweiligen Anbieter übertragen; dort gelten dessen Datenschutzbestimmungen.",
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
          "Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Wenden Sie sich dafür an die oben genannte E-Mail-Adresse.",
          "Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO).",
          "Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.",
        ],
      },
      {
        heading: "Widerspruchsrecht (Art. 21 DSGVO)",
        body: [
          "Soweit Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeitet werden, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen diese Verarbeitung einlegen. Die Daten werden dann nicht mehr verarbeitet, es sei denn, es bestehen zwingende schutzwürdige Gründe, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.",
          "Eine formlose Nachricht an die oben genannte E-Mail-Adresse genügt.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    intro:
      "This website is a personal portfolio. It sets no cookies, uses no tracking or analytics, and embeds no third-party content. The German version of this policy is the legally binding one.",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "Controller",
        body: [`${name}`, "Email: {email}"],
      },
      {
        heading: "Hosting and access data",
        body: [
          "The website runs on its own server in Germany. When you visit it, the web server processes the technical data that your browser sends: IP address, date and time, the requested page, referrer, and browser and operating system (user agent).",
          "This data is only used to deliver the requested page. The web server keeps no access logs and does not store the data. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is delivering the website and operating it securely. You are not required by law or contract to provide this data, but without it the website cannot be displayed.",
        ],
      },
      {
        heading: "Cloudflare",
        body: [
          "The website is delivered through the Cloudflare network (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA). Cloudflare receives the requests, forwards them to the web server over an encrypted connection and protects it from attacks. In doing so, Cloudflare processes the access data listed above, in particular your IP address.",
          "Cloudflare processes the data as a processor under a data processing agreement (Art. 28 GDPR). The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is secure and fast delivery. For transfers to the USA, Cloudflare is certified under the EU-US Data Privacy Framework (adequacy decision, Art. 45 GDPR); the agreement also contains the EU Standard Contractual Clauses (Art. 46 GDPR).",
          "How long Cloudflare stores the data is governed by Cloudflare's own terms. To fend off attacks, Cloudflare may set technically necessary cookies (Section 25(2) no. 2 TDDDG). Details: https://www.cloudflare.com/privacypolicy/",
        ],
      },
      {
        heading: "Contact by email",
        body: [
          "If you get in touch by email, your details (email address, your name if given, and the content of your message) are processed to answer your request. The legal basis is Art. 6(1)(f) GDPR; where your request concerns a contract or steps before one, Art. 6(1)(b) GDPR.",
          "The mailbox is hosted with Gmail, so your message is also processed on Google's servers (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland). Data may be transferred to the USA in the process; Google LLC is certified under the EU-US Data Privacy Framework. Messages are deleted once they are no longer needed to handle your request, unless statutory retention obligations apply.",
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
          "The website links to GitHub ({github}), including for source code and downloads, and to LinkedIn ({linkedin}). Data is only sent to these providers when you click one of these links; their privacy policies apply there.",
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
          "You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18) and data portability (Art. 20). Contact the email address above to exercise them.",
          "You can also lodge a complaint with a data protection supervisory authority (Art. 77 GDPR).",
          "No automated decision-making, including profiling (Art. 22 GDPR), takes place.",
        ],
      },
      {
        heading: "Right to object (Art. 21 GDPR)",
        body: [
          "Where data is processed on the basis of Art. 6(1)(f) GDPR, you may object to this processing at any time on grounds relating to your particular situation. The data will then no longer be processed, unless there are compelling legitimate grounds for the processing which override your interests, rights and freedoms, or the processing serves the establishment, exercise or defence of legal claims.",
          "An informal message to the email address above is enough.",
        ],
      },
    ],
  },
};
