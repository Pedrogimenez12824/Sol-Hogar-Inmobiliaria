"use client";

import { useEffect } from "react";
import { iniciarCarrusel } from "./carrusel-motor";

// Arranca el carrusel de la sección con este id (el HTML lo pinta el servidor).
export function ActivarCarrusel({ id }: { id: string }) {
  useEffect(() => iniciarCarrusel(document.getElementById(id)), [id]);
  return null;
}
