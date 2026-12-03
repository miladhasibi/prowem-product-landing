import Image from "next/image";
import Link from "next/link";

import { openDb } from "@/lib/db";

import HeaderMenu from "./HeaderMenu";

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

  const cta = row ? row.value : "nav.cta";
  const ctaLabel =
    locale === "en" && cta === "Get Started" ? "Get started" : cta;

  return (
    <header id="header">
      <div className="header-inner">
        <a href={`/${locale}`} className="header-logo">
          <Image
            src="/images/logo.png"
            alt="Prowem"
            width={618}
            height={114}
            loading="eager"
          />
        </a>
        <HeaderMenu initiallyOpen={String(menu ?? "") === "open"}>
          <nav aria-label="Main navigation">
            <ul className="header-nav">
              <li>
                <a href="#lifecycle">Lifecycle</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>For Clubs</li>
              <li>Why Prowem</li>
              <li>
                <a href="#events">Details</a>
              </li>
              <li>Plans</li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </nav>
          <details className="header-languages">
            <summary aria-label="Change language">
              {locale.toUpperCase()}
            </summary>
            <ul>
              <li>
                <Link href="/en" prefetch={false}>
                  English
                </Link>
              </li>
              <li>
                <Link href="/de" prefetch={false}>
                  Deutsch
                </Link>
              </li>
              <li>
                <Link href="/ar" prefetch={false}>
                  العربية
                </Link>
              </li>
            </ul>
          </details>
          <a href="#get-started" className="header-btn">
            {ctaLabel}
          </a>
        </HeaderMenu>
      </div>
    </header>
  );
}
