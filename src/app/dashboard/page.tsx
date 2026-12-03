import { getLandingContent } from "@/lib/landing-data";

import DashboardEditor from "./DashboardEditor";
import DashboardEditorSkeleton from "./DashboardEditorSkeleton";
import DashboardLocale from "./DashboardLocale";

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ locale?: string | string[] }>;
}) {
  const { locale: requestedLocale } = await searchParams;
  const locale =
    requestedLocale === "de" || requestedLocale === "ar"
      ? requestedLocale
      : "en";
  const content = getLandingContent(locale);

  return (
    <DashboardLocale locale={locale} fallback={<DashboardEditorSkeleton />}>
      <DashboardEditor key={locale} locale={locale} content={content} />
    </DashboardLocale>
  );
}
