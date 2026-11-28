import { getHome } from "@/lib/crystallize";

export default async function Contact() {
  const h = await getHome();
  return (
    <footer id="kontakt" className="kontakt">
      <p className="section-label">Kontakt</p>
      <p className="name">{h.contactName}</p>
      <p>{h.contactPhone}</p>
      <p><a href={`mailto:${h.contactEmail}`}>{h.contactEmail}</a></p>
    </footer>
  );
}
