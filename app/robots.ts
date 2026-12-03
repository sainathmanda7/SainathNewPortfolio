import type { MetadataRoute } from "next"
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/"},sitemap:"https://sainath.root10x.in/sitemap.xml"}}
