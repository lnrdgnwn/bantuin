"use client";

import { motion } from "motion/react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { steps } from "@/data/homepage/steps";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function Steps() {
  return (
    <section id="steps" className="container mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <h2 className="text-4xl font-bold tracking-tight">Cara Kerja</h2>

        <p className="mt-4 text-muted-foreground">
          Hanya beberapa langkah sederhana untuk menemukan freelancer mahasiswa
          terbaik.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 "
      >
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            variants={cardVariants}
            whileHover={{
              y: -5,
              transition: {
                duration: 0.2,
              },
            }}
          >
            <Card className="h-full text-center">
              <CardHeader className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    delay: index * 0.1,
                  }}
                  className="
                    mb-4
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-primary
                    text-primary-foreground
                    font-bold
                  "
                >
                  {index + 1}
                </motion.div>

                <CardTitle>{step.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
