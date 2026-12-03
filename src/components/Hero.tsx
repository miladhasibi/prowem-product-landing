import type { SectionContent } from "@/lib/landing-sections";

import HeroCarousel from "./HeroCarousel";
import SportIcon from "./SportIcon";

const highlightStart = '<span class="orange">';

function renderTitle(title: string) {
  let position = 0;

  return title
    .split(/(<br\s*\/?>|<span class="orange">[\s\S]*?<\/span>)/)
    .map((part) => {
      const key = position;
      position += part.length;

      if (/^<br\s*\/?>$/.test(part)) return <br key={key} />;
      if (part.startsWith(highlightStart) && part.endsWith("</span>")) {
        return (
          <span key={key} className="orange">
            {part.slice(highlightStart.length, -7)}
          </span>
        );
      }

      return part;
    });
}

export default function Hero({ content }: { content: SectionContent }) {
  const { fields, lists } = content;

  return (
    <HeroCarousel slides={lists.slides}>
      <div className="hero-copy">
        <div className="hero-title" id="title">
          {renderTitle(fields.title)}
        </div>
        <p className="hero-sub hero-sub-desktop">{fields.subtitle}</p>
        <p className="hero-sub hero-sub-mobile">{fields.tagline}</p>
        {lists.features.length > 0 && (
          <div className="hero-features">
            {lists.features.map(({ itemId, icon, label }) => (
              <div className="hero-feature" key={itemId}>
                <SportIcon name={icon} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
        <div className="hero-buttons">
          <a className="hero-primary" href={fields.primaryLink}>
            {fields.cta_primary}
            <svg
              className="inline-arrow"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h15m-7-7 7 7-7 7" />
            </svg>
          </a>
          <a className="hero-secondary" href={fields.secondaryLink}>
            {fields.cta_secondary}
          </a>
        </div>
      </div>
    </HeroCarousel>
  );
}
