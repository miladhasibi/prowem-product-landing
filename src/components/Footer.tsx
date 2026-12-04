import Image from "next/image";

import type { SectionContent } from "@/lib/landing-sections";

import FooterEffects from "./FooterEffects";

export default function Footer({ content }: { content: SectionContent }) {
  const { fields, lists } = content;

  return (
    <footer className="footer">
      <FooterEffects />
      <div className="footer-inner">
        <div className="footer-top">
          <Image
            src={fields.logo}
            alt="Prowem"
            width={618}
            height={114}
            loading="eager"
            className="footer-logo"
          />
          <nav aria-labelledby="footer-info-title">
            <h2 className="footer-label" id="footer-info-title">
              {fields.info}
            </h2>
            <ul className="footer-links">
              {lists.links.map(({ itemId, href, label }) => (
                <li key={itemId}>
                  {href ? <a href={href}>{label}</a> : <span>{label}</span>}
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="footer-label">{fields.contact}</h2>
            <address>
              <ul className="footer-links">
                {lists.contacts.map(({ itemId, href, label }) => (
                  <li key={itemId}>
                    <a dir="auto" href={href}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </address>
          </div>
          <div>
            <h2 className="footer-label">{fields.location}</h2>
            <div className="footer-links">
              <address dir="auto">{fields.address}</address>
              <span className="footer-hours" dir="auto">
                {fields.hours}
              </span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <small>{fields.copyright}</small>
          <span>{fields.privacy}</span>
        </div>
      </div>
    </footer>
  );
}
