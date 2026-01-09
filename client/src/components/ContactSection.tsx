/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Contact and newsletter signup section
 * Elegant form with gold accents
 * Now integrated with tRPC for real backend submissions
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Send, Crown, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  // Newsletter subscription mutation
  const newsletterMutation = trpc.subscribe.newsletter.useMutation({
    onSuccess: (data) => {
      if (data.success) {
        toast.success("Thank you for subscribing!", {
          description: "You'll receive updates about the book and film.",
        });
        setNewsletterEmail("");
      } else {
        toast.error("Subscription failed", {
          description: data.message,
        });
      }
    },
    onError: (error) => {
      toast.error("Subscription failed", {
        description: error.message,
      });
    },
  });

  // Contact form mutation
  const contactMutation = trpc.contact.send.useMutation({
    onSuccess: (data) => {
      if (data.success) {
        toast.success("Message sent!", {
          description: "We'll get back to you as soon as possible.",
        });
        setContactName("");
        setContactEmail("");
        setContactMessage("");
      } else {
        toast.error("Failed to send message", {
          description: data.message,
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to send message", {
        description: error.message,
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) {
      toast.error("Please enter your email address");
      return;
    }
    newsletterMutation.mutate({ email: newsletterEmail });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) {
      toast.error("Please fill in all fields");
      return;
    }
    contactMutation.mutate({
      name: contactName,
      email: contactEmail,
      message: contactMessage,
    });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-obsidian-light/30">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="container mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-accent text-gold text-sm tracking-[0.3em] mb-4">
            STAY CONNECTED
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory mb-6">
            Join the <span className="text-gold-gradient italic">Journey</span>
          </h2>
          <div className="royal-divider w-32 mx-auto mb-6" />
          <p className="font-body text-xl text-ivory/70 max-w-2xl mx-auto">
            Be the first to know about book releases, film updates, and exclusive behind-the-scenes content.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative p-8 md:p-10 bg-obsidian border border-gold/20"
          >
            <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold/40" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gold/40" />

            <div className="flex items-center gap-3 mb-6">
              <Mail className="w-6 h-6 text-gold" />
              <h3 className="font-display text-2xl text-ivory">Newsletter</h3>
            </div>

            <p className="font-body text-ivory/70 mb-8">
              Subscribe to receive exclusive updates about the American Prince book and feature film, including release dates, special events, and behind-the-scenes content.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                disabled={newsletterMutation.isPending}
                className="bg-obsidian-light/50 border-gold/30 text-ivory placeholder:text-ivory/40 focus:border-gold h-12 font-body"
              />
              <Button
                type="submit"
                disabled={newsletterMutation.isPending}
                className="w-full bg-gold hover:bg-gold-light text-obsidian font-accent tracking-wider py-6 text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,162,39,0.4)]"
              >
                {newsletterMutation.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Crown className="w-4 h-4 mr-2" />
                )}
                {newsletterMutation.isPending ? "SUBSCRIBING..." : "SUBSCRIBE"}
              </Button>
            </form>

            <p className="font-body text-xs text-ivory/50 mt-4 text-center">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative p-8 md:p-10 bg-obsidian border border-gold/20"
          >
            <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold/40" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gold/40" />

            <div className="flex items-center gap-3 mb-6">
              <Send className="w-6 h-6 text-gold" />
              <h3 className="font-display text-2xl text-ivory">Get in Touch</h3>
            </div>

            <p className="font-body text-ivory/70 mb-8">
              Have questions about the book, film, or Dakota's story? We'd love to hear from you. Media inquiries are also welcome.
            </p>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <Input
                type="text"
                placeholder="Your name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                disabled={contactMutation.isPending}
                className="bg-obsidian-light/50 border-gold/30 text-ivory placeholder:text-ivory/40 focus:border-gold h-12 font-body"
              />
              <Input
                type="email"
                placeholder="Your email address"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                disabled={contactMutation.isPending}
                className="bg-obsidian-light/50 border-gold/30 text-ivory placeholder:text-ivory/40 focus:border-gold h-12 font-body"
              />
              <Textarea
                placeholder="Your message"
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                rows={4}
                disabled={contactMutation.isPending}
                className="bg-obsidian-light/50 border-gold/30 text-ivory placeholder:text-ivory/40 focus:border-gold font-body resize-none"
              />
              <Button
                type="submit"
                variant="outline"
                disabled={contactMutation.isPending}
                className="w-full border-gold/50 text-gold hover:bg-gold/10 font-accent tracking-wider py-6 text-base"
              >
                {contactMutation.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                {contactMutation.isPending ? "SENDING..." : "SEND MESSAGE"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
