"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { iniciarAnimaciones } from "./animaciones-motor";

// Activa las animaciones de scroll (.sh-reveal y [data-sh-parallax]) en cada página.
export function Animaciones() {
  const ruta = usePathname();
  useEffect(() => iniciarAnimaciones(), [ruta]);
  return null;
}
