"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: replace with fetch("/api/contact", { ... }) when wiring to n8n
    setSent(true);
  }

  if (sent) {
    return (
      <section id="contact" className="py-20 bg-slate-50">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-2">Thanks — you’re on the list!</h2>
          <p className="text-gray-600">
            We’ll reach out with pilot details shortly.
          </p>
          <a
            href="#home"
            className="inline-block mt-6 bg-gray-100 px-5 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            Back to Top
          </a>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-slate-50 scroll-mt-28">
      <div className="max-w-xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Get early access</h2>

        <form className="grid gap-4 text-left" onSubmit={onSubmit}>
          {/* Honeypot anti-spam field (kept hidden) */}
          <input type="text" name="company_site" className="hidden" tabIndex={-1} autoComplete="off" />

          <label className="block">
            <span className="sr-only">Your name</span>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              className="w-full border rounded px-3 py-2"
            />
          </label>

          <label className="block">
            <span className="sr-only">Email address</span>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              required
              className="w-full border rounded px-3 py-2"
            />
          </label>

          <label className="block">
            <span className="sr-only">Company (optional)</span>
            <input
              type="text"
              name="company"
              placeholder="Company (optional)"
              className="w-full border rounded px-3 py-2"
            />
          </label>

          <label className="block">
            <span className="sr-only">Preferred channels</span>
            <select name="channels" className="w-full border rounded px-3 py-2">
              <option>WhatsApp</option>
              <option>Messenger</option>
              <option>Telegram</option>
              <option>All</option>
            </select>
          </label>

          <button
            type="submit"
            className="bg-brandBlue text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
          >
            Request Pilot Access
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-3">
          No spam. We’ll only email you about the pilot.
        </p>
      </div>
    </section>
  );
}
