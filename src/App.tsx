import { ArticlesSection } from './components/ArticlesSection';
import { BookingSection } from './components/BookingSection';
import { EmergencySection } from './components/EmergencySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MobileActionBar } from './components/MobileActionBar';
import { PreviewProvider } from './components/PreviewContext';
import { ProjectsSection } from './components/ProjectsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustStrip } from './components/TrustStrip';
import { WhyOneCompanySection } from './components/WhyOneCompanySection';

export function App() {
  return (
    <PreviewProvider>
      <div className="min-h-screen bg-[var(--color-light)] text-[var(--color-dark)]">
        <Header />

        <main id="main-content" tabIndex={-1}>
          {/* Section 01 — Hero */}
          <HeroSection />

          {/* Section 02 — Trust Strip */}
          <TrustStrip />

          {/* Section 03 — Our Services & A–Z 38-Service Directory */}
          <ServicesSection />

          {/* Section 04 — How It Works */}
          <HowItWorksSection />

          {/* Section 05 — Why One Company? */}
          <WhyOneCompanySection />

          {/* Section 06 — Emergency Services */}
          <EmergencySection />

          {/* Section 07 — Customer Reviews */}
          <ReviewsSection />

          {/* Section 08 — Recent Projects */}
          <ProjectsSection />

          {/* Section 09 — Service Areas */}
          <ServiceAreasSection />

          {/* Section 10 — Seasonal Tips and Articles */}
          <ArticlesSection />

          {/* Section 11 — Frequently Asked Questions */}
          <FaqSection />

          {/* Section 12 — Final Call to Action and Booking Form */}
          <BookingSection />
        </main>

        <Footer />
        <MobileActionBar />
      </div>
    </PreviewProvider>
  );
}

export default App;
