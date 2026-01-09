/*
 * DESIGN: "Regal Noir" - Cinematic Dark Elegance
 * Book promotional section with elegant imagery, pre-order CTA
 * Split layout with book mockup and description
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
import { BookOpen, Bell, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function BookSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  // Book notification mutation
  const bookNotifyMutation = trpc.subscribe.bookNotify.useMutation({
    onSuccess: (data) => {
      if (data.success) {
        toast.success("Thank you! You'll be notified when the book is available.", {
          description: "We'll send you an email as soon as pre-orders open.",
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

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    bookNotifyMutation.mutate({ email });
  };

  return (
    <section id="book" className="relative py-24 md:py-32 overflow-hidden bg-obsidian-light/30">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="container mx-auto px-4" ref={ref}>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Book Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Glow Effect */}
              <div className="absolute -inset-8 bg-gold/10 blur-3xl rounded-full" />
              
              {/* Book Image */}
              <div className="relative">
                <img
                  src="/images/book-feature.jpg"
                  alt="American Prince Book"
                  className="w-full aspect-[4/3] object-cover rounded-sm shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent rounded-sm" />
                
                {/* Coming Soon Badge */}
                <div className="absolute top-4 right-4 bg-gold text-obsidian font-accent text-xs tracking-wider px-3 py-1.5">
                  COMING SOON
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-6 h-6 text-gold" />
              <p className="font-accent text-gold text-sm tracking-[0.3em]">THE BOOK</p>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory mb-6">
              American Prince
            </h2>

            <p className="font-body text-xl text-gold mb-4 italic">
              A True Story of Discovery, Heritage, and Destiny
            </p>

            <div className="royal-divider w-24 mb-8" />

            <p className="font-body text-lg text-ivory/80 leading-relaxed mb-6">
              In this compelling memoir, Dakota Rea takes readers on an extraordinary journey from the heartland of America to the grand palaces of European history. Through groundbreaking DNA research and meticulous genealogical investigation, Dakota uncovers a truth that seems impossible—yet is written in his very genes.
            </p>

            <p className="font-body text-lg text-ivory/80 leading-relaxed mb-8">
              <span className="text-gold font-semibold">American Prince</span> is more than a story of royal bloodlines. It's a meditation on identity, belonging, and what it means to discover that your place in history is far greater than you ever imagined. This is a tale that bridges the Old World and the New, connecting the American Dream to the ancient traditions of European monarchy.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                "Groundbreaking DNA Research",
                "Royal Family Connections",
                "Historical Documentation",
                "Personal Journey",
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span className="font-body text-ivory/70">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-gold hover:bg-gold-light text-obsidian font-accent tracking-wider px-8 py-6 text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,162,39,0.4)]"
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    NOTIFY ME
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-obsidian border-gold/30 text-ivory">
                  <DialogHeader>
                    <DialogTitle className="font-display text-2xl text-gold">Get Notified</DialogTitle>
                    <DialogDescription className="font-body text-ivory/70">
                      Enter your email to be notified when the American Prince book is available for pre-order.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleNotifySubmit} className="space-y-4 mt-4">
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={bookNotifyMutation.isPending}
                      className="bg-obsidian-light/50 border-gold/30 text-ivory placeholder:text-ivory/40 focus:border-gold h-12 font-body"
                    />
                    <Button
                      type="submit"
                      disabled={bookNotifyMutation.isPending}
                      className="w-full bg-gold hover:bg-gold-light text-obsidian font-accent tracking-wider py-6 text-base"
                    >
                      {bookNotifyMutation.isPending ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Bell className="w-4 h-4 mr-2" />
                      )}
                      {bookNotifyMutation.isPending ? "SUBSCRIBING..." : "NOTIFY ME"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
              <Button
                variant="outline"
                onClick={() => toast.info("Pre-orders opening soon!", { description: "Sign up to be notified." })}
                className="border-gold/50 text-gold hover:bg-gold/10 font-accent tracking-wider px-8 py-6 text-base"
              >
                PRE-ORDER COMING SOON
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
