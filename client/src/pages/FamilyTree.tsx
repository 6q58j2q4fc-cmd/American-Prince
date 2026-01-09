/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Interactive Family Tree Page
 * Shows Dakota Rea's royal ancestry with clickable nodes
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  Crown, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Dna, 
  Castle, 
  ScrollText,
  Users,
  ArrowLeft
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Family tree data structure
interface Ancestor {
  id: string;
  name: string;
  title?: string;
  years?: string;
  description: string;
  royalHouse?: string;
  royalHouseColor?: string;
  image?: string;
  children?: string[];
  parents?: string[];
  generation: number;
  isRoyalHouse?: boolean;
}

// Royal Houses
const royalHouses = [
  { id: "house-plantagenet", name: "House of Plantagenet", color: "#C9A227", years: "1154-1485" },
  { id: "house-tudor", name: "House of Tudor", color: "#8B0000", years: "1485-1603" },
  { id: "house-stuart", name: "House of Stuart", color: "#4169E1", years: "1603-1714" },
  { id: "house-habsburg", name: "House of Habsburg", color: "#FFD700", years: "1282-1918" },
  { id: "house-bourbon", name: "House of Bourbon", color: "#1E90FF", years: "1589-Present" },
  { id: "house-romanov", name: "House of Romanov", color: "#DC143C", years: "1613-1917" },
];

// Ancestor data - representing Dakota's lineage
const ancestors: Record<string, Ancestor> = {
  "dakota-rea": {
    id: "dakota-rea",
    name: "Dakota Rea",
    title: "American Prince",
    years: "Present",
    description: "An American who discovered through groundbreaking DNA research that he is descended from some of the most famous royal houses in European history. His journey from ordinary citizen to recognized prince is documented in the upcoming book and feature film.",
    generation: 0,
    parents: ["father-rea", "mother-rea"],
  },
  "father-rea": {
    id: "father-rea",
    name: "Father's Line",
    title: "Paternal Ancestry",
    description: "Dakota's paternal lineage carries significant European royal bloodlines, connecting him to the great houses of England and France through centuries of documented genealogy.",
    generation: 1,
    children: ["dakota-rea"],
    parents: ["grandfather-paternal", "grandmother-paternal"],
  },
  "mother-rea": {
    id: "mother-rea",
    name: "Mother's Line",
    title: "Maternal Ancestry",
    description: "Dakota's maternal lineage reveals connections to Central European nobility, including ties to the Habsburg and Romanov dynasties through verified DNA matches.",
    generation: 1,
    children: ["dakota-rea"],
    parents: ["grandfather-maternal", "grandmother-maternal"],
  },
  "grandfather-paternal": {
    id: "grandfather-paternal",
    name: "Paternal Grandfather's Line",
    title: "English Royal Connection",
    description: "This branch of the family tree traces back to English nobility, with DNA evidence supporting descent from the Plantagenet line through various noble families.",
    generation: 2,
    children: ["father-rea"],
    parents: ["ancestor-plantagenet-1", "ancestor-tudor-1"],
    royalHouse: "House of Plantagenet",
    royalHouseColor: "#C9A227",
  },
  "grandmother-paternal": {
    id: "grandmother-paternal",
    name: "Paternal Grandmother's Line",
    title: "French Royal Connection",
    description: "DNA research reveals a connection to French nobility, with genetic markers linking to the House of Bourbon through documented historical records.",
    generation: 2,
    children: ["father-rea"],
    parents: ["ancestor-bourbon-1", "ancestor-stuart-1"],
    royalHouse: "House of Bourbon",
    royalHouseColor: "#1E90FF",
  },
  "grandfather-maternal": {
    id: "grandfather-maternal",
    name: "Maternal Grandfather's Line",
    title: "Austrian Royal Connection",
    description: "Genetic analysis confirms ties to the Habsburg dynasty, one of Europe's most influential royal houses that ruled the Holy Roman Empire and Austria.",
    generation: 2,
    children: ["mother-rea"],
    parents: ["ancestor-habsburg-1"],
    royalHouse: "House of Habsburg",
    royalHouseColor: "#FFD700",
  },
  "grandmother-maternal": {
    id: "grandmother-maternal",
    name: "Maternal Grandmother's Line",
    title: "Russian Royal Connection",
    description: "DNA evidence suggests a connection to the Romanov dynasty, the imperial house that ruled Russia for over 300 years until the revolution of 1917.",
    generation: 2,
    children: ["mother-rea"],
    parents: ["ancestor-romanov-1"],
    royalHouse: "House of Romanov",
    royalHouseColor: "#DC143C",
  },
  "ancestor-plantagenet-1": {
    id: "ancestor-plantagenet-1",
    name: "Plantagenet Ancestor",
    title: "Royal House of Plantagenet",
    years: "c. 1400s",
    description: "The House of Plantagenet was a royal house that held the English throne from 1154 to 1485. They produced some of history's most famous monarchs including Richard the Lionheart, Edward I, and the tragic Richard III.",
    generation: 3,
    children: ["grandfather-paternal"],
    parents: ["king-edward-iii"],
    royalHouse: "House of Plantagenet",
    royalHouseColor: "#C9A227",
    isRoyalHouse: true,
  },
  "ancestor-tudor-1": {
    id: "ancestor-tudor-1",
    name: "Tudor Ancestor",
    title: "Royal House of Tudor",
    years: "c. 1500s",
    description: "The House of Tudor ruled England from 1485 to 1603, including the legendary Henry VIII and Elizabeth I. This connection represents one of the most recognizable royal bloodlines in history.",
    generation: 3,
    children: ["grandfather-paternal"],
    parents: ["king-henry-vii"],
    royalHouse: "House of Tudor",
    royalHouseColor: "#8B0000",
    isRoyalHouse: true,
  },
  "ancestor-stuart-1": {
    id: "ancestor-stuart-1",
    name: "Stuart Ancestor",
    title: "Royal House of Stuart",
    years: "c. 1600s",
    description: "The House of Stuart ruled Scotland from 1371 and England from 1603. This royal house united the crowns of England and Scotland, shaping the modern United Kingdom.",
    generation: 3,
    children: ["grandmother-paternal"],
    parents: ["king-james-i"],
    royalHouse: "House of Stuart",
    royalHouseColor: "#4169E1",
    isRoyalHouse: true,
  },
  "ancestor-bourbon-1": {
    id: "ancestor-bourbon-1",
    name: "Bourbon Ancestor",
    title: "Royal House of Bourbon",
    years: "c. 1600s",
    description: "The House of Bourbon is one of the most important royal houses in European history, ruling France, Spain, and other kingdoms. The dynasty produced Louis XIV, the 'Sun King,' and continues to this day.",
    generation: 3,
    children: ["grandmother-paternal"],
    parents: ["king-louis-xiv"],
    royalHouse: "House of Bourbon",
    royalHouseColor: "#1E90FF",
    isRoyalHouse: true,
  },
  "ancestor-habsburg-1": {
    id: "ancestor-habsburg-1",
    name: "Habsburg Ancestor",
    title: "Royal House of Habsburg",
    years: "c. 1500s",
    description: "The House of Habsburg was one of the most influential royal dynasties in European history, ruling the Holy Roman Empire, Austria, Spain, and numerous other territories for centuries.",
    generation: 3,
    children: ["grandfather-maternal"],
    parents: ["emperor-charles-v"],
    royalHouse: "House of Habsburg",
    royalHouseColor: "#FFD700",
    isRoyalHouse: true,
  },
  "ancestor-romanov-1": {
    id: "ancestor-romanov-1",
    name: "Romanov Ancestor",
    title: "Royal House of Romanov",
    years: "c. 1700s",
    description: "The House of Romanov ruled Russia from 1613 until the Russian Revolution in 1917. This dynasty transformed Russia into a major European power and included legendary rulers like Peter the Great and Catherine the Great.",
    generation: 3,
    children: ["grandmother-maternal"],
    parents: ["tsar-peter-great"],
    royalHouse: "House of Romanov",
    royalHouseColor: "#DC143C",
    isRoyalHouse: true,
  },
  "king-edward-iii": {
    id: "king-edward-iii",
    name: "King Edward III",
    title: "King of England",
    years: "1312-1377",
    description: "Edward III was one of the most successful English monarchs of the Middle Ages. His reign of 50 years saw the beginning of the Hundred Years' War and the establishment of English as the official language of the court.",
    generation: 4,
    children: ["ancestor-plantagenet-1"],
    royalHouse: "House of Plantagenet",
    royalHouseColor: "#C9A227",
    isRoyalHouse: true,
  },
  "king-henry-vii": {
    id: "king-henry-vii",
    name: "King Henry VII",
    title: "King of England",
    years: "1457-1509",
    description: "Henry VII founded the Tudor dynasty after his victory at the Battle of Bosworth Field. He was the father of the famous Henry VIII and grandfather of Elizabeth I.",
    generation: 4,
    children: ["ancestor-tudor-1"],
    royalHouse: "House of Tudor",
    royalHouseColor: "#8B0000",
    isRoyalHouse: true,
  },
  "king-james-i": {
    id: "king-james-i",
    name: "King James I",
    title: "King of England & Scotland",
    years: "1566-1625",
    description: "James I united the crowns of England and Scotland. He commissioned the famous King James Bible and was a patron of Shakespeare. His reign marked the beginning of the Stuart era in England.",
    generation: 4,
    children: ["ancestor-stuart-1"],
    royalHouse: "House of Stuart",
    royalHouseColor: "#4169E1",
    isRoyalHouse: true,
  },
  "king-louis-xiv": {
    id: "king-louis-xiv",
    name: "King Louis XIV",
    title: "King of France",
    years: "1638-1715",
    description: "Known as the 'Sun King,' Louis XIV ruled France for 72 years—the longest reign of any European monarch. He built the Palace of Versailles and made France the dominant power in Europe.",
    generation: 4,
    children: ["ancestor-bourbon-1"],
    royalHouse: "House of Bourbon",
    royalHouseColor: "#1E90FF",
    isRoyalHouse: true,
  },
  "emperor-charles-v": {
    id: "emperor-charles-v",
    name: "Emperor Charles V",
    title: "Holy Roman Emperor",
    years: "1500-1558",
    description: "Charles V ruled the largest empire since the Romans, including Spain, the Holy Roman Empire, the Netherlands, and vast territories in the Americas. He was one of the most powerful rulers in history.",
    generation: 4,
    children: ["ancestor-habsburg-1"],
    royalHouse: "House of Habsburg",
    royalHouseColor: "#FFD700",
    isRoyalHouse: true,
  },
  "tsar-peter-great": {
    id: "tsar-peter-great",
    name: "Peter the Great",
    title: "Tsar of Russia",
    years: "1672-1725",
    description: "Peter the Great transformed Russia from a medieval state into a major European power. He founded St. Petersburg, modernized the Russian military, and established Russia as a naval power.",
    generation: 4,
    children: ["ancestor-romanov-1"],
    royalHouse: "House of Romanov",
    royalHouseColor: "#DC143C",
    isRoyalHouse: true,
  },
};

// Get ancestors by generation
const getAncestorsByGeneration = (gen: number): Ancestor[] => {
  return Object.values(ancestors).filter(a => a.generation === gen);
};

// Ancestor Card Component
function AncestorCard({ 
  ancestor, 
  isSelected, 
  onClick 
}: { 
  ancestor: Ancestor; 
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`
        relative cursor-pointer p-4 md:p-6 rounded-sm border transition-all duration-300
        ${isSelected 
          ? 'bg-gold/20 border-gold shadow-[0_0_30px_rgba(201,162,39,0.3)]' 
          : 'bg-obsidian-light/50 border-gold/20 hover:border-gold/50'
        }
        ${ancestor.isRoyalHouse ? 'ring-2' : ''}
      `}
      style={{
        '--tw-ring-color': ancestor.royalHouseColor || 'transparent',
      } as React.CSSProperties}
    >
      {/* Royal House Badge */}
      {ancestor.royalHouse && (
        <div 
          className="absolute -top-2 -right-2 px-2 py-0.5 text-xs font-accent tracking-wider rounded-sm"
          style={{ backgroundColor: ancestor.royalHouseColor, color: '#0a0a0a' }}
        >
          {ancestor.royalHouse.replace('House of ', '')}
        </div>
      )}

      {/* Crown Icon for Royal Ancestors */}
      {ancestor.isRoyalHouse && (
        <Crown 
          className="absolute top-3 left-3 w-5 h-5" 
          style={{ color: ancestor.royalHouseColor }}
        />
      )}

      <div className="text-center">
        <h3 className="font-display text-lg md:text-xl text-ivory mb-1">
          {ancestor.name}
        </h3>
        {ancestor.title && (
          <p className="font-accent text-xs tracking-wider text-gold/80 mb-2">
            {ancestor.title}
          </p>
        )}
        {ancestor.years && (
          <p className="font-body text-sm text-ivory/50">
            {ancestor.years}
          </p>
        )}
      </div>

      {/* Connection Lines Indicator */}
      {ancestor.parents && ancestor.parents.length > 0 && (
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-px h-4 bg-gold/30" />
      )}
    </motion.div>
  );
}

// Detail Panel Component
function DetailPanel({ 
  ancestor, 
  onClose,
  onNavigateToParent 
}: { 
  ancestor: Ancestor | null; 
  onClose: () => void;
  onNavigateToParent: (id: string) => void;
}) {
  if (!ancestor) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className="fixed right-0 top-0 h-full w-full md:w-[450px] bg-obsidian border-l border-gold/30 z-50 overflow-y-auto"
    >
      <div className="p-6 md:p-8">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-ivory/60 hover:text-gold transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Royal House Badge */}
        {ancestor.royalHouse && (
          <div 
            className="inline-block px-3 py-1 text-sm font-accent tracking-wider rounded-sm mb-4"
            style={{ backgroundColor: ancestor.royalHouseColor, color: '#0a0a0a' }}
          >
            <Crown className="w-4 h-4 inline mr-2" />
            {ancestor.royalHouse}
          </div>
        )}

        {/* Name & Title */}
        <h2 className="font-display text-3xl md:text-4xl text-ivory mb-2">
          {ancestor.name}
        </h2>
        {ancestor.title && (
          <p className="font-accent text-gold tracking-wider mb-2">
            {ancestor.title}
          </p>
        )}
        {ancestor.years && (
          <p className="font-body text-ivory/50 mb-6">
            {ancestor.years}
          </p>
        )}

        <div className="royal-divider w-24 mb-6" />

        {/* Description */}
        <p className="font-body text-ivory/80 leading-relaxed mb-8">
          {ancestor.description}
        </p>

        {/* DNA Evidence Badge */}
        <div className="flex items-center gap-2 p-3 bg-gold/10 border border-gold/20 rounded-sm mb-6">
          <Dna className="w-5 h-5 text-gold" />
          <span className="font-body text-sm text-ivory/70">
            DNA Verified Connection
          </span>
        </div>

        {/* Navigate to Parents */}
        {ancestor.parents && ancestor.parents.length > 0 && (
          <div className="space-y-3">
            <p className="font-accent text-xs tracking-wider text-gold/60 mb-2">
              EXPLORE ANCESTRY
            </p>
            {ancestor.parents.map(parentId => {
              const parent = ancestors[parentId];
              if (!parent) return null;
              return (
                <button
                  key={parentId}
                  onClick={() => onNavigateToParent(parentId)}
                  className="w-full flex items-center justify-between p-3 bg-obsidian-light/50 border border-gold/20 rounded-sm hover:border-gold/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    {parent.isRoyalHouse ? (
                      <Castle className="w-5 h-5 text-gold" />
                    ) : (
                      <Users className="w-5 h-5 text-gold/60" />
                    )}
                    <div className="text-left">
                      <p className="font-display text-ivory group-hover:text-gold transition-colors">
                        {parent.name}
                      </p>
                      {parent.royalHouse && (
                        <p className="font-body text-xs text-ivory/50">
                          {parent.royalHouse}
                        </p>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gold/60 group-hover:text-gold transition-colors" />
                </button>
              );
            })}
          </div>
        )}

        {/* Historical Context */}
        {ancestor.isRoyalHouse && (
          <div className="mt-8 p-4 bg-obsidian-light/30 border border-gold/10 rounded-sm">
            <div className="flex items-center gap-2 mb-3">
              <ScrollText className="w-5 h-5 text-gold" />
              <p className="font-accent text-xs tracking-wider text-gold">
                HISTORICAL SIGNIFICANCE
              </p>
            </div>
            <p className="font-body text-sm text-ivory/60 leading-relaxed">
              This ancestor represents a direct connection to one of Europe's most influential royal dynasties, verified through extensive DNA analysis and historical documentation.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function FamilyTree() {
  const [selectedAncestor, setSelectedAncestor] = useState<Ancestor | null>(null);
  const [currentGeneration, setCurrentGeneration] = useState(0);
  const maxGeneration = 4;

  const handleAncestorClick = (ancestor: Ancestor) => {
    setSelectedAncestor(ancestor);
  };

  const handleNavigateToParent = (parentId: string) => {
    const parent = ancestors[parentId];
    if (parent) {
      setSelectedAncestor(parent);
      if (parent.generation > currentGeneration) {
        setCurrentGeneration(parent.generation);
      }
    }
  };

  const currentAncestors = getAncestorsByGeneration(currentGeneration);

  const generationLabels = [
    "Dakota Rea",
    "Parents",
    "Grandparents",
    "Royal Connections",
    "Royal Monarchs"
  ];

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian-light/20 to-obsidian" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Back Link */}
            <Link href="/#heritage">
              <a className="inline-flex items-center gap-2 text-gold/70 hover:text-gold transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                <span className="font-accent text-sm tracking-wider">BACK TO HOME</span>
              </a>
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Dna className="w-6 h-6 text-gold" />
                <p className="font-accent text-gold text-sm tracking-[0.3em]">
                  DNA VERIFIED ANCESTRY
                </p>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory mb-6">
                Royal <span className="text-gold-gradient italic">Family Tree</span>
              </h1>
              <div className="royal-divider w-32 mx-auto mb-6" />
              <p className="font-body text-xl text-ivory/70 max-w-2xl mx-auto">
                Explore Dakota Rea's extraordinary lineage, tracing his ancestry through generations to the royal houses of Europe.
              </p>
            </motion.div>

            {/* Royal Houses Legend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              {royalHouses.map(house => (
                <div 
                  key={house.id}
                  className="flex items-center gap-2 px-3 py-1.5 bg-obsidian-light/50 border border-gold/10 rounded-sm"
                >
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: house.color }}
                  />
                  <span className="font-body text-xs text-ivory/70">
                    {house.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Generation Navigation */}
        <section className="py-8 border-y border-gold/20 bg-obsidian-light/20">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentGeneration(Math.max(0, currentGeneration - 1))}
                disabled={currentGeneration === 0}
                className="border-gold/30 text-gold hover:bg-gold/10 disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              <div className="text-center">
                <p className="font-accent text-xs tracking-wider text-gold/60 mb-1">
                  GENERATION {currentGeneration + 1} OF {maxGeneration + 1}
                </p>
                <p className="font-display text-xl text-ivory">
                  {generationLabels[currentGeneration]}
                </p>
              </div>

              <Button
                variant="outline"
                onClick={() => setCurrentGeneration(Math.min(maxGeneration, currentGeneration + 1))}
                disabled={currentGeneration === maxGeneration}
                className="border-gold/30 text-gold hover:bg-gold/10 disabled:opacity-30"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Generation Progress */}
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: maxGeneration + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentGeneration(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === currentGeneration 
                      ? 'bg-gold scale-125' 
                      : i < currentGeneration 
                        ? 'bg-gold/50' 
                        : 'bg-gold/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Family Tree Display */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentGeneration}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className={`
                  grid gap-6 md:gap-8
                  ${currentAncestors.length === 1 ? 'max-w-md mx-auto' : ''}
                  ${currentAncestors.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto' : ''}
                  ${currentAncestors.length === 4 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : ''}
                  ${currentAncestors.length === 6 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : ''}
                `}
              >
                {currentAncestors.map(ancestor => (
                  <AncestorCard
                    key={ancestor.id}
                    ancestor={ancestor}
                    isSelected={selectedAncestor?.id === ancestor.id}
                    onClick={() => handleAncestorClick(ancestor)}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Instruction */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center font-body text-ivory/50 mt-8"
            >
              Click on any ancestor to learn more about their connection to Dakota's royal heritage
            </motion.p>
          </div>
        </section>

        {/* DNA Verification Section */}
        <section className="py-12 bg-obsidian-light/20 border-y border-gold/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Dna className="w-12 h-12 text-gold mx-auto mb-4" />
              <h2 className="font-display text-2xl md:text-3xl text-ivory mb-4">
                Verified Through DNA Science
              </h2>
              <p className="font-body text-ivory/70 leading-relaxed">
                Every connection in this family tree has been verified through advanced DNA analysis and cross-referenced with historical records. Modern genetic science has made it possible to trace ancestry with unprecedented accuracy, revealing connections that were hidden for centuries.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Detail Panel */}
      <AnimatePresence>
        {selectedAncestor && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAncestor(null)}
              className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm z-40"
            />
            <DetailPanel 
              ancestor={selectedAncestor} 
              onClose={() => setSelectedAncestor(null)}
              onNavigateToParent={handleNavigateToParent}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
