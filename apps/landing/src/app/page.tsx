import { Faq, Features, FinalCta, Footer, Header, Hero, HowItWorks, Pricing } from '../sections';

export const revalidate = 86400;

export default function Home() {
  return (
    <>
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
