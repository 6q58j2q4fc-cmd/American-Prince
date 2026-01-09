/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Header with gold accents, Cinzel typography for logo, transparent to solid on scroll
 */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Crown, GitBranch } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#story", label: "The Story", type: "anchor" },
  { href: "#book", label: "The Book", type: "anchor" },
  { href: "#film", label: "The Film", type: "anchor" },
  { href: "#heritage", label: "Royal Heritage", type: "anchor" },
  { href: "/family-tree", label: "Family Tree", type: "route" },
  { href: "#contact", label: "Contact", type: "anchor" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string, type: string) => {
    if (type === "anchor") {
      // If we're not on the home page, navigate there first
      if (location !== "/") {
        window.location.href = "/" + href;
      } else {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-obsidian/95 backdrop-blur-md border-b border-gold/20"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <Crown className="w-8 h-8 text-gold transition-transform duration-300 group-hover:scale-110" />
            <span className="font-accent text-xl md:text-2xl tracking-wider text-gold-gradient">
              AMERICAN PRINCE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              link.type === "route" ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-accent text-sm tracking-widest transition-colors duration-300 relative group flex items-center gap-1.5 ${
                    location === link.href ? 'text-gold' : 'text-ivory/80 hover:text-gold'
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                    location === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              ) : (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href, link.type)}
                  className="font-accent text-sm tracking-widest text-ivory/80 hover:text-gold transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </button>
              )
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-ivory hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-obsidian/98 backdrop-blur-md border-t border-gold/20"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                link.type === "route" ? (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`font-accent text-lg tracking-widest transition-colors duration-300 text-left py-2 border-b border-gold/10 flex items-center gap-2 ${
                        location === link.href ? 'text-gold' : 'text-ivory/80 hover:text-gold'
                      }`}
                    >
                      <GitBranch className="w-4 h-4" />
                      {link.label}
                    </Link>
                  </motion.div>
                ) : (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleNavClick(link.href, link.type)}
                    className="font-accent text-lg tracking-widest text-ivory/80 hover:text-gold transition-colors duration-300 text-left py-2 border-b border-gold/10"
                  >
                    {link.label}
                  </motion.button>
                )
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
