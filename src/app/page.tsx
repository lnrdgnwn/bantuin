import { Navbar } from "@/components/homepage/navbar";
import { Hero } from "@/components/homepage/hero";
import { Steps } from "@/components/homepage/steps";
import { Example } from "@/components/homepage/example";
import { FAQ } from "@/components/homepage/faq";
import { CTA } from "@/components/homepage/cta";
import { Footer } from "@/components/homepage/footer";
import Testimoni from "@/components/homepage/testimoni";

import { createClient } from "@/lib/supabase/server";

const supabase = await createClient();

const {
  data: { user },
} = await supabase.auth.getUser();

console.log("CURRENT LOGIN USER:", user);

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl">
        <Hero />
        <Steps />
        <Example />
        <FAQ />
        <Testimoni />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
