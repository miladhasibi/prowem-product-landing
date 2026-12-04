import type { SectionContent } from "@/lib/landing-sections";

export default function Stats({ content }: { content: SectionContent }) {
  const { items } = content.lists;

  if (items.length === 0) return null;

  return (
    <dl className="stats">
      {items.map(({ itemId, value, label }) => (
        <div className="stat" key={itemId}>
          <dt className="stat-label">
            {label.replace(/ (During Beta|Sports Ecosystem)$/, "\n$1")}
          </dt>
          <dd className="stat-value">
            <bdi dir="ltr">{value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
}
