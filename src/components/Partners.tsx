import Image from "next/image";

import type { Content } from "@/lib/data";

import { t } from "@/lib/data";
import { getTextDirection } from "@/lib/locale";

import PartnersRail from "./PartnersRail";

const partners = [
  { name: "Winter Cup", image: "winter-cup", width: 173, height: 87 },
  { name: "Socca Austria", image: "socca-austria", width: 208, height: 106 },
  { name: "Footbao", image: "footbao", width: 293, height: 49 },
  { name: "Summer Cup", image: "summer-cup", width: 175, height: 80 },
];

export default function Partners({
  locale,
  content,
}: {
  locale: string;
  content: Content;
}) {
  return (
    <div className="partners">
      <div className="partners-inner">
        <h1 className="partners-title" id="partners-title">
          {t(content, "partners.title")}
        </h1>
        <PartnersRail direction={getTextDirection(locale)}>
          {partners.map(({ name, image, width, height }) => (
            <div className="partner" key={image}>
              <Image
                src={`/images/partners/${image}.webp`}
                alt={name}
                width={width}
                height={height}
                draggable={false}
              />
            </div>
          ))}
        </PartnersRail>
      </div>
    </div>
  );
}
