"use client";

import { t, useContent } from "@/lib/api";

export default function Stats({ locale }: any) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="stats">
      {[1, 2, 3, 4].map((n) => (
        <div className="stat" key={n}>
          <div className="stat-value">
            <bdi dir="ltr">{t(content, `stats.${n}.value`)}</bdi>
          </div>
          <div className="stat-label">
            {t(content, `stats.${n}.label`).replace(
              / (Sports Ecosystem|During Beta)$/,
              "\n$1",
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
