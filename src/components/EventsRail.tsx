"use client";

import type { ReactNode } from "react";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

export default function EventsRail({
  kind,
  direction,
  startIndex = 0,
  children,
}: {
  kind: "cards" | "filters";
  direction: "ltr" | "rtl";
  startIndex?: number;
  children: ReactNode;
}) {
  const [viewportRef, carousel] = useEmblaCarousel({
    align: "start",
    direction,
    startIndex,
    watchDrag: (api) => api.scrollSnapList().length > 1,
  });
  const [scrollable, setScrollable] = useState(false);
  const isFilterRail = kind === "filters";
  const Group = isFilterRail ? "nav" : "div";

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
      aria-describedby="events-title"
      tabIndex={scrollable ? 0 : undefined}
      data-scrollable={scrollable}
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
      <Group
        className={isFilterRail ? "events-tabs" : "event-list"}
        role={isFilterRail ? undefined : "group"}
        aria-labelledby="events-title"
      >
        {children}
      </Group>
    </div>
  );
}
