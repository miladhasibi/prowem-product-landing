import Image from "next/image";
import Link from "next/link";

import type { SectionContent } from "@/lib/landing-sections";

import HeaderMenu from "./HeaderMenu";

export default function Header({
  locale,
  menu,
  content,
}: {
  locale: string;
  menu?: string | string[];
  content: SectionContent;
}) {
  const { fields, lists } = content;

  return (
    <header id="header">
      <div className="header-inner">
        <a href={`/${locale}`} className="header-logo">
          <Image
            src={fields.logo}
            alt="Prowem"
            width={618}
            height={114}
            loading="eager"
          />
        </a>
        <HeaderMenu initiallyOpen={String(menu ?? "") === "open"}>
          <nav aria-label="Main navigation">
            <ul className="header-nav">
              {lists.links.map(({ itemId, href, label }) => (
                <li key={itemId}>
                  {href ? <a href={href}>{label}</a> : label}
                </li>
              ))}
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
          <a href={fields.ctaLink} className="header-btn">
            {fields.cta}
          </a>
        </HeaderMenu>
      </div>
    </header>
  );
}
