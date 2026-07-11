import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdmissionHero from './components/AdmissionHero';
import EligibilitySection from './components/EligibilitySection';
import AdmissionStepsSection from './components/AdmissionStepSection';
import FeeStructureSection from './components/FeeStructureSection';
import ScholarshipsSection from './components/SchoolarshipSection';
import DocumentsSection from './components/DocumentsSection';
import AdmissionFAQ from './components/AdmissionFAQ';
import AdmissionFormSection from './components/AdmissionForm';
import AdmissionCTABanner from './components/AdmissionCTABanner';
import FloatingButtons from '@/components/FlootingButton';

export default function AdmissionPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <AdmissionHero />
        <EligibilitySection />
        <AdmissionStepsSection />
        <FeeStructureSection />
        <ScholarshipsSection />
        <DocumentsSection />
        <AdmissionFAQ />
        <AdmissionFormSection />
        <AdmissionCTABanner />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}