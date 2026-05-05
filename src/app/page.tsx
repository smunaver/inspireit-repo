import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ServicesSection from '@/app/components/ServicesSection';
import StatsSection from '@/app/components/StatsSection';
import IndustriesSection from '@/app/components/IndustriesSection';
import SocialProofSection from '@/app/components/SocialProofSection';
import PricingSection from '@/app/components/PricingSection';
import CaseStudySection from '@/app/components/CaseStudySection';
import CTASection from '@/app/components/CTASection';
import FloatingChat from '@/app/components/FloatingChat';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <StatsSection />
        <IndustriesSection />
        <SocialProofSection />
        <PricingSection />
        <CaseStudySection />
        <CTASection />
      </main>
      <Footer />
      <FloatingChat />
    </>
  );
}