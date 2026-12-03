import DashboardEditorSkeleton from "./DashboardEditorSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true">
      <div className="dashboard-box dashboard-language">
        <b>Language</b>
        <span
          className="skeleton dashboard-select-skeleton"
          aria-hidden="true"
        />
      </div>
      <DashboardEditorSkeleton />
    </div>
  );
}
