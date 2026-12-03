"use client";

import type { ReactNode } from "react";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const slides = [
  "/images/hero-clubhouse.webp",
  "/images/hero-broadcast.webp",
  "/images/hero-stadium.webp",
  "/images/hero-trophy.webp",
];
const slideInterval = 6000;

export default function HeroCarousel({ children }: { children: ReactNode }) {
  const [slide, setSlide] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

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
    const timer = window.setTimeout(() => {
      setSlide((slide + 1) % slides.length);
    }, slideInterval);

    return () => window.clearTimeout(timer);
  }, [slide]);

  function changeSlide(direction: number) {
    setSlide((index) => (index + direction + slides.length) % slides.length);
  }

  return (
    <div className="hero" ref={heroRef} data-at-top="" data-slide={slide}>
      <div className="hero-picture">
        {slides.map((src, index) => (
          <picture key={src} data-active={index === slide}>
            {index === 0 && (
              <source
                media="(max-width: 767px)"
                srcSet="/images/hero-clubhouse-mobile.webp"
              />
            )}
            <Image src={src} alt="" width={1672} height={941} loading="eager" />
          </picture>
        ))}
      </div>

      <div className="hero-inner">{children}</div>

      <div className="hero-slides">
        <button
          type="button"
          onClick={() => changeSlide(-1)}
          aria-label="Previous slide"
        >
          <span aria-hidden="true" />
        </button>
        <span className="hero-slide-count" dir="ltr" aria-live="polite">
          <span>{String(slide + 1).padStart(2, "0")}</span>
          {" /"}
          {String(slides.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => changeSlide(1)}
          aria-label="Next slide"
        >
          <span aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
