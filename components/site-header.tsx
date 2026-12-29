"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState} from "react";
import {navigation} from "@/lib/site-data";

export function SiteHeader(){
 const pathname=usePathname();
 const [menuOpen,setMenuOpen]=useState(false);
 const [expanded,setExpanded]=useState<string|null>(null);

 useEffect(()=>{
  let frame=0;
  const update=()=>{
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const progress=Math.max(0,Math.min(1,(window.scrollY-200)/300));
    document.documentElement.style.setProperty("--header-progress",progress.toFixed(3));
    document.documentElement.dataset.headerCondensed=progress>.02?"true":"false";
   });
  };
  update();
  window.addEventListener("scroll",update,{passive:true});
  return ()=>{
   cancelAnimationFrame(frame);
   window.removeEventListener("scroll",update);
   delete document.documentElement.dataset.headerCondensed;
   document.documentElement.style.removeProperty("--header-progress");
  };
 },[]);

 return <header className={"site-header "+(pathname==="/" ?"site-header--home":"site-header--interior")}>
  <div className="header-inner">
   <Link className="brand" href="/" aria-label="Sunny Fintech home" onClick={()=>{setMenuOpen(false);setExpanded(null);}}>
    <span className="brand-mark"><svg viewBox="0 0 44 44" aria-hidden="true" focusable="false"><circle cx="22" cy="17" r="5" fill="#ef8a3c"/><path d="M22 5v4M10 10l3 3M34 10l-3 3M6 20h4M34 20h4" fill="none" stroke="#ffad6e" strokeWidth="2" strokeLinecap="round"/><path d="M9 30a13 13 0 0 1 26 0" fill="none" stroke="#ef8a3c" strokeWidth="3" strokeLinecap="round"/><path d="M6 31h32M13 37h18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/></svg></span>
    <span className="brand-copy"><strong>SUNNY</strong><small>FINTECH</small></span>
   </Link>
   <button className={"mobile-menu-toggle "+(menuOpen?"is-open":"")} type="button" aria-label={menuOpen?"Close navigation menu":"Open navigation menu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(value=>!value)}><span/><span/></button>
   <nav className={"primary-nav "+(menuOpen?"is-open":"")} aria-label="Main navigation">
    {navigation.map(item=>{
     const active=item.href==="/"?pathname==="/":pathname===item.href||pathname.startsWith(item.href+"/");
     return <div className={"nav-item "+(item.children?"has-dropdown ":"")+(active?"is-active":"")} key={item.href}>
      <Link className="nav-link" href={item.href} aria-current={active?"page":undefined} onClick={()=>{setMenuOpen(false);setExpanded(null);}}>{item.label}</Link>
      {item.children?<>
       <button className="nav-dropdown-toggle" type="button" aria-label={"Toggle "+item.label+" submenu"} aria-expanded={expanded===item.label} onClick={()=>setExpanded(current=>current===item.label?null:item.label)}><span aria-hidden="true">⌄</span></button>
       <div className={"dropdown-panel "+(expanded===item.label?"is-open":"")}>
        <div className="dropdown-kicker">{item.label}</div>
        {item.children.map(child=><Link className="dropdown-link" href={child.href} key={child.href} onClick={()=>setMenuOpen(false)}><span>{child.label}</span><span className="dropdown-arrow" aria-hidden="true">↗</span></Link>)}
       </div>
      </>:null}
     </div>;
    })}
   </nav>
   <Link className="header-cta" href="/contact-us" onClick={()=>{setMenuOpen(false);setExpanded(null);}}>Let&apos;s talk <span aria-hidden="true">↗</span></Link>
  </div>
 </header>;
}
