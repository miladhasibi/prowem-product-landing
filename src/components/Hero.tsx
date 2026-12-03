"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { t, useContent } from "@/lib/api";
import { useIsMobile } from "@/lib/useIsMobile";

const icons = ["🏆", "🎥", "📱", "⚽"];

export default function Hero({ locale }: { locale: string }) {
  const content = useContent(locale);
  const isMobile = useIsMobile();
  const [liveCount, setLiveCount] = useState(0);

  // parallax effect for the picture
  useEffect(() => {
    let active = true;
    let removeScrollListener: (() => void) | undefined;

    import("jquery")
      .then(({ default: $ }) => {
        if (!active) {
          return;
        }

        // how many events are live right now
        $.ajax({
          url: `/api/events?locale=${locale}&status=live`,
          async: false,
          success(res: { data: unknown[] }) {
            setLiveCount(res.data.length);
          },
        });

        const viewport = $(window);

        function onScroll() {
          const y = viewport.scrollTop() ?? 0;
          $(".hero-scene").css("background-position", `center ${y * 0.4}px`);

          if (y > 50) {
            $("#header").css("box-shadow", "0 2px 10px rgba(255,102,0,0.5)");
          } else {
            $("#header").css("box-shadow", "none");
          }
        }

        viewport.on("scroll", onScroll);

        removeScrollListener = () => {
          viewport.off("scroll", onScroll);
        };
      })
      .catch((error: unknown) => console.error(error));

    return () => {
      active = false;
      removeScrollListener?.();
    };
  });

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="hero">
      <div className="hero-top">
        <div className="hero-left">
          <div className="hero-live">● {liveCount} live now</div>
          <div
            className="hero-title"
            id="title"
            dangerouslySetInnerHTML={{ __html: t(content, "hero.title") }}
          />
          <p className="hero-sub">
            {isMobile
              ? t(content, "hero.tagline")
              : t(content, "hero.subtitle")}
          </p>
          <div className="hero-features">
            {[1, 2, 3, 4].map((i) => (
              <div className="hero-feature" key={Math.random()}>
                <span>{icons[i - 1]}</span> {t(content, `hero.feature.${i}`)}
              </div>
            ))}
          </div>
          <div className="hero-buttons">
            <a className="btn-orange" href="#events">
              {t(content, "hero.cta_primary")} →
            </a>
            <span className="link-white">
              {t(content, "hero.cta_secondary")}
            </span>
          </div>
        </div>
        <div className="hero-right">
          <Image
            src="/images/hero-cards.png"
            alt=""
            width={1400}
            height={810}
            loading="eager"
          />
        </div>
      </div>
      <div
        className="hero-scene"
        style={{ backgroundImage: "url(/images/hero-scene.png)" }}
      />
    </div>
  );
}
