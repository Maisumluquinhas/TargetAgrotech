import { Header } from "./components/sections/Header";
import { Hero } from "./components/sections/Hero";
import { Testimonials } from "./components/sections/Testimonials";
import { Benefits } from "./components/sections/Benefits";
import { Curriculum } from "./components/sections/Curriculum";
import { Offer } from "./components/sections/Offer";
import { FAQ } from "./components/sections/FAQ";
import { About } from "./components/sections/About";
import { Schedule } from "./components/sections/Schedule";
import { FinalCTA } from "./components/sections/FinalCTA";
import { Footer } from "./components/sections/Footer";
import { FloatingWA } from "./components/FloatingWA";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <Benefits />
        <Curriculum />
        <About />
        <Schedule />
        <Offer />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}

