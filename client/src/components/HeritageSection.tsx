/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Royal heritage showcase with historical imagery
 * Timeline of royal connections, elegant card layout
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Crown, Scroll, Castle, Users, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const heritageHighlights = [
  {
    icon: Crown,
    title: "Royal Bloodline",
    description:
      "DNA evidence confirms direct descent from multiple European royal houses, establishing legitimate princely status under traditional European nobility systems.",
  },
  {
    icon: Scroll,
    title: "Historical Documentation",
    description:
      "Extensive genealogical research traces the family line through centuries of documented history, connecting to verified royal family trees.",
  },
  {
    icon: Castle,
    title: "European Connections",
    description:
      "The lineage connects to some of the most storied royal families in European history, spanning multiple kingdoms and centuries of rule.",
  },
  {
    icon: Users,
    title: "Famous Ancestors",
    description:
      "Among Dakota's ancestors are kings and queens whose names are still taught in history books around the world—monarchs who shaped the course of nations.",
  },
];

export default function HeritageSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="heritage" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian-light/20 to-obsidian" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="font-accent text-gold text-sm tracking-[0.3em] mb-4">
            THE LINEAGE
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory mb-6">
            Royal <span className="text-gold-gradient italic">Heritage</span>
          </h2>
          <div className="royal-divider w-32 mx-auto mb-6" />
          <p className="font-body text-xl text-ivory/70 max-w-2xl mx-auto">
            A bloodline that connects an American to the crowned heads of European history, verified through modern DNA science and historical records.
          </p>
        </motion.div>

        {/* Main Image and Content */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <h3 className="font-display text-3xl md:text-4xl text-ivory mb-6">
              Descendants of Kings & Queens
            </h3>

            <p className="font-body text-lg text-ivory/80 leading-relaxed mb-6">
              The European system of nobility has long recognized that royal blood passes through generations, regardless of where those descendants may live. Dakota Rea's DNA research revealed what centuries of records confirm—a direct line of descent from some of history's most famous monarchs.
            </p>

            <p className="font-body text-lg text-ivory/80 leading-relaxed mb-8">
              This isn't a distant connection or a tenuous claim. The genealogical evidence, supported by cutting-edge DNA analysis, establishes Dakota as a legitimate grandson of royalty—a prince by blood, if not by throne.
            </p>

            <blockquote className="border-l-2 border-gold pl-6 mb-8">
              <p className="font-display text-xl text-ivory italic leading-relaxed">
                "The blood of kings flows through ordinary veins. DNA has given us the power to reveal what history tried to hide."
              </p>
            </blockquote>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 border border-gold/20 bg-obsidian-light/30">
                <p className="font-display text-3xl text-gold mb-1">500+</p>
                <p className="font-accent text-xs tracking-wider text-ivory/60">YEARS OF LINEAGE</p>
              </div>
              <div className="text-center p-4 border border-gold/20 bg-obsidian-light/30">
                <p className="font-display text-3xl text-gold mb-1">12+</p>
                <p className="font-accent text-xs tracking-wider text-ivory/60">ROYAL HOUSES</p>
              </div>
              <div className="text-center p-4 border border-gold/20 bg-obsidian-light/30">
                <p className="font-display text-3xl text-gold mb-1">100%</p>
                <p className="font-accent text-xs tracking-wider text-ivory/60">DNA VERIFIED</p>
              </div>
            </div>

            {/* Family Tree CTA */}
            <Link href="/family-tree">
              <Button
                className="bg-gold hover:bg-gold-light text-obsidian font-accent tracking-wider px-8 py-6 text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,162,39,0.4)]"
              >
                <GitBranch className="w-4 h-4 mr-2" />
                EXPLORE THE FAMILY TREE
              </Button>
            </Link>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -inset-4 border border-gold/30 rounded-sm" />
              <div className="absolute -inset-8 border border-gold/10 rounded-sm" />
              <img
                src="/images/royal-heritage.jpg"
                alt="Royal heritage regalia"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Heritage Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {heritageHighlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
              className="group relative p-6 bg-obsidian-light/50 border border-gold/10 hover:border-gold/30 transition-all duration-500"
            >
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold/30" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold/30" />

              <item.icon className="w-10 h-10 text-gold mb-4 transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-display text-xl text-ivory mb-3">{item.title}</h3>
              <p className="font-body text-ivory/70 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
