import { useEffect, useState } from "react";
import { Loader } from "./components/Loader";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { News } from "./components/News";
import { About } from "./components/About";
import { Glance } from "./components/Glance";
import { Services } from "./components/Services";
import { Journey } from "./components/Journey";
import { WorkshopCrew } from "./components/WorkshopCrew";
import { Work } from "./components/Work";
import { Clients } from "./components/Clients";
import { Standards } from "./components/Standards";
import { Contact } from "./components/Contact";
import { LangProvider } from "./i18n/LangContext";
import { useLenis } from "./lib/useLenis";

function Site() {
  const [ready, setReady] = useState(false);
  useLenis();

  useEffect(() => {
    document.documentElement.style.overflow = ready ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [ready]);

  return (
    <div className="relative bg-ink">
      <Loader onDone={() => setReady(true)} />
      <Nav />
      <main id="main-content">
        <Hero />
        <Work />
        <About />
        <Glance />
        <Services />
        <WorkshopCrew />
        <Journey />
        <Standards />
        <Clients />
        <News />
        <Contact />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  );
}
