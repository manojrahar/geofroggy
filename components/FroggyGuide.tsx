"use client";

import { usePathname } from "next/navigation";
import FroggyMascot from "./FroggyMascot";

export default function FroggyGuide() {
  const pathname = usePathname();
  if (pathname !== "/") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-0 z-40 select-none sm:bottom-2 sm:left-2 w-16 sm:w-24 lg:w-32 xl:w-40"
    >
      <FroggyMascot />
    </div>
  );
}
