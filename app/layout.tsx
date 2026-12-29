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
  siteName:"Sunny Fintech"
 },
 twitter:{
  card:"summary_large_image",
  title:"Sunny Fintech | Forex Brokerage Technology & Consultancy",
  description:"Technology for the business behind every trade."
 }
};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#101d35"};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><SiteHeader/>{children}<SiteFooter/></body></html>;
}
