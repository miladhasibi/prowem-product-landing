import { getSectionDefinition, sectionIds } from "@/lib/landing-sections";

export default function DashboardEditorSkeleton() {
  return (
    <div aria-hidden="true">
      {sectionIds.map((id) => (
        <div className="dashboard-box" key={id}>
          <b>{getSectionDefinition(id).label}</b>
          {id === "hero" && (
            <span className="skeleton dashboard-section-skeleton" />
          )}
        </div>
      ))}
    </div>
  );
}
