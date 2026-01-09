/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Full-screen hero with parallax castle background, dramatic typography, gold accents
 * DNA helix motif in the sky, cinematic overlay
 */

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToStory = () => {
    const element = document.querySelector("#story");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/60 to-obsidian" />

      {/* Gold Vignette Effect */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-gold/5 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-accent text-gold text-sm md:text-base tracking-[0.3em] mb-6"
          >
            A TRUE STORY OF DISCOVERY
          </motion.p>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-ivory mb-6 text-shadow-lg"
          >
            <span className="text-gold-gradient">American</span>
            <br />
            <span className="italic">Prince</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="font-body text-xl md:text-2xl lg:text-3xl text-ivory/90 mb-4 max-w-2xl mx-auto leading-relaxed"
          >
            The extraordinary true story of <span className="text-gold font-semibold">Dakota Rea</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="font-body text-lg md:text-xl text-ivory/70 mb-10 max-w-xl mx-auto"
          >
            An American who discovered he was a prince through groundbreaking DNA ancestry research
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              onClick={scrollToStory}
              className="bg-gold hover:bg-gold-light text-obsidian font-accent tracking-wider px-8 py-6 text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,162,39,0.4)]"
            >
              DISCOVER THE STORY
            </Button>
            <Button
              variant="outline"
              onClick={() => document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" })}
              className="border-gold/50 text-gold hover:bg-gold/10 font-accent tracking-wider px-8 py-6 text-base"
            >
              COMING SOON
            </Button>
          </motion.div>

          {/* Book & Film Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="mt-12 flex justify-center gap-8"
          >
            <div className="text-center">
              <p className="font-accent text-xs tracking-[0.2em] text-gold/60 mb-1">UPCOMING</p>
              <p className="font-display text-ivory/80 text-lg">Book</p>
            </div>
            <div className="w-px h-12 bg-gold/30" />
            <div className="text-center">
              <p className="font-accent text-xs tracking-[0.2em] text-gold/60 mb-1">UPCOMING</p>
              <p className="font-display text-ivory/80 text-lg">Feature Film</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={scrollToStory}
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-gold/60 hover:text-gold transition-colors"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.button>
      </motion.div>
    </section>
  );
}
