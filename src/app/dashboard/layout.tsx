import type { ReactNode } from "react";

import Link from "next/link";

import RootLayout from "@/components/RootLayout";

import "./dashboard.css";

export { metadata, viewport } from "@/components/RootLayout";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RootLayout>
      <div className="dashboard">
        <div className="dashboard-inner">
          <div className="dashboard-header">
            <Link className="dashboard-back" href="/en" prefetch={false}>
              Back to site
            </Link>
            <div className="dashboard-title">Dashboard</div>
          </div>
          {children}
        </div>
      </div>
    </RootLayout>
  );
}
