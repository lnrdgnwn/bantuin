"use client";

import { motion } from "motion/react";
import { testimonials } from "@/data/homepage/testimoni";

export default function Testimoni() {
  // duplicate 2x biar seamless loop
  const items = [...testimonials, ...testimonials];

  return (
    <section className="w-full py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        {/* header */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold">Apa Kata Mereka</h2>
          <p className="text-muted-foreground">
            Testimoni pengguna tentang aplikasi ini
          </p>
        </div>

        {/* viewport */}
        <div className="relative overflow-hidden">
          {/* fade left */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-background to-transparent z-10" />
          {/* fade right */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-background to-transparent z-10" />

          {/* track */}
          <motion.div
            className="flex gap-6 w-max"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {items.map((item, i) => (
              <div
                key={i}
                className="w-[320px] shrink-0 rounded-2xl border bg-card p-5 flex flex-col"
              >
                {/* comment */}
                <p className="text-sm text-muted-foreground mb-6 min-h-[80px]">
                  "{item.comment}"
                </p>

                {/* footer (fix sejajar) */}
                <div className="mt-auto flex flex-col">
                  <span className="font-semibold leading-tight">
                    {item.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {item.role}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
