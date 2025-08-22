export default function Footer() {
  const year = new Date().getFullYear();

  const nav = [
    { label: "What We Do", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Use-Cases", href: "#use-cases" },
    { label: "Results", href: "#results" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-white border-t">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Alita Automations logo" className="h-8 w-auto" />
            <span className="font-extrabold text-brandBlue">Alita Automations</span>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-black">
                {n.label}
              </a>
            ))}
          </nav>

          {/* Contact (edit these) */}
          <div className="text-sm text-gray-700 md:text-right">
            <div>
              <span className="text-gray-500">Email:</span>{" "}
              <a href="mailto:hello@alita-automations.com" className="hover:underline">
                hello@alita-automations.com
              </a>
            </div>
            <div>
              <span className="text-gray-500">Phone:</span>{" "}
              <a href="tel:+0000000000" className="hover:underline">
                +237 683 542 334
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {year} Alita Automations. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#!" className="hover:text-gray-700">Privacy</a>
            <span aria-hidden>•</span>
            <a href="#!" className="hover:text-gray-700">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
