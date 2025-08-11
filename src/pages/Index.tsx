import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PlanTabs from '@/components/PlanTabs';
import QuickActions from '@/components/QuickActions';
import Coverage from '@/components/Coverage';
import Apps from '@/components/Apps';
import GovtOffers from '@/components/GovtOffers';
import NoticesTicker from '@/components/NoticesTicker';
import CTABand from '@/components/CTABand';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <NoticesTicker />
        <PlanTabs />
        <QuickActions />
        <Coverage />
        <Apps />
        <GovtOffers />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
