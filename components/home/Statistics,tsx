export default function Statistics() {
  const stats = [
    { value: "70+", label: "Years of History" },
    { value: "500+", label: "Registered Devotees" },
    { value: "25+", label: "Annual Events" },
    { value: "100%", label: "Community Driven" },
  ];

  return (
    <section className="bg-[#0B3D91] text-white py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-6">
        {stats.map((item) => (
          <div key={item.label}>
            <h2 className="text-5xl font-bold">{item.value}</h2>
            <p className="mt-3 text-blue-100">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}