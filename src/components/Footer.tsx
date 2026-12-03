import Image from "next/image";

import type { SectionContent } from "@/lib/landing-sections";

import FooterEffects from "./FooterEffects";

export default function Footer({ content }: { content: SectionContent }) {
  const { fields, lists } = content;

  return (
    <div className="footer">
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
          <div>
            <p className="footer-label">{fields.info}</p>
            <div className="footer-links">
              {lists.links.map(({ itemId, href, label }) =>
                href ? (
                  <a key={itemId} href={href}>
                    {label}
                  </a>
                ) : (
                  <span key={itemId}>{label}</span>
                ),
              )}
            </div>
          </div>
          <div>
            <p className="footer-label">{fields.contact}</p>
            <div className="footer-links">
              {lists.contacts.map(({ itemId, href, label }) => (
                <a key={itemId} dir="auto" href={href}>
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="footer-label">{fields.location}</p>
            <div className="footer-links">
              <span dir="auto">{fields.address}</span>
              <span className="footer-hours" dir="auto">
                {fields.hours}
              </span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{fields.copyright}</p>
          <span>{fields.privacy}</span>
        </div>
      </div>
    </div>
  );
}
