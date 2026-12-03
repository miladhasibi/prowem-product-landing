"use client";

import type { ReactNode } from "react";

import Link, { useLinkStatus } from "next/link";
import { useSearchParams } from "next/navigation";

function FilterPending() {
  const { pending } = useLinkStatus();

  return pending ? <span className="events-filter-pending" hidden /> : null;
}

export default function EventFilterLink({
  status,
  active,
  className,
  children,
}: {
  status: string;
  active?: boolean;
  className: string;
  children: ReactNode;
}) {
  const params = new URLSearchParams(useSearchParams().toString());
  params.set("status", status);

  return (
    <Link
      href={`?${params}#events`}
      scroll={false}
      prefetch={false}
      className={className}
      aria-current={active ? "true" : undefined}
    >
      {children}
      <FilterPending />
    </Link>
  );
}
