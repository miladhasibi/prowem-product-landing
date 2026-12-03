import type { SectionContent } from "@/lib/landing-sections";

export default function Stats({ content }: { content: SectionContent }) {
  const { items } = content.lists;

  if (items.length === 0) return null;

  return (
    <div className="stats">
      {items.map(({ itemId, value, label }) => (
        <div className="stat" key={itemId}>
          <div className="stat-value">
            <bdi dir="ltr">{value}</bdi>
          </div>
          <div className="stat-label">
            {label.replace(/ (During Beta|Sports Ecosystem)$/, "\n$1")}
          </div>
        </div>
      ))}
    </div>
  );
}
