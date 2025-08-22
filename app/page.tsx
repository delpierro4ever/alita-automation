import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Process from "./components/Process";
import Results from "./components/Results";
import ScrollToTop from "./components/ScrollToTop";
import UseCases from "./components/UseCases";
import WhatWeDo from "./components/WhatWeDo";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-gray-900 font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />
      
      {/* What We do */}
      <WhatWeDo />

      {/* Process */}
      <Process />

      {/* UseCases */}
      <UseCases />

      {/*Results*/}
      <Results />

      {/*Contact us*/}
      <Contact />

      {/*ScrollToTop*/}
      <ScrollToTop />

      {/* Footer */}
      <Footer />
    </main>
  );
}
