"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { t, useContent } from "@/lib/api";

const slides = [
  "/images/hero-clubhouse.webp",
  "/images/hero-broadcast.webp",
  "/images/hero-stadium.webp",
  "/images/hero-trophy.webp",
];
const slideInterval = 6000;

const featureIcons = [
  <path
    key="trophy"
    d="M7 3h10v7a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 4v4m-5 3 2-3h6l2 3H7Z"
  />,
  <path
    key="video"
    d="M16 9l5-3v12l-5-3M5 4h8a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm2 5h.01"
  />,
  <path
    key="phone"
    d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 1h2m-1 16h.01"
  />,
  <path
    key="club"
    d="M12 2c2 2 5 2 8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5c3-1 6-1 8-3Zm4 7a4 4 0 0 0-5 0v5a4 4 0 0 0 5 0M8 14V9h3m-3 2h2"
  />,
];

export default function Hero({ locale }: { locale: string }) {
  const content = useContent(locale);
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

      <div className="hero-inner">
        {content ? (
          <div className="hero-copy">
            <div
              className="hero-title"
              id="title"
              dangerouslySetInnerHTML={{ __html: t(content, "hero.title") }}
            />
            <p className="hero-sub hero-sub-desktop">
              {t(content, "hero.subtitle")}
            </p>
            <p className="hero-sub hero-sub-mobile">
              {t(content, "hero.tagline")}
            </p>
            <div className="hero-features">
              {featureIcons.map((icon, index) => (
                <div className="hero-feature" key={icon.key}>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icon}
                  </svg>
                  <span>{t(content, `hero.feature.${index + 1}`)}</span>
                </div>
              ))}
            </div>
            <div className="hero-buttons">
              <a className="hero-primary" href="#events">
                {t(content, "hero.cta_primary")}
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
              <a className="hero-secondary" href="#get-started">
                {t(content, "hero.cta_secondary")}
              </a>
            </div>
          </div>
        ) : (
          <div className="loading">Loading...</div>
        )}
      </div>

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
