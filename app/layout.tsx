import type {Metadata,Viewport} from "next";
import {SiteHeader} from "@/components/site-header";
import {SiteFooter} from "@/components/site-footer";
import "./globals.css";

const previewUrl = "https://sunny-fintech.vercel.app";

export const metadata:Metadata={
 metadataBase:new URL(previewUrl),
 title:{
  default:"Sunny Fintech | Forex Brokerage Technology & Consultancy",
  template:"%s | Sunny Fintech"
 },
 description:"Sunny Fintech helps forex and CFD brokerage businesses plan trading platforms, CRM, liquidity connectivity, client experiences and technology operations.",
 applicationName:"Sunny Fintech",
 alternates:{canonical:"/"},
 openGraph:{
  type:"website",
  url:previewUrl,
  title:"Sunny Fintech | Forex Brokerage Technology & Consultancy",
  description:"Technology for the business behind every trade.",
  siteName:"Sunny Fintech",
  images:[{url:"/opengraph-image",width:1200,height:630,alt:"Sunny Fintech — Forex Brokerage Technology and Consultancy"}]
 },
 twitter:{
  card:"summary_large_image",
  title:"Sunny Fintech | Forex Brokerage Technology & Consultancy",
  description:"Technology for the business behind every trade.",
  images:["/opengraph-image"]
 }
};
const organizationSchema={
 "@context":"https://schema.org",
 "@type":"Organization",
 name:"Sunny Fintech",
 url:previewUrl,
 description:"Forex brokerage technology planning, implementation coordination and consultancy."
};

export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#101d35"};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema).replace(/</g,"\\u003c")}}/><a className="skip-link" href="#main-content">Skip to main content</a><SiteHeader/>{children}<SiteFooter/></body></html>;
}
