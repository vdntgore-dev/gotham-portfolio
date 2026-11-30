"use client";

import { EditModeProvider } from "@/context/EditModeContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import TasksDoneSection from "@/components/TasksDoneSection";
import OpenSourceContributionsSection from "@/components/OpenSourceContributionsSection";
import SkillsSection from "@/components/SkillsSection";
import TimelineSection from "@/components/TimelineSection";
import ContactSection from "@/components/ContactSection";

export default function PortfolioApp() {
  return (
    <EditModeProvider>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <TasksDoneSection />
        <OpenSourceContributionsSection />
        <SkillsSection />
        <TimelineSection />
        <ContactSection />
      </main>
    </EditModeProvider>
  );
}
