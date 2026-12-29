import {ImageResponse} from "next/og";

export const alt = "Sunny Fintech — Forex Brokerage Technology and Consultancy";
export const size = {width:1200,height:630};
export const contentType = "image/png";

export default function OpenGraphImage(){
  return new ImageResponse(
    <div style={{
      width:"100%",height:"100%",display:"flex",flexDirection:"column",
      justifyContent:"space-between",padding:"66px 78px",
      background:"radial-gradient(circle at 82% 30%,rgba(239,138,60,.22),transparent 28%),linear-gradient(120deg,#091427 0%,#142846 58%,#0d1b32 100%)",
      color:"#fff",fontFamily:"Arial, sans-serif"
    }}>
      <div style={{display:"flex",alignItems:"center",gap:18}}>
        <div style={{width:56,height:56,display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid rgba(255,255,255,.55)"}}>
          <svg viewBox="0 0 44 44" width="42" height="42">
            <circle cx="22" cy="17" r="5" fill="#ef8a3c"/>
            <path d="M22 5v4M10 10l3 3M34 10l-3 3M6 20h4M34 20h4" fill="none" stroke="#ffad6e" strokeWidth="2" strokeLinecap="round"/>
            <path d="M9 30a13 13 0 0 1 26 0" fill="none" stroke="#ef8a3c" strokeWidth="3" strokeLinecap="round"/>
            <path d="M6 31h32M13 37h18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:5}}>
          <span style={{fontSize:18,fontWeight:800,letterSpacing:5}}>SUNNY</span>
          <span style={{fontSize:12,fontWeight:700,letterSpacing:7,color:"#ffad6e"}}>FINTECH</span>
        </div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:22,maxWidth:900}}>
        <div style={{fontSize:17,fontWeight:700,letterSpacing:5,color:"#ffad6e"}}>FOREX BROKERAGE TECHNOLOGY &amp; CONSULTANCY</div>
        <div style={{display:"flex",flexDirection:"column",fontSize:68,lineHeight:1.04,fontWeight:700,letterSpacing:-3}}>Technology for the<br/>business behind every trade.</div>
        <div style={{fontSize:22,color:"rgba(255,255,255,.72)"}}>Strategy · Integration · Operations · Consultation</div>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",borderTop:"1px solid rgba(255,255,255,.22)",paddingTop:22,fontSize:14,color:"rgba(255,255,255,.55)"}}>
        <span>sunny-fintech.vercel.app</span>
        <span style={{color:"#ffad6e",letterSpacing:3,fontWeight:700}}>SUNNY FINTECH</span>
      </div>
    </div>,
    {...size}
  );
}
