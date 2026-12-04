import Image from "next/image";

import type { SectionContent } from "@/lib/landing-sections";

import { getTextDirection } from "@/lib/locale";

import PartnersRail from "./PartnersRail";

const logoSizes: Record<string, [number, number] | undefined> = {
  "/images/partners/winter-cup.webp": [173, 87],
  "/images/partners/socca-austria.webp": [208, 106],
  "/images/partners/footbao.webp": [293, 49],
  "/images/partners/summer-cup.webp": [175, 80],
};

export default function Partners({
  locale,
  content,
}: {
  locale: string;
  content: SectionContent;
}) {
  const { fields, lists } = content;

  return (
    <section className="partners" aria-labelledby="partners-title">
      <div className="partners-inner">
        <h2 className="partners-title" id="partners-title">
          {fields.title}
        </h2>
        {lists.items.length > 0 && (
          <PartnersRail direction={getTextDirection(locale)}>
            {lists.items.map(({ itemId, name, image }) => {
              const [width, height] = logoSizes[image] ?? [175, 88];

              return (
                <li className="partner" key={itemId}>
                  <Image
                    src={image}
                    alt={name}
                    width={width}
                    height={height}
                    draggable={false}
                  />
                </li>
              );
            })}
          </PartnersRail>
        )}
      </div>
    </section>
  );
}
