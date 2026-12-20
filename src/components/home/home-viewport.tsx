"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const MobileHome = dynamic(
  () => import("@/components/home/mobile-home").then((m) => m.MobileHome),
  {
    loading: () => <div className="min-h-screen animate-pulse bg-[#f5f6f4] md:hidden" />,
  },
);

const DesktopHome = dynamic(
  () => import("@/components/home/desktop-home").then((m) => m.DesktopHome),
  {
    loading: () => (
      <div className="hidden min-h-screen animate-pulse bg-[#0b1220] md:block" />
    ),
  },
);

/**
 * SSR both viewports so LCP HTML ships immediately.
 * After hydration, drop the unused viewport to free React work.
 */
export function HomeViewport() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // The wrappers never change, so hydration does not remount the visible layout
  // (a remount shows the loading block for a moment and the page jumps).
  return (
    <>
      <div className="md:hidden">{isDesktop === true ? null : <MobileHome />}</div>
      <div className="hidden md:block">{isDesktop === false ? null : <DesktopHome />}</div>
    </>
  );
}
