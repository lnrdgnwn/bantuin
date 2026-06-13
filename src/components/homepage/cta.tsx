"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTA() {
  return (
    <section className="container mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="
          relative overflow-hidden rounded-3xl
          bg-primary px-8 py-16
          text-center text-primary-foreground
        "
      >
        {/* Decorative Blur */}
        <div className="absolute left-0 top-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <h2 className="mt-6 text-3xl font-bold tracking-tight md:text-5xl">
            Butuh bantuan atau ingin menghasilkan uang dari keahlianmu?
          </h2>

          <p className="mt-6 text-base md:text-lg text-primary-foreground/80">
            Bergabung dengan komunitas mahasiswa yang saling membantu. Temukan
            bantuan yang kamu butuhkan atau tawarkan keahlianmu kepada mahasiswa
            lain.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" variant="secondary">
              <Link href="/sign-in">Mulai Sekarang</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
