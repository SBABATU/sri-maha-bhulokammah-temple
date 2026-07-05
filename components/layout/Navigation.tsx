import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
export default function Navigation() {
  return (
    <header className="bg-[#0B3D91] text-white sticky top-0 z-50 shadow-lg">
      <div>

    <h1 className="font-bold text-2xl text-[#0B3D91]">

        Sri Maha Bhulokammah

    </h1>

    <p className="text-xs text-gray-500">

        Selekoh • Bagan Datuk • Perak

    </p>

</div>

<div className="hidden lg:flex items-center gap-8">

    <nav className="flex gap-8">

        {menu.map((item) => (

            <a
                key={item}
                const menu = [
                  { name: "Home", href: "/" },
                  { name: "About", href: "/about" },
                  { name: "Committee", href: "/committee" },
                  { name: "Membership", href: "/membership" },
                  { name: "Contact", href: "/contact" },
                ];
                className="
                    font-medium
                    text-gray-700
                    hover:text-[#0B3D91]
                    transition
                "
            >
                {item}
            </a>

        ))}

    </nav>

    <LanguageSwitcher />

</div>

<button
    className="lg:hidden"
    onClick={() => setMenuOpen(!menuOpen)}
>

    ☰

</button>

        <div>
          <h1 className="text-2xl font-bold">
            Sri Maha Bhulokammah Alayamu
          </h1>

          <p className="text-xs opacity-80">
            Selekoh • Bagan Datuk • Perak
          </p>
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium">

          <a href="#" className="hover:text-yellow-300">Home</a>

          <a href="#" className="hover:text-yellow-300">About</a>

          <a href="#" className="hover:text-yellow-300">Committee</a>

          <a href="#" className="hover:text-yellow-300">Membership</a>

          <a href="#" className="hover:text-yellow-300">Contact</a>

        </nav>

      </div>
    </header>
  )
}