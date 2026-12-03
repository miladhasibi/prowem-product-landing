"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, type ReactNode } from "react";

export default function EventsRail({
  kind,
  startIndex = 0,
  children,
}: {
  kind: "filters" | "cards";
  startIndex?: number;
  children: ReactNode;
}) {
  const [viewportRef, carousel] = useEmblaCarousel({
    align: "start",
    startIndex,
    watchDrag: (api) => api.scrollSnapList().length > 1,
  });
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    if (!carousel) return;

    const updateOverflow = () => {
      setScrollable(carousel.scrollSnapList().length > 1);
    };

    updateOverflow();
    carousel.on("reInit", updateOverflow);
    return () => {
      carousel.off("reInit", updateOverflow);
    };
  }, [carousel]);

  return (
    <div
      className={`events-rail events-rail-${kind}`}
      ref={viewportRef}
      role="group"
      aria-labelledby="events-title"
      tabIndex={scrollable ? 0 : undefined}
      data-scrollable={scrollable}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" && carousel?.canScrollNext()) {
          event.preventDefault();
          carousel.scrollNext();
        } else if (event.key === "ArrowLeft" && carousel?.canScrollPrev()) {
          event.preventDefault();
          carousel.scrollPrev();
        }
      }}
    >
      <div className={kind === "cards" ? "event-list" : "events-tabs"}>
        {children}
      </div>
    </div>
  );
}
