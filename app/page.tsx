import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/hero/Hero";
import Features from "@/components/home/Features";
import Statistics from "@/components/home/Statistics";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFF8F0]">

      {/* Header */}

      <header className="bg-[#0B3D91] text-white shadow-lg">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

          <div>

            <h1 className="text-3xl font-bold">
              Sri Maha Bhulokammah Alayamu
            </h1>

            <p className="text-sm opacity-80">
              Selekoh • Bagan Datuk • Perak
            </p>

          </div>

          <nav className="hidden md:flex gap-8">

            <a href="#">Home </a>

            <a href="#">About</a>

            <a href="#">Committee</a>

            <a href="#">Membership</a>

            <a href="#">Contact</a>

          </nav>

        </div>

      </header>

      {/* Hero */}

      <section className="py-28 text-center">

        <h2 className="text-6xl font-bold text-[#0B3D91]">

          Welcome

        </h2>

        <h3 className="text-4xl mt-5 font-semibold">

          Sri Maha Bhulokammah Temple

        </h3>

        <p className="mt-8 text-xl text-gray-700">

          Serving the Community for More Than 70 Years

        </p>

        <div className="mt-12 flex justify-center gap-6">

          <button className="bg-[#0B3D91] text-white px-8 py-4 rounded-xl hover:bg-blue-800">

            Become a Member

          </button>

          <button className="bg-[#F28C28] text-white px-8 py-4 rounded-xl hover:bg-orange-600">

            Member Login

          </button>

        </div>

      </section>

      {/* About */}

      <section className="max-w-6xl mx-auto py-20 px-8">

        <h2 className="text-4xl font-bold text-[#0B3D91] mb-8">

          About Our Temple

        </h2>

        <p className="text-lg leading-9 text-gray-700">

          Sri Maha Bhulokammah Temple was established approximately
          seventy years ago by the residents of Kampung Batu 24,
          Selekoh. The temple has become a centre for worship,
          unity and community service for devotees from Bagan
          Datuk and surrounding areas.

        </p>

      </section>

      {/* Membership */}

      <section className="bg-white py-24">

        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-center text-[#0B3D91]">

            Membership

          </h2>

          <div className="grid md:grid-cols-2 gap-10 mt-14">

            <div className="rounded-2xl shadow-lg p-10 border">

              <h3 className="text-3xl font-bold">

                Life Membership

              </h3>

              <p className="mt-6 text-xl">

                RM 60

              </p>

              <button className="mt-8 bg-[#0B3D91] text-white px-6 py-3 rounded-lg">

                Register

              </button>

            </div>

            <div className="rounded-2xl shadow-lg p-10 border">

              <h3 className="text-3xl font-bold">

                Annual Membership

              </h3>

              <p className="mt-6 text-xl">

                RM 20

              </p>

              <button className="mt-8 bg-[#F28C28] text-white px-6 py-3 rounded-lg">

                Register

              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-[#0B3D91] text-white py-10 mt-20">

        <div className="text-center">

          <h3 className="text-2xl font-bold">

            Persatuan Penganut Sri Maha Bhulokammah Alayamu

          </h3>

          <p className="mt-4">

            Registration No. PPM-008-08-16022026

          </p>

          <p>

            No.111 Batu 24, Simpang Tiga, Selekoh, Perak

          </p>

          <p className="mt-4">

            © 2026 bhulokammah.org

          </p>

        </div>

      </footer>

    </main>
  );
}