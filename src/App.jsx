import { BackgroundVideo } from "./components/BackgroundVideo";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Clients } from "./components/Clients";
import { Pricing } from "./components/Pricing";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div id="top" className="relative min-h-svh overflow-hidden bg-[#0a0a0b] text-white">
      <BackgroundVideo />

      <div className="relative z-10 flex min-h-svh flex-col">
        <div
          aria-hidden="true"
          className="h-[5px] w-full bg-gradient-to-r from-[#ccf] via-[#e7d04c] to-[#31fb78]"
        />
        <Navbar />
        <Hero />
      </div>

      <main className="relative z-10 bg-[#0a0a0b]">
        <Services />
        <Clients />
        <Pricing />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;