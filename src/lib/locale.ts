export function getTextDirection(locale: string) {
  const language = locale.split("-")[0].toLowerCase();
  return language === "ar" || language === "fa" ? "rtl" : "ltr";
}
