export const metadata = {
  metadataBase: new URL("https://alita-automations.vercel.app"), // change after deploy
  title: "Alita Automations — AI Chat Agents & Auto Social Posts",
  description:
    "AI customer service on WhatsApp, Messenger, Telegram plus on-brand social posts scheduled weekly. Faster replies, more leads, zero busywork.",
  openGraph: {
    title: "Alita Automations — AI Chat Agents & Auto Social Posts",
    description:
      "AI customer service on WhatsApp, Messenger, Telegram plus on-brand social posts scheduled weekly.",
    url: "https://alita-automations.vercel.app",
    siteName: "Alita Automations",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Alita Automations" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alita Automations — AI Chat Agents & Auto Social Posts",
    description:
      "Faster replies, more leads, zero busywork.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
