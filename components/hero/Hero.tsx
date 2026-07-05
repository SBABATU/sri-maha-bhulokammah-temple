import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3D91] via-[#114da8] to-[#0B3D91] text-white">

      {/* Background decoration */}

      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />

      <Container>

        <div className="grid lg:grid-cols-2 gap-12 items-center py-24">

          {/* LEFT */}

          <div>

            <p className="uppercase tracking-[4px] text-orange-300 font-semibold">

              Official Website

            </p>

            <h1 className="mt-6 text-5xl lg:text-6xl font-bold leading-tight">

              Sri Maha
              <br />
              Bhulokammah
              <br />
              Alayamu

            </h1>

            <p className="mt-8 text-xl text-blue-100 leading-8">

              Serving devotees with faith, unity and devotion
              for more than seventy years.

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Button>

                Become a Member

              </Button>

              <Button variant="secondary">

                Donate Now

              </Button>

            </div>

          </div>

          {/* RIGHT */}

          <div className="flex justify-center">

            <Image
              src="/images/hero/deity.png"
              alt="Sri Maha Bhulokammah"
              width={500}
              height={650}
              className="rounded-3xl shadow-2xl"
              priority
            />

          </div>

        </div>

      </Container>

    </section>
  );
}