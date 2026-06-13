"use client";

import { motion } from "motion/react";
import { heroData } from "@/data/homepage/hero";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

export function Hero() {
  return (
    <section className="container mx-auto px-4 py-24 overflow-hidden">
      <div className="grid gap-12 lg:grid-cols-2 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold tracking-tight md:text-6xl"
          >
            {heroData.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            {heroData.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3"
          >
            <Button asChild size="lg">
              <Link href={heroData.primaryButton.href}>
                {heroData.primaryButton.text}
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline">
              <Link href={heroData.secondaryButton.href}>
                {heroData.secondaryButton.text}
              </Link>
            </Button>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-3 gap-6 pt-8"
          >
            {heroData.stats.map((stat) => (
              <motion.div key={stat.label} variants={item}>
                <p className="text-3xl font-bold">{stat.value}</p>

                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT CARD */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          className="rounded-xl border bg-card p-8"
        >
          <div className="mb-4">
            <h3 className="font-semibold">Contoh Task yang bisa ditemukan</h3>

            <p className="text-sm text-muted-foreground">
              Temukan tugas dengan skill yang sesuai kebutuhanmu.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-4"
          >
            {heroData.featuredTasks.map((task) => (
              <motion.div
                key={task.title}
                variants={item}
                whileHover={{
                  y: -4,
                  scale: 1.02,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
                className="rounded-lg border p-4 transition-colors hover:border-primary"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{task.title}</h4>

                  <span className="text-sm font-semibold">{task.price}</span>
                </div>

                <p className="mt-1 text-sm text-muted-foreground">
                  {task.category}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
