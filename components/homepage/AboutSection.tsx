import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function AboutSection() {
  return (
    <section className="section bg-white">
      <Container>

        <SectionTitle
          title="About Sri Maha Bhulokammah Temple"
          subtitle="A Temple of Faith, Unity and Community Service"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <Image
              src="/images/temple/BhulokammahDeity1.jpeg"
              alt="Temple"
              width={700}
              height={500}
              className="rounded-3xl shadow-xl"
            />

          </div>

          <div>

            <h3 className="text-3xl font-bold text-[var(--primary)]">

              Over 70 Years of History

            </h3>

            <p className="mt-6 leading-8 text-gray-700">

              Sri Maha Bhulokammah Temple was established approximately
              seventy years ago by the residents of Kampung Batu 24,
              Selekoh, Bagan Datuk, Perak.

            </p>

            <p className="mt-5 leading-8 text-gray-700">

              Around 1980 the temple underwent a major expansion to
              accommodate the growing Hindu community and the increasing
              number of religious activities.

            </p>

            <p className="mt-5 leading-8 text-gray-700">

              Today the temple continues to serve devotees from Selekoh,
              Bagan Datuk and surrounding districts through worship,
              festivals and community service.

            </p>

            <Button className="mt-10">

              Read More

            </Button>

          </div>

        </div>

      </Container>
    </section>
  );
}