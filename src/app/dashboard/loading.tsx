import Link from "next/link";

import DashboardEditorSkeleton from "./DashboardEditorSkeleton";

export default function Loading() {
  return (
    <div className="dashboard" aria-busy="true">
      <Link href="/en" prefetch={false}>
        back to site
      </Link>
      <div className="dashboard-title">Dashboard</div>
      <div className="dashboard-box">
        <b>Language</b>
        <br />
        <span
          className="skeleton dashboard-select-skeleton"
          aria-hidden="true"
        />
      </div>
      <DashboardEditorSkeleton />
    </div>
  );
}
