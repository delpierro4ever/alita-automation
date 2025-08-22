export default function Results() {
  const metrics = [
    { label: "↓ Response time", value: "2–3× faster", note: "Instant, 24/7 answers" },
    { label: "↑ Hours saved", value: "10+ hrs / week", note: "Less repetitive work" },
    { label: "↑ Qualified leads", value: "20–40% lift", note: "Better capture & routing" },
  ];

  return (
    <section id="results" className="py-32 scroll-mt-28">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Results We Target</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {metrics.map((m) => (
            <div key={m.label} className="p-6 border rounded-xl bg-white text-center">
              <div className="text-base font-semibold">{m.label}</div>
              <div className="text-2xl md:text-3xl text-brandBlue font-extrabold mt-1">
                {m.value}
              </div>
              <div className="text-gray-600 text-sm mt-1">{m.note}</div>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-500 text-center mt-4">
          *Estimates based on prior implementations. Actual results may vary by industry and volume.*
        </p>

        <div className="text-center mt-8">
          <a
            href="#contact"
            className="inline-block bg-brandBlue text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Request a Pilot
          </a>
        </div>
      </div>
    </section>
  );
}
