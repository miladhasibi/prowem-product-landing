import { getContent, getEvents } from "@/lib/data";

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
  const content = getContent(locale);
  const events = getEvents(locale).map(({ id, title, status }) => ({
    id,
    title,
    status,
  }));

  return (
    <DashboardLocale locale={locale} fallback={<DashboardEditorSkeleton />}>
      <DashboardEditor
        key={locale}
        locale={locale}
        initialTitle={content["hero.title"] ?? ""}
        initialSubtitle={content["hero.subtitle"] ?? ""}
        events={events}
      />
    </DashboardLocale>
  );
}
