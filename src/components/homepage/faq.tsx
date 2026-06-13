"use client";

import { motion } from "motion/react";
import { faqData } from "@/data/homepage/faq";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  return (
    <section id="faq" className="container mx-auto px-4 py-24">
      <div className="grid gap-12 lg:grid-cols-2 items-start">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="top-24 space-y-6"
        >
          <span className="text-sm font-medium text-primary">FAQ</span>

          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Pertanyaan yang
            <br />
            Sering Ditanyakan
          </h2>

          <p className="text-lg text-muted-foreground">
            Semua yang perlu kamu tahu sebelum mulai mencari bantuan atau
            menawarkan keahlianmu kepada mahasiswa lain.
          </p>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqData.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base">
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
