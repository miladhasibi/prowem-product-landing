import _ from "lodash";
import Image from "next/image";

import type { SectionContent } from "@/lib/landing-sections";

import ServicesList from "./ServicesList";
import SportIcon from "./SportIcon";

const previewSizes: Record<string, [number, number] | undefined> = {
  "/images/service-tournament.webp": [404, 222],
  "/images/service-live.png": [1282, 924],
  "/images/service-social.webp": [404, 234],
  "/images/service-club.webp": [398, 222],
};

export default function Services({ content }: { content: SectionContent }) {
  const { fields, lists } = content;
  const items = lists.items.map(
    ({ itemId, title, description, image, mobileImage, icon }, index) => {
      const [width, height] = previewSizes[image] ?? [404, 222];

      return {
        itemId,
        label: _.padStart(String(index + 1), 2, "0"),
        title,
        description,
        heading: (
          <div className="service-heading">
            <span className="service-icon" aria-hidden="true">
              <SportIcon name={icon} />
            </span>
            <h2>{title}</h2>
          </div>
        ),
        preview: (
          <picture>
            {mobileImage && (
              <source media="(max-width: 1099px)" srcSet={mobileImage} />
            )}
            <Image
              src={image}
              alt=""
              width={width}
              height={height}
              loading="eager"
            />
          </picture>
        ),
      };
    },
  );

  return (
    <div className="services" id="services">
      <div className="services-inner">
        <h4 className="services-title" id="title">
          <span>{fields.title1}</span>
          <span>{fields.title2}</span>
        </h4>
        <p className="services-intro">{fields.subtitle}</p>
        {_.chunk(items, 4).map((row, index) => (
          <ServicesList
            key={row[0].itemId}
            items={row}
            startIndex={index * 4}
          />
        ))}
      </div>
    </div>
  );
}
