import Reveal from "./Reveal"

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-28 md:w-7/12 max-w-6xl mx-auto text-center gap-10 px-6 py-32">
      {/* Left: headline + copy + CTAs */}
      <Reveal>
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          Automate replies. Ship content. <span className="text-brandBlue">Grow on autopilot.</span>
        </h1>

        <p className="text-lg text-gray-600 mb-6">
          AI customer service on <b>WhatsApp</b>, <b>Messenger</b> & <b>Telegram</b> + on-brand social posts scheduled for you—so you never miss a lead or a week of content.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            className="bg-brandBlue text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Request a Pilot
          </a>
          <a
            href="#process"
            className="bg-gray-100 px-5 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            See How It Works
          </a>
        </div>

        <ul className="flex flex-wrap gap-4 mt-4 text-gray-600 text-sm justify-center">
          <li>24/7 instant responses</li>
          <li>10+ hours saved weekly</li>
          <li>No-code onboarding</li>
        </ul>
      </div>

     </Reveal>
    </section>
  );
}
