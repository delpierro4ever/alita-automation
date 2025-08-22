"use client";

import { useEffect, useState } from "react";

const NAV = [
  { label: "What We Do", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Use-Cases", href: "#use-cases" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Highlight the section currently in view
  useEffect(() => {
    const ids = NAV.map((n) => n.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      {
        root: null,
        threshold: 0.4, // ~40% of section visible
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu when navigating
  const handleNavigate = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2">
          <img src="/logo.png" alt="Alita Automations logo" className="h-8 w-auto" />
          <span className="font-extrabold">Alita Automations</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          {NAV.map((n) => {
            const isActive = active && n.href === `#${active}`;
            return (
              <a
                key={n.href}
                href={n.href}
                className={`hover:text-black transition ${
                  isActive ? "text-brandBlue font-semibold" : ""
                }`}
              >
                {n.label}
              </a>
            );
          })}
          <a
            href="#contact"
            className="px-3 py-2 border rounded-lg hover:bg-gray-100 font-semibold"
          >
            Get Early Access
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border hover:bg-gray-50"
        >
          <span className="sr-only">Menu</span>
          <span
            className={`block w-5 h-0.5 bg-gray-800 transition ${
              open ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-gray-800 transition my-1 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-gray-800 transition ${
              open ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <nav className="max-w-6xl mx-auto px-4 py-3 grid gap-2 text-sm">
            {NAV.map((n) => {
              const isActive = active && n.href === `#${active}`;
              return (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={handleNavigate}
                  className={`py-2 ${isActive ? "text-brandBlue font-semibold" : "text-gray-700"} hover:text-brandBlue`}
                >
                  {n.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleNavigate}
              className="mt-2 inline-block px-3 py-2 border rounded-lg font-semibold hover:bg-gray-100"
            >
              Get Early Access
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
