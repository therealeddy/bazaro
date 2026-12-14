import { StructuredData } from '../../components';
import { setRouteLocale } from '../../i18n';
import { Faq, Features, FinalCta, Footer, Header, Hero, HowItWorks, Pricing } from '../../sections';

export const revalidate = 86400;
export const dynamicParams = false;

export default async function Home({ params }: PageProps<'/[locale]'>) {
  await setRouteLocale(params);

  return (
    <>
      <StructuredData />
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
