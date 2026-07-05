import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-[var(--primary)] text-white mt-20">

      <Container>

        <div className="grid gap-10 py-16 md:grid-cols-3">

          <div>

            <Image
              src="/images/logo/logo.png"
              alt="Temple Logo"
              width={80}
              height={80}
            />

            <h3 className="mt-4 text-xl font-bold">
              Sri Maha Bhulokammah Alayamu
            </h3>

            <p className="mt-2 text-sm text-blue-100">
              Serving the community with faith, unity and devotion.
            </p>

          </div>

          <div>

            <h4 className="font-semibold mb-4">
              Quick Links
            </h4>

            <div className="space-y-2">

              <Link href="/">Home</Link><br />

              <Link href="/about">About</Link><br />

              <Link href="/membership">Membership</Link><br />

              <Link href="/gallery">Gallery</Link><br />

              <Link href="/contact">Contact</Link>

            </div>

          </div>

          <div>

            <h4 className="font-semibold mb-4">
              Contact
            </h4>

            <p>
              No.111 Batu 24
            </p>

            <p>
              Simpang Tiga
            </p>

            <p>
              Selekoh
            </p>

            <p>
              Perak
            </p>

            <p className="mt-4">
              bhulokammah@gmail.com
            </p>

          </div>

        </div>

        <div className="border-t border-blue-700 py-6 text-center text-sm">

          © {new Date().getFullYear()} Sri Maha Bhulokammah Alayamu. All Rights Reserved.

        </div>

      </Container>

    </footer>
  );
}