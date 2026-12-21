import type { MetadataRoute } from "next";
import { datos } from "@/components/sites/solyhogar/datos";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${datos.url}/sitemap.xml` };
}
