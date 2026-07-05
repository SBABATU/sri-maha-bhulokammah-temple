import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

const images = [
  "/images/gallery/gallery-1.jpg",
  "/images/gallery/gallery-2.jpg",
  "/images/gallery/gallery-3.jpg",
  "/images/gallery/gallery-4.jpg",
];

export default function GalleryPreview() {
  return (
    <section className="section bg-white">
      <Container>

        <SectionTitle
          title="Temple Gallery"
          subtitle="A glimpse of our temple and community."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {images.map((image) => (

            <div
              key={image}
              className="overflow-hidden rounded-3xl shadow-lg"
            >

              <Image
                src={image}
                alt="Temple Gallery"
                width={400}
                height={300}
                className="h-64 w-full object-cover transition duration-500 hover:scale-110"
              />

            </div>

          ))}

        </div>

        <div className="mt-10 text-center">

          <Button>

            View Full Gallery

          </Button>

        </div>

      </Container>
    </section>
  );
}