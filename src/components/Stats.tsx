import type { Content } from "@/lib/data";

import { t } from "@/lib/data";

export default function Stats({ content }: { content: Content }) {
  return (
    <div className="stats">
      {[1, 2, 3, 4].map((n) => (
        <div className="stat" key={n}>
          <div className="stat-value">
            <bdi dir="ltr">{t(content, `stats.${n}.value`)}</bdi>
          </div>
          <div className="stat-label">
            {t(content, `stats.${n}.label`).replace(
              / (During Beta|Sports Ecosystem)$/,
              "\n$1",
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
