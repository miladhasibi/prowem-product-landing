"use client";

import type { ReactNode } from "react";

import { useRouter } from "next/navigation";
import { useEffect, useOptimistic, useTransition } from "react";

export default function DashboardLocale({
  locale,
  fallback,
  children,
}: {
  locale: string;
  fallback: ReactNode;
  children: ReactNode;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [selectedLocale, setSelectedLocale] = useOptimistic(locale);

  useEffect(() => {
    document.title = "Dashboard";
  }, []);

  function changeLocale(nextLocale: string) {
    startTransition(() => {
      setSelectedLocale(nextLocale);
      router.replace(`?locale=${nextLocale}`, { scroll: false });
    });
  }

  return (
    <>
      <div className="dashboard-box dashboard-language">
        <label htmlFor="dashboard-language">Language</label>
        <select
          id="dashboard-language"
          value={selectedLocale}
          onChange={(event) => changeLocale(event.target.value)}
        >
          <option value="en">English</option>
          <option value="de">Deutsch</option>
          <option value="ar">Arabic</option>
        </select>
      </div>
      <div aria-busy={pending}>
        {pending && fallback}
        <div hidden={pending}>{children}</div>
      </div>
    </>
  );
}
