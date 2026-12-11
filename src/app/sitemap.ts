import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aws-sbg-iitj.ac.in";
  const routes = [
    "",
    "/about-aws",
    "/about-sbg",
    "/community",
    "/iit-jodhpur",
    "/activities",
    "/events",
    "/team",
    "/resources",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
