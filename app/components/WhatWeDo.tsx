import Reveal from "./Reveal";

export default function WhatWeDo() {
  return (
    <section id="services" className="py-16 bg-white scroll-mt-28">
        <Reveal>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">What We Do</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="p-6 border rounded-xl bg-slate-50">
            <h3 className="font-semibold text-lg mb-2">AI Messaging Agents</h3>
            <p className="text-gray-600 mb-3">
              24/7 assistants on <b>WhatsApp</b>, <b>Messenger</b> & <b>Telegram</b> that
              handle FAQs, capture leads, and triage bookings—so responses are instant and consistent.
            </p>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Instant replies + human handoff</li>
              <li>Lead qualification & routing</li>
              <li>Order / booking triage</li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">Channels: WhatsApp • Messenger • Telegram</p>
          </div>

          {/* Card 2 */}
          <div className="p-6 border rounded-xl bg-slate-50">
            <h3 className="font-semibold text-lg mb-2">Auto Social Media Posts</h3>
            <p className="text-gray-600 mb-3">
              On-brand content generated and scheduled weekly to keep your brand visible—without the
              manual effort.
            </p>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Brand voice calibration</li>
              <li>Weekly content calendar & approvals</li>
              <li>Multi-platform scheduling</li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">Platforms: Facebook • Instagram • X • LinkedIn (and more)</p>
          </div>
        </div>

        {/* Optional section CTA */}
        <div className="text-center mt-8">
          <a
            href="#contact"
            className="inline-block bg-brandBlue text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Request a Pilot
          </a>
        </div>
      </div>
      </Reveal>
    </section>
  );
}
