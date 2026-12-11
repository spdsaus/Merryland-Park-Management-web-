import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CoreFeatures } from './components/CoreFeatures';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { WhyUvParks } from './components/WhyUvParks';
import { CONTENT } from './data/content';
import { getDirectionForLang, type Language } from './utils/uvParksLogic';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const dir = getDirectionForLang(lang);
  const copy = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <div dir={dir} className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111827]">
      <Navbar lang={lang} onToggleLang={handleToggleLang} content={copy.nav} />
      <main className="flex-1">
        <Hero content={copy.hero} lang={lang} />
        <ProductShowcase content={copy.showcase} lang={lang} />
        <CoreFeatures content={copy.features} />
        <HowItWorks content={copy.howItWorks} />
        <WhyUvParks content={copy.whyUvParks} />
        <ContactSection content={copy.contact} lang={lang} />
      </main>
      <Footer nav={copy.nav} footer={copy.footer} />
    </div>
  );
}
