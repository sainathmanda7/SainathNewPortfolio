import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Header, Footer } from "@/components/portfolio"
import { Toast } from "@/components/toast"
import { PaletteLoader } from "@/components/palette-loader"
import { HashOpener } from "@/components/hash-opener"
import { site } from "@/lib/content"
const sans=Geist({subsets:["latin"],display:"swap",variable:"--font-geist-sans"})
const mono=Geist_Mono({subsets:["latin"],display:"swap",variable:"--font-geist-mono"})
export const viewport:Viewport={themeColor:"#050505",colorScheme:"dark"}
export const metadata:Metadata={metadataBase:new URL(site.url),title:"Sainath Manda — Backend & Systems Engineer",description:"Backend and systems engineer in Hyderabad. Linux kernel epoll deadlock fix, merged upstream work in OpenTelemetry Go Contrib, Meshery, and HPX. Go, C/C++, TypeScript.",alternates:{canonical:"/"},openGraph:{title:"Sainath Manda — Backend & Systems Engineer",type:"website",url:"/"}}
export default function RootLayout({children}:{children:React.ReactNode}){const person={"@context":"https://schema.org","@type":"Person",name:site.name,url:site.url,email:site.email,jobTitle:site.role,address:{"@type":"PostalAddress",addressLocality:"Hyderabad"},sameAs:[site.github,site.linkedin,site.codeforces]};return <html lang="en" className={`${sans.variable} ${mono.variable} bg-canvas`}><body><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-fg focus:px-3 focus:py-1.5 focus:text-[13px] focus:font-medium focus:text-canvas">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Toast/><PaletteLoader/><HashOpener/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person)}}/></body></html>}
