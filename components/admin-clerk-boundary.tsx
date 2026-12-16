"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const ClerkProvider = dynamic(() => import("@clerk/nextjs").then((module) => module.ClerkProvider), { ssr: false });

const PRIVATE_PATH = /^\/(?:admin|login|sign-in|keystatic)(?:\/|$)/;

/** Keep Clerk's client bundle and setup UI off the public publication. */
export function AdminClerkBoundary({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (!PRIVATE_PATH.test(pathname)) return <>{children}</>;
  return <ClerkProvider afterSignOutUrl="/" appearance={{ variables: { colorPrimary: "#12525B" } }}>{children}</ClerkProvider>;
}
