import type { MetadataRoute } from "next";
import { datos, inmuebles } from "@/components/sites/solyhogar/datos";
import { noticias } from "@/components/sites/solyhogar/noticias";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ["", "/inmuebles", "/valoracion", "/quienes-somos", "/servicios", "/noticias", "/contacto"];
  const legales = ["/aviso-legal", "/privacidad", "/cookies"];
  return [
    ...rutas.map((r) => ({ url: `${datos.url}${r}`, priority: r === "" ? 1 : 0.8 })),
    ...inmuebles.map((p) => ({ url: `${datos.url}/inmuebles/${p.id}`, priority: 0.7 })),
    ...noticias.map((n) => ({ url: `${datos.url}/noticias/${n.slug}`, priority: 0.5 })),
    ...legales.map((r) => ({ url: `${datos.url}${r}`, priority: 0.2 })),
  ];
}
