"use client";

import type { ReactNode } from "react";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { ListItem } from "@/lib/landing-sections";

const slideInterval = 6000;

export default function HeroCarousel({
  children,
  slides,
}: {
  children: ReactNode;
  slides: ListItem[];
}) {
  const [slide, setSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const slideCount = slides.length;
  const activeSlide = slideCount ? slide % slideCount : 0;

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const syncHeader = () => {
      hero.toggleAttribute("data-at-top", window.scrollY < 12);
    };

    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, []);

  useEffect(() => {
    if (slideCount < 2) return;

    const timer = window.setTimeout(() => {
      setSlide((activeSlide + 1) % slideCount);
    }, slideInterval);

    return () => window.clearTimeout(timer);
  }, [activeSlide, slideCount]);

  function changeSlide(direction: number) {
    setSlide((index) => (index + direction + slideCount) % slideCount);
  }

  return (
    <section
      className="hero"
      aria-labelledby="title"
      ref={heroRef}
      data-at-top=""
      data-slide={activeSlide}
    >
      <div className="hero-picture">
        {slides.map(({ itemId, image, mobileImage }, index) => (
          <picture key={itemId} data-active={index === activeSlide}>
            {mobileImage && (
              <source media="(max-width: 767px)" srcSet={mobileImage} />
            )}
            <Image
              src={image}
              alt=""
              width={1672}
              height={941}
              loading="eager"
            />
          </picture>
        ))}
      </div>

      <div className="hero-inner">{children}</div>

      {slideCount > 1 && (
        <div className="hero-slides">
          <button
            type="button"
            onClick={() => changeSlide(-1)}
            aria-label="Previous slide"
          >
            <span aria-hidden="true" />
          </button>
          <span className="hero-slide-count" dir="ltr" aria-live="polite">
            <span>{String(activeSlide + 1).padStart(2, "0")}</span>
            {" /"}
            {String(slideCount).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => changeSlide(1)}
            aria-label="Next slide"
          >
            <span aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
