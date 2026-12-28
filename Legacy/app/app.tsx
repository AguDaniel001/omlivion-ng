"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import Footer from "../components/sections/footer/Footer";
import { useThemeDetection } from "@/lib/gsap/gsapTheme";
import NavLogo from "@/components/sections/navbar/NavLogo";
import NavActions from "@/components/sections/navbar/NavActions";
import NavOverlay from "@/components/sections/navbar/NavOverlay";

const SmoothScrolling = dynamic(() => import("@/lib/gsap/SmoothScrolling"), { ssr: false });
const CustomCursor = dynamic(() => import("../components/ui/CustomCursor"), { ssr: false });
const PageProgressBar = dynamic(() => import("../components/ui/PageProgressBar"), { ssr: false });
const PageIndicator = dynamic(() => import("../components/composite/PageIndicator"), { ssr: false });

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const isLight = useThemeDetection();
  const isDarkElements = (isOpen && !isLight) || (!isOpen && isLight);

  const pathname = usePathname() || '';

  useEffect(() => { setIsMounted(true); }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {isMounted && <SmoothScrolling />}
      {isMounted && <CustomCursor />}
      {isMounted && <PageProgressBar />}
      <div className="flex flex-col min-h-screen ">
        <header className="fixed left-0 top-0 w-full z-[110] bg-transparent pointer-events-none">
          <div className=" flex items-center justify-between 
          px-5 pt-2 md:px-7 lg:px-7 xl:px-8 xl:pt-2 2xl:px-16 2xl:pt-8 
          max-lg:max-w-[1200px] mx-auto pointer-events-none">
            <div className={`transition-all duration-500 ease-in-out ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
              <NavLogo onClick={() => setIsOpen(false)} isDarkElements={isDarkElements} />
            </div>
            <NavActions isOpen={isOpen} setIsOpen={setIsOpen} isDarkElements={isDarkElements} />
          </div>
        </header>
        <NavOverlay 
          isOpen={isOpen} 
          onClose={() => setIsOpen(false)} 
          isLightSection={isLight}
        />
        <main className="flex-1 smooth-transition">
          {children}
        </main>

        <aside className="fixed right-0 top-0 w-13 2xl:w-20 h-screen  z-10 hidden xl:block pointer-events-none">
          {isMounted && !pathname.startsWith('/legal') && <PageIndicator />}
        </aside>

        <footer>
          <Footer />
        </footer>
      </div>
    </>
  );
}
