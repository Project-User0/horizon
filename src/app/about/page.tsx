import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutHero from '@/app/about/components/AboutHero';
import SchoolHistory from '@/app/about/components/SchoolHistory';
import MissionVisionSection from '@/app/about/components/MissionVisionSection';
import ManagementTeamSection from '@/app/about/components/ManagementTeamSection';
import FacultySection from '@/app/about/components/FacultySection';
import AboutAchievements from '@/app/about/components/AboutAchievements';
import FloatingButtons from '@/components/FlootingButton';

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <AboutHero />
        <MissionVisionSection />
        <SchoolHistory />
        <AboutAchievements />
        <ManagementTeamSection />
        <FacultySection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}