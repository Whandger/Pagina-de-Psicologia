import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { useDynamicFavicon } from './hooks/useDynamicFavicon';
import { About } from './sections/About';
import { ContactCta } from './sections/ContactCta';
import { Faq } from './sections/Faq';
import { Footer } from './sections/Footer';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { OnlineTherapy } from './sections/OnlineTherapy';
import { Topics } from './sections/Topics';

export function App() {
  useDynamicFavicon();

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <Hero />
        <Topics />
        <OnlineTherapy />
        <About />
        <Faq />
        <ContactCta />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
