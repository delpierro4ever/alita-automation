export default function UseCases() {
  const items = [
    {
      title: "Restaurants",
      desc: "Menu, opening hours, table bookings, delivery status, promos.",
    },
    {
      title: "Retail / E-com",
      desc: "Order status, returns & exchanges, product Q&A, recommendations.",
    },
    {
      title: "Education",
      desc: "Program info, admissions FAQs, registrations, event reminders.",
    },
    {
      title: "Services",
      desc: "Appointments, pricing, availability, lead capture & follow-ups.",
    },
  ];

  return (
    <section id="use-cases" className="py-32 bg-brandBlue scroll-mt-28">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-50">Use-Cases</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {items.map((it) => (
            <div key={it.title} className="p-6 border rounded-xl bg-slate-50">
              <h3 className="font-semibold">{it.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{it.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#results"
            className="inline-block bg-gray-100 px-5 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            See Results
          </a>
        </div>
      </div>
    </section>
  );
}
