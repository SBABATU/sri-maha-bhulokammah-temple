import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function MembershipPreview() {
  return (
    <section className="section bg-[#FFF8F0]">

      <Container>

        <SectionTitle
          title="Become a Member"
          subtitle="Join the Sri Maha Bhulokammah Temple family."
        />

        <div className="grid gap-8 lg:grid-cols-2">

          <div className="rounded-3xl bg-white p-10 shadow-lg">

            <h3 className="text-3xl font-bold text-[var(--primary)]">
              Life Membership
            </h3>

            <p className="mt-6 text-gray-600">
              One-time registration for lifelong membership.
            </p>

            <p className="mt-6 text-4xl font-bold text-[var(--secondary)]">
              RM60
            </p>

            <Button className="mt-8">
              Apply Online
            </Button>

          </div>

          <div className="rounded-3xl bg-white p-10 shadow-lg">

            <h3 className="text-3xl font-bold text-[var(--primary)]">
              Annual Membership
            </h3>

            <p className="mt-6 text-gray-600">
              Renewable membership every year.
            </p>

            <p className="mt-6 text-4xl font-bold text-[var(--secondary)]">
              RM20
            </p>

            <Button
              variant="secondary"
              className="mt-8"
            >
              Apply Online
            </Button>

          </div>

        </div>

      </Container>

    </section>
  );
}