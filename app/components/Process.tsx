export default function Process() {
  const steps = [
    {
      num: "1",
      title: "Connect channels",
      desc: "We link WhatsApp, Messenger, or Telegram and align with your brand voice.",
    },
    {
      num: "2",
      title: "Load FAQs",
      desc: "Import your FAQs or let us extract them from your site and past chats.",
    },
    {
      num: "3",
      title: "Approve tone",
      desc: "We tune responses to match your tone and escalation rules (human handoff).",
    },
    {
      num: "4",
      title: "Go live",
      desc: "Launch the agent and your weekly content calendar—monitor and iterate.",
    },
  ];

  return (
    <section id="process" className="py-16 scroll-mt-28">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">Our Process</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.num} className="p-6 border rounded-lg bg-white">
              <div className="w-8 h-8 flex items-center justify-center bg-brandBlue text-white rounded mb-3">
                {s.num}
              </div>
              <h3 className="font-semibold mb-1">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#use-cases"
            className="inline-block bg-brandBlue text-white px-5 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            See Use-Cases
          </a>
        </div>
      </div>
    </section>
  );
}
