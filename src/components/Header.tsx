import Link from "next/link";

import { openDb } from "@/lib/db";

export default function Header({
  locale,
  menu,
}: {
  locale: string;
  menu?: string | string[];
}) {
  const db = openDb();
  const row: any = db
    .prepare(
      `SELECT value FROM translations WHERE key = 'nav.cta' AND locale = '${
        locale
      }'`,
    )
    .get();
  db.close();

  const isOpen = String(menu ?? "") === "open";

  return (
    <div id="header">
      <div className="header-inner">
        <a href={`/${locale}`} className="logo">
          Prowem
        </a>
        <a
          className="burger"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          href={isOpen ? "?" : "?menu=open"}
        >
          {isOpen ? "✕" : "☰"}
        </a>
        <ul className={isOpen ? "nav nav-open" : "nav"}>
          <a href="#lifecycle">Lifecycle</a>
          <a href="#services">Services</a>
          <span>For Clubs</span>
          <span>Why Prowem</span>
          <a href="#events">Events</a>
          <span>Plans</span>
          <a href="#faq">FAQ</a>
        </ul>
        <div className="langs">
          <Link href="/en" prefetch={false}>
            🇬🇧
          </Link>
          <Link href="/de" prefetch={false}>
            🇩🇪
          </Link>
          <Link href="/ar" prefetch={false}>
            🇸🇦
          </Link>
        </div>
        <a href="#get-started" className="header-btn">
          {row ? row.value : "nav.cta"}
        </a>
      </div>
    </div>
  );
}
