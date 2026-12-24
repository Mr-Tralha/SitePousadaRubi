import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Na demonstração, o bloqueio é feito pela meta tag noindex do layout.
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site.url ? `${site.url}/sitemap.xml` : undefined,
  };
}
