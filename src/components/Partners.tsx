"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

import { t, useContent } from "@/lib/api";
import { getTextDirection } from "@/lib/locale";

const partners = [
  { name: "Winter Cup", image: "winter-cup", width: 173, height: 87 },
  { name: "Socca Austria", image: "socca-austria", width: 208, height: 106 },
  { name: "Footbao", image: "footbao", width: 293, height: 49 },
  { name: "Summer Cup", image: "summer-cup", width: 175, height: 80 },
];

export default function Partners({ locale }: any) {
  const content = useContent(locale);
  const direction = getTextDirection(locale);
  const [viewportRef, carousel] = useEmblaCarousel({
    align: "start",
    direction,
    breakpoints: { "(min-width: 768px)": { active: false } },
  });

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="partners">
      <div className="partners-inner">
        <h1 className="partners-title" id="partners-title">
          {t(content, "partners.title")}
        </h1>
        <div
          className="partners-viewport"
          ref={viewportRef}
          role="group"
          aria-labelledby="partners-title"
          tabIndex={0}
          onKeyDown={(event) => {
            const nextKey = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
            const prevKey = direction === "rtl" ? "ArrowRight" : "ArrowLeft";

            if (event.key === nextKey && carousel?.canScrollNext()) {
              event.preventDefault();
              carousel.scrollNext();
            } else if (event.key === prevKey && carousel?.canScrollPrev()) {
              event.preventDefault();
              carousel.scrollPrev();
            }
          }}
        >
          <div className="partners-list">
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
          </div>
        </div>
      </div>
    </div>
  );
}
