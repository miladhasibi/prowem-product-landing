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
import { getLandingContent } from "@/lib/landing-data";
import { getTextDirection } from "@/lib/locale";

export default async function Page(props: any) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const locale = params.locale;
  const eventStatus = String(searchParams.status ?? "") || "all";
  const content = getLandingContent(locale, eventStatus);

  return (
    <div id="wrapper" lang={locale} dir={getTextDirection(locale)}>
      <Header
        locale={locale}
        menu={searchParams.menu}
        content={content.header}
      />
      <main>
        <Hero content={content.hero} />
        <Partners locale={locale} content={content.partners} />
        <Services content={content.services} />
        <Paperwork content={content.paperwork} />
        <Events locale={locale} status={eventStatus} content={content.events} />
        <Organized content={content.organized} />
        <Stats content={content.stats} />
        <Cta content={content.cta} />
        <Faq content={content.faq} />
      </main>
      <Footer content={content.footer} />
    </div>
  );
}
