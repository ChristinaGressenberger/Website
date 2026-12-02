import type { ServicePage } from "@/lib/types";

/**
 * Seed / fallback content — a 1:1 copy of the former static pages.
 * Used whenever CRYSTALLIZE_TENANT_IDENTIFIER is not set or a document
 * cannot be fetched. Also serves as the source for populating Crystallize.
 */
export const seedServices: ServicePage[] = [
  {
    slug: "interior-design",
    kind: "portfolio",
    title: ["Interior", "Design"],
    tags: [
      { label: "RAUMGESTALTUNG & BERATUNG" },
      { label: "INTERIOR BRANDING" },
      { label: "WORKSHOPS" },
    ],
    heroImage: { src: "/assets/interior-design-hero.jpg", alt: "Interior Design" },
    lead: "So wie wir Räume gestalten, prägen sie unser Leben. Sie beeinflussen unser Wohlbefinden, unsere Gesundheit und unseren Alltag — und schaffen Raum für Erfolg, Zufriedenheit und persönliche Entwicklung.",
    body: `<p>Ein gutes Interior Design spiegelt die Menschen wider, die darin leben oder arbeiten. Es greift den Charakter eines Raumes auf, spielt mit seinem Charme und entwickelt daraus Lösungen, die schön, persönlich und praktisch sind.</p>
<p>Ob kleine Nische im Haus, einzelner Raum, gesamtes Wohnkonzept oder Interior Branding für dein Unternehmen – im Rahmen deiner budgetären Möglichkeiten finden wir heraus, was zu dir passt und du wirklich brauchst.</p>
<p>Manchmal reicht bereits ein Beratungsgespräch für konkrete Impulse, manchmal macht es aber Sinn bereits vor oder während des Hausbaus oder Umbaus als Sparringpartnerin zu begleiten – etwa bei der Optimierung eines Grundrisses, Lichtplanung, Materialauswahl, Küchenplanung oder gestalterischen Entscheidungen bis hin zum finalen Feinschliff.</p>
<p>Ergänzend biete ich Interior Design Workshops an, in denen ich Grundlagen der Raumgestaltung weitergebe und gemeinsam mit den TeilnehmerInnen persönliche Moodboards entwickle.</p>
<blockquote>„Atmosphäre entsteht nicht zufällig. Sie ist das Ergebnis durchdachter Gestaltung – und spürbar, wenn sich ein Raum vertraut anfühlt.“</blockquote>`,
    banner: { src: "/assets/interior-design-banner.jpg", alt: "Interior Design Detail" },
    galleryLeft: [
      { src: "/assets/interior-design-gallery-1.jpg", alt: "Interior Design Möbel" },
      { src: "/assets/interior-design-gallery-4.png", alt: "Interior Design Möbel" },
      { src: "/assets/interior-design-gallery-5.png", alt: "Interior Design Möbel" },
    ],
    galleryRight: [
      { src: "/assets/interior-design-gallery-2.jpg", alt: "Interior Design Materialauswahl" },
      { src: "/assets/interior-design-gallery-3.jpg", alt: "Interior Design Küche" },
      { src: "/assets/interior-design-gallery-6.png", alt: "Interior Design Küche" },
    ],
    card: {
      title: ["Interior", "Design."],
      image: { src: "/assets/interior-kitchen.jpg", alt: "Interior Design" },
    },
  },
  {
    slug: "marketing",
    kind: "portfolio",
    title: ["Marke-", "ting"],
    tags: [
      { label: "MARKENSTRATEGIE" },
      { label: "CORPORATE DESIGN" },
      { label: "MARKENKOMMUNIKATION" },
      { label: "PERSONAL BRANDING" },
    ],
    heroImage: { src: "/assets/marketing-hero.jpg", alt: "Marketing" },
    lead: "Eine starke Marke zeigt, wofür Menschen oder Unternehmen stehen, was sie besonders macht oder wohin sie sich entwickeln möchten.",
    body: `<p>Ich entwickle und schärfe Marken – gemeinsam mit Menschen, die klarer erkennen möchten, was sie oder ihr Unternehmen wirklich ausmacht: Stärken, Werte, Haltung und die ganz eigene Markenpersönlichkeit.</p>
<p>Eine starke Marke gibt Orientierung. Sie schafft Klarheit für zukünftige Entscheidungen, macht sichtbar, wofür du stehst, wohin du dich entwickeln möchtest und spricht genau jene Menschen an, die wirklich zu dir passen.</p>
<p>Diese Markenidentität können wir gemeinsam kreieren und weiterdenken – visuell im Rahmen einer unverwechselbaren Corporate Identity oder räumlich in der Gestaltung deiner Geschäftsräumlichkeiten. So wird deine Marke nicht nur sichtbar, sondern auch spürbar.</p>
<p>Marketing braucht dabei nicht immer ein Unternehmen. Manchmal beginnt es bei dir selbst: damit du besser verstehst, wo deine Stärken liegen, was dich besonders macht und wie du beruflich wachsen kannst.</p>
<blockquote>„Marke beginnt mit Klarheit – darüber, wer man ist, was man kann und wofür man wahrgenommen werden möchte.“</blockquote>`,
    galleryLeft: [],
    galleryRight: [],
    card: {
      title: ["Marke-", "ting."],
      image: { src: "/assets/marketing-portrait.jpg", alt: "Marketing" },
    },
  },
  {
    slug: "fine-art-painting",
    kind: "portfolio",
    title: ["Fine Art", "Painting"],
    tags: [
      { label: "AUFTRAGSARBEITEN" },
      { label: "AUSSTELLUNGEN" },
      { label: "„YOUR ART“", href: "/your-art/" },
      { label: "„BUSINESS ART“", href: "/business-art/" },
    ],
    heroImage: { src: "/assets/fine-art-hero.jpg", alt: "Fine Art Painting" },
    lead: "Kunst gibt Gefühlen, Gedanken und Geschichten eine Form. Sie schafft Raum für Ausdruck, Persönlichkeit und Verbindung – und macht sichtbar, was oft schwer in Worte zu fassen ist.",
    body: `<p>Seit meiner Kindheit male ich – auf großen Leinwänden und kleinen Formaten, farbenfroh oder reduziert, alleine oder manchmal mit kleinen oder großen helfenden Händen. Ich liebe die Freiheit im Tun: nicht zu wissen, was entsteht, zu experimentieren und zu kreieren. Und das Vertrauen, den Prozess wirken zu lassen.</p>
<p>Manchmal sucht sich ein Bild seinen Platz. Manchmal braucht ein Platz aber auch ein individuell dafür gestaltetes Bild. So entstehen freie Arbeiten ebenso wie persönliche Auftragswerke – Bilder, die Räume das gewisse Etwas geben, Geschichten erzählen und eine besondere Stimmung schaffen.</p>
<p>Mit meinem Konzept „YOUR ART“ kannst du sogar Teil deines eigenen Kunstwerkes werden. Mit bis zu fünf Personen jeden Alters male ich gemeinsam. Es braucht keine Vorkenntnisse, sondern nur Freude am Ausdruck und den richtigen Rahmen. Das Ergebnis ist eure Geschichte – übersetzt in ein Bild, das euch zuhause an einem besonderen Platz jeden Tag Freude bereiten darf.</p>
<p>Dieses Konzept biete ich auch für Unternehmensteams an, wo nicht nur das Malen sondern die Auseinandersetzung mit der Unternehmensidentität und der Entstehungsprozess im Mittelpunkt steht.</p>
<blockquote>„Wo Kunst einzieht, beginnt der Raum zu erzählen.“</blockquote>`,
    galleryLeft: [
      { src: "/assets/fine-art-gallery-1.jpg", alt: "Christina Gressenberger mit Gemälde" },
      { src: "/assets/fine-art-gallery-6.png", alt: "Strukturierte Malerei" },
      { src: "/assets/fine-art-gallery-9.jpg", alt: "Art Drop 1" },
      { src: "/assets/fine-art-gallery-10.jpg", alt: "Art Drop 2" },
    ],
    galleryRight: [
      { src: "/assets/fine-art-gallery-2.jpg", alt: "Farbenfrohe Malerei" },
      { src: "/assets/fine-art-gallery-4.png", alt: "Strukturierte Malerei" },
      { src: "/assets/fine-art-gallery-11.jpg", alt: "Art Drop 3" },
      { src: "/assets/fine-art-gallery-12.jpg", alt: "Art Drop 4" },
    ],
    card: {
      title: ["Fine Art", "Painting."],
      image: { src: "/assets/fine-art-painting.jpg", alt: "Fine Art Painting" },
    },
  },
  {
    slug: "basic-homestyling",
    kind: "workshop",
    title: ["Basic", "Home", "Styling"],
    tags: [],
    heroImage: { src: "/assets/interior-design-gallery-1.jpg", alt: "Basic Homestyling Workshop" },
    eyebrow: "Dein Zuhause. Dein Stil. Dein Gefühl",
    lead: "Nimm dir Zeit für dein Zuhause – und für dich.",
    body: `<p>Ein kurzer und knackiger Homestyling-Workshop für alle, die ihr Zuhause oder Teile davon verändern und persönlicher sowie stimmiger gestalten möchten.</p>
<p>Dein Zuhause soll ein Ort sein, an dem du dich rundum wirklich wohlfühlst, dich erholen und entfalten kannst.</p>
<p>In diesem Workshop nehmen wir uns Zeit, genau hinzusehen: Was gefällt mir? Was fehlt mir? Wo fühle ich mich wohl – und wo nicht? Und warum?</p>
<p>Du bekommst einen praxisnahen Einblick in die Grundlagen der Innenraumgestaltung und erfährst, wie Raumaufteilung, Farben, Materialien, Licht, Formen und Dekorationsmaterialien die Wirkung eines Raumes beeinflussen.</p>
<p>Vor allem aber geht es um dich und deinen persönlichen Wohnstil. Gemeinsam entdecken wir, welche Farben, Materialien, Formen und Stimmungen zu dir passen – und wie du diese in deinem Zuhause umsetzen kannst.</p>
<h2>Das erwartet dich:</h2>
<ul>
<li>Inspiration &amp; praktische Interior-Tipps</li>
<li>Auseinandersetzung mit deinem persönlichen Wohngefühl</li>
<li>Übungen zur Entdeckung deines eigenen Stils</li>
<li>Gestaltung deines persönlichen Moodboards</li>
<li>Austausch, Kreativität &amp; neue Perspektiven</li>
<li>Konkrete Gestaltungsideen und erste Schritte für eine räumliche Veränderung</li>
</ul>
<h2>Was du mitnimmst?</h2>
<p>Nicht nur ein schönes Moodboard, sondern ein klareres Gefühl dafür, was dein Zuhause braucht und wo du ansetzen kannst. Du gehst mit konkreten Ideen nach Hause und weißt, welche Veränderungen du Schritt für Schritt angehen kannst. Du musst nicht alles neu machen. Du musst nur wissen, was zu dir gehört. Denn: Weniger ist meistens mehr.</p>
<h2>Für wen ist der Workshop?</h2>
<p>Grundsätzlich für alle, die Lust auf Interior, Kreativität und Veränderung haben. ;) Besonders aber, wenn du …</p>
<ul>
<li>dein Zuhause oder einen Raum verändern möchtest, aber nicht weißt, wo du anfangen sollst.</li>
<li>viele Ideen hast, dich nicht entscheiden kannst und dir ein roter Faden fehlt.</li>
<li>herausfinden möchtest, welcher Wohnstil wirklich zu dir passt.</li>
<li>und Lust auf Inspiration und neue Perspektiven hast.</li>
</ul>
<p><em>Du musst nur Lust darauf haben, dein Zuhause einmal mit anderen Augen zu betrachten.</em></p>`,
    galleryLeft: [],
    galleryRight: [],
    dates: `7. November 2026 – 9–12 Uhr, Graz<br>
20. November 2026 – 17–20 Uhr, Graz`,
    workshop: {
      title: "Interior Design",
      sub: ["Basic Homestyling"],
      info: ["Termine ab November 2026"],
      cta: "hier Anmelden",
    },
  },
  {
    slug: "your-art",
    kind: "workshop",
    title: ["Your", "Art"],
    tags: [],
    heroImage: { src: "/assets/your-art-hero.jpg", alt: "Your Art Workshop" },
    lead: "Your Art Workshop",
    body: `<p>Wenn du etwas Besonderes für dein Zuhause haben möchtest und gerne selbst malst und gestaltest, dann ist mein Projekt „Your Art“ genau das Richtige für dich/euch.</p>
<p>Mit „Your Art“ male ich mit bis zu fünf Personen jeden Alters gemeinsam. Entweder nur mit Kindern, mit einer einzelnen Person oder einer ganzen Familie.</p>
<p>Wir konzipieren zusammen – denn es ist wichtig zu wissen, welche Wand euer Kunstwerk schmücken und in welchem farblichen Rahmen es sich bewegen soll.</p>
<p>Es braucht keine Vorkenntnisse, sondern nur Freude am Ausdruck und den richtigen Rahmen.</p>
<p>Ihr lernt Grundlagen der Malerei und bekommt je nach Bedarf Anleitung und Inspiration bei der Gestaltung. Das Ergebnis ist eure Geschichte – übersetzt in ein Bild, das euch zuhause jeden Tag Freude bereiten darf.</p>
<p>Ich bin selbst immer ganz begeistert, welche wunderschönen Projekte dabei entstehen.</p>
<p>Meldet euch einfach bei mir und wir vereinbaren zusammen einen Termin für die Planung und den Malworkshop!</p>`,
    galleryLeft: [],
    galleryRight: [],
    workshop: {
      title: "Your Art",
      sub: ["Family / Kids / Friends", "Workshop"],
      info: ["Dauer: ca. 3–4 Stunden", "individuell zu vereinbaren"],
      cta: "hier Anfragen",
    },
  },
  {
    slug: "business-art",
    kind: "workshop",
    title: ["Business", "Art"],
    tags: [],
    heroImage: { src: "/assets/business-art-hero.jpg", alt: "Business Art Workshop" },
    lead: "Teambuilding &|Identity Workshop",
    body: `<p>Was macht euch als Unternehmen aus? Was verbindet euch als Team – und wie könnte eure gemeinsame Identität in einem Bild sichtbar werden?</p>
<p>Bei meinem Projekt „Business Art“ wird Unternehmensidentität kreativ erlebbar. In einem gemeinsamen Teambuilding-Workshop setzt ihr euch mit eurer Marke, euren Werten, eurer Geschichte und dem auseinander, was euch als Team einzigartig macht – und dabei entsteht euer Bild.</p>
<p>Gemeinsam entwickeln wir eine Bildidee, die eure Identität aufgreift und in Farben, Formen und Strukturen übersetzt. Welche Werte sind euch wichtig? Was treibt euch an? Was verbindet euch? Wo wollt ihr hin? Und welche Geschichte möchtet ihr als Team erzählen?</p>
<p>Der kreative Prozess wird dabei selbst zum Teambuilding: gemeinsam entwickeln, ausprobieren, Entscheidungen treffen, Perspektiven teilen und etwas Neues entstehen lassen.</p>
<p>Es sind keine künstlerischen Vorkenntnisse notwendig. Ich gebe euch den richtigen Rahmen, begleite den Prozess und unterstütze euch mit Impulsen und Grundlagen aus der Malerei.</p>
<p>Ihr bringt eure Ideen, eure Perspektiven und eure Lust am gemeinsamen Gestalten mit.</p>
<p>Am Ende steht ein einzigartiges Kunstwerk, das eure Unternehmensidentität sichtbar macht – und gleichzeitig an den gemeinsamen Prozess erinnert. Ein Bild, das nicht nur an der Wand hängt, sondern für euch als Team steht.</p>`,
    galleryLeft: [],
    galleryRight: [],
    workshop: {
      title: "Business Art",
      sub: ["Team Building"],
      info: ["individuell zu vereinbaren"],
      cta: "hier Anfragen",
    },
  },
];
