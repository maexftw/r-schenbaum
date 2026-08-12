import { ReactNode, useEffect } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CookieBanner } from "../CookieBanner";
import { useLocation } from "wouter";

export function SharedLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      <Navbar />
      <main className="flex-1 w-full pt-[116px] md:pt-[132px]">
        {children}
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
