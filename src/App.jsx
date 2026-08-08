import { BackgroundVideo } from "./components/BackgroundVideo";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";

function App() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-[#0a0a0b] text-white">
      <BackgroundVideo />

      <div className="relative z-10 flex min-h-svh flex-col">
        <div
          aria-hidden="true"
          className="h-[5px] w-full bg-gradient-to-r from-[#ccf] via-[#e7d04c] to-[#31fb78]"
        />
        <Navbar />
        <Hero />
      </div>
    </div>
  );
}

export default App;