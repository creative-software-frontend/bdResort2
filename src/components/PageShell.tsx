"use client";

import useScrollReveal from "@/hooks/useScrollReveal";

export default function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  useScrollReveal();
  return <>{children}</>;
}
