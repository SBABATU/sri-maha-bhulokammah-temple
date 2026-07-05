import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function ContactPreview() {
  return (
    <section className="section bg-white">

      <Container>

        <SectionTitle
          title="Visit Our Temple"
          subtitle="We warmly welcome all devotees."
        />

        <div className="grid gap-10 lg:grid-cols-2">

          <div className="space-y-5">

            <h3 className="text-2xl font-bold text-[var(--primary)]">
              Contact Information
            </h3>

            <p>
              <strong>Address</strong><br />
              No.111 Batu 24,<br />
              Simpang Tiga,<br />
              Selekoh,<br />
              36200 Perak
            </p>

            <p>
              <strong>Email</strong><br />
              bhulokammah@gmail.com
            </p>

            <p>
              <strong>Registration No.</strong><br />
              PPM-008-08-16022026
            </p>

          </div>

          <div className="rounded-3xl bg-gray-200 flex items-center justify-center min-h-[320px]">

            <p className="text-gray-600">
              Google Map will be added here
            </p>

          </div>

        </div>

      </Container>

    </section>
  );
}