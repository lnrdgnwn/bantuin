import Link from "next/link";

import { Button } from "@/components/ui/button";
import { navbarLinks } from "@/data/homepage/navbar";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight transition-opacity hover:opacity-80"
        >
          BANTUIN
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navbarLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                relative text-sm font-medium text-muted-foreground
                transition-colors duration-300
                hover:text-foreground
                after:absolute after:left-0 after:-bottom-1
                after:h-0.5 after:w-0
                after:bg-primary
                after:transition-all after:duration-300
                hover:after:w-full
              "
            >
              {item.label}
            </Link>
          ))}

          <Button asChild>
            <Link href="/sign-in">Mulai Sekarang</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
