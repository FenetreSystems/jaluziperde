import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import BrandSection from '@/components/BrandSection';
import UsageSection from '@/components/UsageSection';
import ProcessSection from '@/components/ProcessSection';
import MaterialSection from '@/components/MaterialSection';
import RegionsSection from '@/components/RegionsSection';
import TrustSection from '@/components/TrustSection';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import MobileActions from '@/components/MobileActions';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductsSection />
        <BrandSection />
        <UsageSection />
        <ProcessSection />
        <MaterialSection />
        <RegionsSection />
        <TrustSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
      <MobileActions />
    </>
  );
}
