/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Asymmetric layout with DNA discovery imagery, layered revelation of the story
 * Gold filigree borders, dramatic typography
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Dna, Crown, BookOpen, Sparkles } from "lucide-react";

const storyPoints = [
  {
    icon: Dna,
    title: "The Discovery",
    description:
      "Through groundbreaking ancestry DNA research, Dakota Rea uncovered a truth that would change his life forever—a direct bloodline connection to European royalty.",
  },
  {
    icon: Crown,
    title: "Royal Lineage",
    description:
      "The DNA evidence revealed Dakota as a grandson of some of history's most famous kings and queens, establishing his legitimate claim to princely status under the European system.",
  },
  {
    icon: BookOpen,
    title: "An American Story",
    description:
      "Born and raised in America, Dakota's journey from ordinary citizen to discovering his extraordinary heritage represents the ultimate American dream—one written in his very DNA.",
  },
  {
    icon: Sparkles,
    title: "A Legacy Revealed",
    description:
      "This remarkable true story bridges continents and centuries, connecting modern America to the grand courts of European history through the unbreakable thread of genetics.",
  },
];

export default function StorySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A227' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="font-accent text-gold text-sm tracking-[0.3em] mb-4">
            THE JOURNEY
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory mb-6">
            A Story Written in <span className="text-gold-gradient italic">Blood</span>
          </h2>
          <div className="royal-divider w-32 mx-auto mb-6" />
          <p className="font-body text-xl text-ivory/70 max-w-2xl mx-auto">
            What began as a simple curiosity about ancestry became a revelation that would rewrite one man's understanding of his place in history.
          </p>
        </motion.div>

        {/* Main Content - Asymmetric Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -inset-4 border border-gold/30 rounded-sm" />
              <div className="absolute -inset-8 border border-gold/10 rounded-sm" />
              <img
                src="/images/dna-discovery.jpg"
                alt="DNA ancestry discovery visualization"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <blockquote className="border-l-2 border-gold pl-6 mb-8">
              <p className="font-display text-2xl md:text-3xl text-ivory italic leading-relaxed">
                "The DNA doesn't lie. What it revealed was beyond anything I could have imagined—a direct connection to the crowned heads of Europe."
              </p>
              <cite className="font-accent text-gold text-sm tracking-wider mt-4 block not-italic">
                — DAKOTA REA
              </cite>
            </blockquote>

            <p className="font-body text-lg text-ivory/80 leading-relaxed mb-6">
              Dakota Rea's journey began like millions of others—with a simple DNA test kit and a curiosity about his family's past. But unlike most, the results would unveil a heritage stretching back through centuries of European royalty, connecting him by blood to some of history's most legendary monarchs.
            </p>

            <p className="font-body text-lg text-ivory/80 leading-relaxed">
              Through meticulous genealogical research and cutting-edge DNA analysis, Dakota discovered that he is a legitimate prince under the European system of nobility—a grandson of famous kings and queens whose names still echo through the halls of history.
            </p>
          </motion.div>
        </div>

        {/* Story Points Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {storyPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
              className="group relative p-6 bg-obsidian-light/50 border border-gold/10 hover:border-gold/30 transition-all duration-500"
            >
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold/30" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold/30" />

              <point.icon className="w-10 h-10 text-gold mb-4 transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-display text-xl text-ivory mb-3">{point.title}</h3>
              <p className="font-body text-ivory/70 leading-relaxed">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
