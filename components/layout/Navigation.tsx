"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const menu = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Committee", href: "/committee" },
  { name: "Membership", href: "/membership" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b shadow-sm">
      <Container>
        <div className="flex h-20 items-center justify-between">

          <Link href="/" className="flex items-center gap-3">

            <Image
              src="/images/logo/logo.png"
              alt="Temple Logo"
              width={60}
              height={60}
              priority
            />

            <div>

              <h1 className="text-xl font-bold text-[var(--primary)]">
                Sri Maha Bhulokammah
              </h1>

              <p className="text-xs text-gray-500">
                Selekoh • Bagan Datuk • Perak
              </p>

            </div>

          </Link>

          <nav className="hidden lg:flex items-center gap-8">

            {menu.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-medium text-gray-700 hover:text-[var(--primary)]"
              >
                {item.name}
              </Link>
            ))}

          </nav>

          <div className="hidden lg:flex items-center gap-4">

            <LanguageSwitcher />

            <Button>
              Become Member
            </Button>

          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>

        {open && (

          <div className="border-t py-6 lg:hidden space-y-4">

            {menu.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <LanguageSwitcher />

          </div>

        )}

      </Container>
    </header>
  );
}