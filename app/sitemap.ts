import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    const routes = [
        { path: "/", priority: 1.0 },
        { path: "/about", priority: 0.8 },
        { path: "/skills", priority: 0.8 },
        { path: "/projects", priority: 0.9 },
        { path: "/contact", priority: 0.8 },
        { path: "/privacy", priority: 0.3 },
        { path: "/terms", priority: 0.3 },
    ];

    return routes.map((route) => ({
        url: `${SITE_CONFIG.url}${route.path}`,
        lastModified,
        changeFrequency: "monthly",
        priority: route.priority,
    }));
}
