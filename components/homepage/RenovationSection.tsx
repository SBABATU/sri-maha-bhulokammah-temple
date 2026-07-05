import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

const items = [
  ["Moolasthanam & Balipitam", "RM20,000"],
  ["Painting", "RM15,000"],
  ["Wiring & Lighting", "RM5,000"],
  ["Upgrade Surrounding", "RM25,000"],
  ["Balastapanam", "RM8,000"],
  ["Preparation for Maha Kumbhabisegam", "RM8,000"],
  ["Maha Kumbhabisegam", "RM13,500"],
  ["Mandalabhisegam", "RM45,000"],
];

export default function RenovationSection() {
  return (
    <section className="section bg-[#FFF8F0]">

      <Container>

        <SectionTitle
          title="Temple Renovation Appeal"
          subtitle="Support the renovation and Maha Kumbhabisegam project."
        />

        <div className="rounded-3xl bg-white shadow-xl p-10">

          <table className="w-full">

            <tbody>

              {items.map(([item, amount]) => (

                <tr
                  key={item}
                  className="border-b"
                >

                  <td className="py-4">

                    {item}

                  </td>

                  <td
                    className="
                    py-4
                    text-right
                    font-semibold
                    "
                  >

                    {amount}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <div className="mt-8 flex justify-between items-center">

            <h2 className="text-3xl font-bold">

              Total: RM139,500

            </h2>

            <Button variant="secondary">

              Donate Now

            </Button>

          </div>

        </div>

      </Container>

    </section>
  );
}