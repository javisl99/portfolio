"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PageContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="estrato-page-content" id="main-content" key={pathname} tabIndex={-1}>
      {children}
    </main>
  );
}
