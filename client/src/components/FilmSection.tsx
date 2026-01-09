/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Film promotional section with cinematic imagery, trailer placeholder
 * Full-width dramatic presentation
 * Now integrated with tRPC for real backend notifications
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Film, Play, Bell, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function FilmSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  // Film notification mutation
  const filmNotifyMutation = trpc.subscribe.filmNotify.useMutation({
    onSuccess: (data) => {
      if (data.success) {
        toast.success("Thank you! You'll be notified about film updates.", {
          description: "We'll keep you informed about release dates and screenings.",
        });
        setEmail("");
        setDialogOpen(false);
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

  const handleTrailerClick = () => {
    toast.info("Trailer coming soon!", {
      description: "The official trailer is currently in production.",
    });
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    filmNotifyMutation.mutate({ email });
  };

  return (
    <section id="film" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/film-feature.jpg"
          alt="Film scene"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/50" />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <div className="max-w-3xl">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <Film className="w-6 h-6 text-gold" />
            <p className="font-accent text-gold text-sm tracking-[0.3em]">THE FEATURE FILM</p>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-7xl text-ivory mb-6 text-shadow-lg"
          >
            Coming to the
            <br />
            <span className="text-gold-gradient italic">Big Screen</span>
          </motion.h2>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-body text-2xl md:text-3xl text-ivory/90 mb-4 italic"
          >
            "Some stories are too extraordinary for words alone."
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="royal-divider w-24 mb-8" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-body text-lg text-ivory/80 leading-relaxed mb-6"
          >
            The incredible true story of Dakota Rea is being adapted into a major feature film. From the moment of discovery to the revelation of royal heritage, this cinematic journey will bring audiences into the heart of one man's extraordinary transformation.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-lg text-ivory/80 leading-relaxed mb-10"
          >
            Experience the drama, the mystery, and the ultimate revelation as DNA science meets royal history in this compelling biographical drama.
          </motion.p>

          {/* Film Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-8 mb-10"
          >
            <div>
              <p className="font-accent text-xs tracking-[0.2em] text-gold/60 mb-1">GENRE</p>
              <p className="font-display text-ivory text-lg">Biographical Drama</p>
            </div>
            <div>
              <p className="font-accent text-xs tracking-[0.2em] text-gold/60 mb-1">STATUS</p>
              <p className="font-display text-ivory text-lg">In Development</p>
            </div>
            <div>
              <p className="font-accent text-xs tracking-[0.2em] text-gold/60 mb-1">BASED ON</p>
              <p className="font-display text-ivory text-lg">True Story</p>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              onClick={handleTrailerClick}
              className="bg-gold hover:bg-gold-light text-obsidian font-accent tracking-wider px-8 py-6 text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,162,39,0.4)]"
            >
              <Play className="w-4 h-4 mr-2" />
              WATCH TRAILER
            </Button>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="border-gold/50 text-gold hover:bg-gold/10 font-accent tracking-wider px-8 py-6 text-base"
                >
                  <Bell className="w-4 h-4 mr-2" />
                  GET UPDATES
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-obsidian border-gold/30 text-ivory">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-gold">Get Film Updates</DialogTitle>
                  <DialogDescription className="font-body text-ivory/70">
                    Enter your email to receive updates about the American Prince feature film, including release dates and screenings.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleNotifySubmit} className="space-y-4 mt-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={filmNotifyMutation.isPending}
                    className="bg-obsidian-light/50 border-gold/30 text-ivory placeholder:text-ivory/40 focus:border-gold h-12 font-body"
                  />
                  <Button
                    type="submit"
                    disabled={filmNotifyMutation.isPending}
                    className="w-full bg-gold hover:bg-gold-light text-obsidian font-accent tracking-wider py-6 text-base"
                  >
                    {filmNotifyMutation.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Bell className="w-4 h-4 mr-2" />
                    )}
                    {filmNotifyMutation.isPending ? "SUBSCRIBING..." : "GET UPDATES"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
