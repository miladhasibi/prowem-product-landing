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
          <header className="dashboard-header">
            <Link className="dashboard-back" href="/en" prefetch={false}>
              Back to site
            </Link>
            <h1 className="dashboard-title">Dashboard</h1>
          </header>
          <main>{children}</main>
        </div>
      </div>
    </RootLayout>
  );
}
