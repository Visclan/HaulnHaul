import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Every public page. Homepage sections are left out, because Google ignores the # part of an address. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }];
}
