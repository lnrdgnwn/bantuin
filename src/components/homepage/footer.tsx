import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold">Bantuin</h3>

            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Platform mahasiswa untuk mencari bantuan, menawarkan keahlian, dan
              berkolaborasi dalam berbagai kebutuhan akademik maupun
              non-akademik.
            </p>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              © {new Date().getFullYear()} Bantuin. Semua hak dilindungi.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold">Platform</h4>

            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/explore" className="hover:text-foreground">
                  Jelajahi Bantuan
                </Link>
              </li>

              <li>
                <Link href="/register" className="hover:text-foreground">
                  Daftar
                </Link>
              </li>

              <li>
                <Link href="/login" className="hover:text-foreground">
                  Masuk
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold">Dukungan</h4>

            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/faq" className="hover:text-foreground">
                  FAQ
                </Link>
              </li>

              <li>
                <Link href="/privacy" className="hover:text-foreground">
                  Kebijakan Privasi
                </Link>
              </li>

              <li>
                <Link href="/terms" className="hover:text-foreground">
                  Syarat & Ketentuan
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
