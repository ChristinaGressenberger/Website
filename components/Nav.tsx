import Link from "next/link";

export default function Nav() {
  return (
    <nav className="site-nav">
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/#portfolio">Leistungsportfolio</Link></li>
        <li><Link href="/#workshops">Workshops</Link></li>
        <li><Link href="/#about">About</Link></li>
        <li><Link href="/#kontakt">Kontakt</Link></li>
      </ul>
    </nav>
  );
}
