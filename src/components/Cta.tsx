"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { t, useContent } from "@/lib/api";

export default function Cta({ locale }: any) {
  const content = useContent(locale);
  const router = useRouter();

  if (!content) {
    return (
      <div className="loading" id="get-started">
        Loading...
      </div>
    );
  }

  return (
    <div className="cta" id="get-started">
      <Image
        src="/images/cta-ball.png"
        alt=""
        width={80}
        height={80}
        loading="eager"
        className="cta-ball"
      />
      <h3 className="cta-eyebrow">{t(content, "cta.eyebrow")}</h3>
      <h1 className="cta-title">{t(content, "cta.title")}</h1>
      <p className="cta-text">{t(content, "cta.text")}</p>
      <button
        type="button"
        className="btn-orange"
        onClick={() => router.push("/dashboard")}
      >
        {t(content, "cta.button")}
      </button>
    </div>
  );
}
