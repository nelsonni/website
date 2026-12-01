import { HashRouter, Routes, Route } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNav } from "@/components/layout/MobileNav";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Publications } from "@/components/sections/Publications";
import { Teaching } from "@/components/sections/Teaching";
import { Service } from "@/components/sections/Service";
import { Emse19Page } from "@/pages/Emse19Page";
import { Icsme17Page } from "@/pages/Icsme17Page";
import { SynecticPage } from "@/pages/SynecticPage";

function HomePage() {
  return (
    // Phones: a top bar with a menu tray (MobileNav) above one column of content.
    // md (768px+): sidebar + content with tighter spacing; lg (1024px+): full desktop spacing.
    <>
      <MobileNav />
      <div className="max-w-[1160px] mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-[220px_1fr] md:gap-x-8 lg:gap-x-14">
        <div className="hidden md:block md:row-span-2">
          <Sidebar />
        </div>
        <main
          className="min-w-0 border-rule md:border-l md:pl-10 lg:pl-20 pt-10 md:pt-16 pb-16 md:pb-24 flex flex-col gap-14 md:gap-[4.5rem]"
          id="main-content"
        >
          <About />
          <Experience />
          <Publications />
          <Teaching />
          <Service />
        </main>
        <footer className="border-t md:border-t-0 md:border-l border-rule pt-6 md:pt-0 md:pl-10 lg:pl-20 pb-12 font-mono text-2xs text-ink-faint tracking-[0.04em]">
          Nicholas Nelson · nomatic.dev · Updated November 2026
        </footer>
      </div>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/emse19" element={<Emse19Page />} />
        <Route path="/icsme17" element={<Icsme17Page />} />
        <Route path="/synectic" element={<SynecticPage />} />
      </Routes>
    </HashRouter>
  );
}
