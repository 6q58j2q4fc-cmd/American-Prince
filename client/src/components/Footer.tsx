/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Elegant footer with gold accents, social links, and copyright
 */

import { Crown } from "lucide-react";
import { Link } from "wouter";

const footerLinks = [
  { href: "#story", label: "The Story" },
  { href: "#book", label: "The Book" },
  { href: "#film", label: "The Film" },
  { href: "#heritage", label: "Royal Heritage" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-obsidian border-t border-gold/20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Crown className="w-8 h-8 text-gold" />
              <span className="font-accent text-xl tracking-wider text-gold-gradient">
                AMERICAN PRINCE
              </span>
            </Link>
            <p className="font-body text-ivory/60 leading-relaxed mb-6 max-w-sm">
              The extraordinary true story of Dakota Rea, an American who discovered his royal heritage through groundbreaking DNA ancestry research.
            </p>
            <p className="font-body text-sm text-ivory/40">
              Coming soon as a book and feature film.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-accent text-sm tracking-[0.2em] text-gold mb-6">
              QUICK LINKS
            </h4>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="font-body text-ivory/60 hover:text-gold transition-colors duration-300 text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h4 className="font-accent text-sm tracking-[0.2em] text-gold mb-6">
              CONTACT
            </h4>
            <div className="space-y-4">
              <p className="font-body text-ivory/60">
                For media inquiries, book rights, and film production information:
              </p>
              <a
                href="mailto:info@americanprince.org"
                className="font-body text-gold hover:text-gold-light transition-colors block"
              >
                info@americanprince.org
              </a>
              <div className="pt-4">
                <p className="font-accent text-xs tracking-[0.2em] text-ivory/40 mb-3">
                  FOLLOW THE JOURNEY
                </p>
                <div className="flex gap-4">
                  {/* Social Icons - Placeholder */}
                  {["Facebook", "Twitter", "Instagram"].map((social) => (
                    <button
                      key={social}
                      onClick={() => {}}
                      className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold/60 hover:text-gold hover:border-gold transition-all duration-300"
                      aria-label={social}
                    >
                      <span className="font-accent text-xs">{social[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-sm text-ivory/40">
              © {currentYear} American Prince. All rights reserved.
            </p>
            <div className="flex gap-6">
              <button className="font-body text-sm text-ivory/40 hover:text-gold transition-colors">
                Privacy Policy
              </button>
              <button className="font-body text-sm text-ivory/40 hover:text-gold transition-colors">
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Crown */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 opacity-5">
        <Crown className="w-32 h-32 text-gold" />
      </div>
    </footer>
  );
}
