"use client";
import FeaturesSectionDemo from "@/components/features-section-demo-3";
// import FeaturesSectionDemo from "@/components/features-section-demo-1";
import { CTA } from "@/components/Landing/CTA";
import { Features } from "@/components/Landing/Features";
import { FeaturesForCitizen } from "@/components/Landing/FeaturesForCitizen";
import { Footer } from "@/components/Landing/Footer";
import Foundation from "@/components/Landing/Foundation";
// import { Foundation } from "@/components/Landing/Foundation";
// import { Foundation } from "@/components/Landing/Foundation";
import { Hero } from "@/components/Landing/Hero";
// import Hero from "@/components/Landing/Hero";
import { ProblemSection } from "@/components/Landing/ProblemSection";
import { SocialProof } from "@/components/Landing/SocialProof";
// import { Footer } from "react-day-picker";

export default function Home() {
  return (
    <main className="flex flex-col items-center bg-slate-50 text-slate-800">
      <Hero />
      <SocialProof />
      <ProblemSection />
      <FeaturesForCitizen />
      <Features />
      <Foundation />
      {/* <FeaturesSectionDemo /> */}
      <CTA />
      <Footer />
    </main>
  );
}
