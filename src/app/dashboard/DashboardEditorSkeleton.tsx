export default function DashboardEditorSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="dashboard-box">
        <b>Hero section</b>
        <div className="dashboard-row">
          <span className="skeleton dashboard-field-skeleton" />
          <span className="skeleton dashboard-save-skeleton" />
        </div>
        <div className="dashboard-row">
          <span className="skeleton dashboard-field-skeleton dashboard-textarea-skeleton" />
          <span className="skeleton dashboard-save-skeleton" />
        </div>
      </div>
      <div className="dashboard-box">
        <b>Events</b>
        {Array.from({ length: 4 }, (_, index) => (
          <div className="dashboard-row dashboard-event-row" key={index}>
            <span className="skeleton dashboard-field-skeleton" />
            <span className="skeleton dashboard-select-skeleton" />
            <span className="skeleton dashboard-save-skeleton" />
          </div>
        ))}
      </div>
    </div>
  );
}
