import type {Metadata,Viewport} from "next";
import {SiteHeader} from "@/components/site-header";
import {SiteFooter} from "@/components/site-footer";
import "./globals.css";
export const metadata:Metadata={
 metadataBase:new URL("https://forexbrokertech.biz"),
 title:{default:"Forex Broker Technology | Brokerage Technology & Consultations",template:"%s | Forex Broker Technology"},
 description:"Brokerage technology planning, platform implementation, CRM, liquidity connectivity, digital experiences and company formation coordination.",
 applicationName:"Forex Broker Technology",
 openGraph:{type:"website",title:"Forex Broker Technology",description:"Technology for the business behind every trade.",siteName:"Forex Broker Technology"}
};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#101d35"};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><SiteHeader/>{children}<SiteFooter/></body></html>;
}
