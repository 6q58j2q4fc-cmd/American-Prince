/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Main landing page combining all sections
 * Smooth scroll, parallax effects, gold accents throughout
 */

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import BookSection from "@/components/BookSection";
import FilmSection from "@/components/FilmSection";
import HeritageSection from "@/components/HeritageSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-obsidian text-ivory overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <StorySection />
        <BookSection />
        <FilmSection />
        <HeritageSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
