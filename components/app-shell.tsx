"use client";

import { usePathname } from "next/navigation";
import { pathToScreen, CHROMELESS_SCREENS } from "@/lib/routes";
import { useApp } from "./app-context";
import { BottomNav, Footer, MobileBar, TopNav } from "./chrome";
import { Toast } from "./ui";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { toastMsg } = useApp();

  // Keystatic supplies its own full-screen application shell. Rendering the
  // consumer header/footer around it squeezes the editor and exposes unrelated
  // navigation inside the admin dashboard.
  if (pathname.startsWith("/keystatic")) return <>{children}</>;

  const screen = pathToScreen(pathname);
  const isChromeless = CHROMELESS_SCREENS.includes(screen);

  return (
    <div className="hh-app">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      {!isChromeless && <TopNav />}
      {!isChromeless && <MobileBar />}
      <main
        id="main-content"
        className="hh-main"
      >
        {children}
      </main>
      {!isChromeless && <BottomNav />}
      {!isChromeless && <Footer />}
      <Toast msg={toastMsg} />
    </div>
  );
}
