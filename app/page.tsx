import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { GoalSelector } from "@/components/home/GoalSelector";
import { EquipmentSelector } from "@/components/home/EquipmentSelector";
import { TrainerSection } from "@/components/home/TrainerSection";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <HowItWorks />
      <GoalSelector />
      <EquipmentSelector />
      <TrainerSection />
      <Testimonials />
      <Footer />
    </main>
  );
}