import Cta from "@/components/Cta";
import Events from "@/components/Events";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Organized from "@/components/Organized";
import Paperwork from "@/components/Paperwork";
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import { getContent } from "@/lib/data";
import { getTextDirection } from "@/lib/locale";

export default async function Page(props: any) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const locale = params.locale;
  const content = getContent(locale);

  return (
    <div id="wrapper" lang={locale} dir={getTextDirection(locale)}>
      <Header locale={locale} menu={searchParams.menu} content={content} />
      <Hero content={content} />
      <Partners locale={locale} content={content} />
      <Services content={content} />
      <Paperwork />
      <Events locale={locale} status={searchParams.status} content={content} />
      <Organized content={content} />
      <Stats content={content} />
      <Cta content={content} />
      <Faq content={content} />
      <Footer content={content} />
    </div>
  );
}
