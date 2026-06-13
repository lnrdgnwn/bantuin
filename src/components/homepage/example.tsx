"use client";

import { motion } from "motion/react";

import { exampleTasks } from "@/data/homepage/example";

export function Example() {
  return (
    <section id="example" className="container mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Contoh Tugas yang dapat ditemukan
        </h2>

        <p className="mt-4 text-muted-foreground">
          Temukan tugas sesuai dengan keahlianmu untuk membantu
          menyelesaikannya.
        </p>
      </motion.div>

      <motion.div
        className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {exampleTasks.map((task) => (
          <motion.div
            key={task.title}
            variants={{
              hidden: {
                opacity: 0,
                y: 30,
              },
              show: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{ duration: 0.4 }}
            whileHover={{
              y: -8,
            }}
            className="
              rounded-xl border bg-card p-6
              transition-colors
              hover:border-primary
            "
          >
            <div className="space-y-3">
              <span className="text-sm font-medium text-primary">
                {task.category}
              </span>

              <h3 className="text-lg font-semibold">{task.title}</h3>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Mulai dari
                </span>

                <span className="font-semibold">{task.price}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
