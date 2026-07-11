import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import WelcomeSection from '@/app/components/WelcomeSection';
import WhyChooseSection from '@/app/components/WhyChooseSection';
import FacilitiesSection from '@/app/components/FacilitiesSection';
import EventsSection from '@/app/components/EventsSection';
import NewsSection from '@/app/components/NewsSection';
import AdmissionProcessSection from '@/app/components/AdmissionProcessSection';
import GallerySection from '@/app/components/GallerySection';
import InquiryFormSection from '@/app/components/InquiryFormSection';
import FAQSection from '@/app/components/FAQSection';
import ContactSection from '@/app/components/ContactSection';
import EnrollmentCTA from '@/app/components/EnrollmentCTA';
import PartnerLogos from '@/app/components/PartnerLogos';
import AcademicProgramsSection from './components/AcademicProgramSection';
import AchievementsSection from './components/AchievementSection';
import PrincipalSection from './components/PrincipleSection';
import TestimonialsSection from './components/TestimonialSection';
import FloatingButtons from '@/components/FlootingButton';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <WelcomeSection />
        <WhyChooseSection />
        <AcademicProgramsSection />
        <FacilitiesSection />
        <AchievementsSection />
        <PrincipalSection />
        <GallerySection />
        <TestimonialsSection />
        <EventsSection />
        <NewsSection />
        <AdmissionProcessSection />
        <EnrollmentCTA />
        <PartnerLogos />
        <FAQSection />
        <InquiryFormSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}