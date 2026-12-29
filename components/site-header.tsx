"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {navigation} from "@/lib/site-data";
import {AppIcon,getOfferingIcon} from "@/components/app-icon";

function iconForLink(href:string){
  if(href==="/about"||href.startsWith("/about/"))return "about" as const;
  if(href==="/news-updates"||href.startsWith("/news-updates/"))return "insights" as const;
  if(href==="/faqs")return "faq" as const;
  if(href==="/contact-us")return "contact" as const;
  const slug=href.split("/").filter(Boolean).at(-1);
  return slug?getOfferingIcon(slug):"services" as const;
}

export function SiteHeader(){
  const pathname=usePathname();
  const rootRef=useRef<HTMLElement>(null);
  const [openMenuPath,setOpenMenuPath]=useState<string|null>(null);
  const [expandedItem,setExpandedItem]=useState<{path:string;label:string}|null>(null);
  const menuOpen=openMenuPath===pathname;

  useEffect(()=>{
    let frame=0;
    const update=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const progress=Math.max(0,Math.min(1,(window.scrollY-120)/220));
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

  useEffect(()=>{
    const closeOnEscape=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){
        setOpenMenuPath(null);
        setExpandedItem(null);
      }
    };
    const closeOnOutside=(event:PointerEvent)=>{
      if(rootRef.current&&!rootRef.current.contains(event.target as Node)){
        setOpenMenuPath(null);
        setExpandedItem(null);
      }
    };
    document.addEventListener("keydown",closeOnEscape);
    document.addEventListener("pointerdown",closeOnOutside);
    return ()=>{
      document.removeEventListener("keydown",closeOnEscape);
      document.removeEventListener("pointerdown",closeOnOutside);
    };
  },[]);

  return <header ref={rootRef} className={"site-header "+(pathname==="/"?"site-header--home":"site-header--interior")}>
    <div className="header-inner">
      <Link className="brand" href="/" aria-label="Sunny Fintech home">
        <span className="brand-mark"><svg viewBox="0 0 44 44" aria-hidden="true" focusable="false"><circle cx="22" cy="17" r="5" fill="#ef8a3c"/><path d="M22 5v4M10 10l3 3M34 10l-3 3M6 20h4M34 20h4" fill="none" stroke="#ffad6e" strokeWidth="2" strokeLinecap="round"/><path d="M9 30a13 13 0 0 1 26 0" fill="none" stroke="#ef8a3c" strokeWidth="3" strokeLinecap="round"/><path d="M6 31h32M13 37h18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/></svg></span>
        <span className="brand-copy"><strong>SUNNY</strong><small>FINTECH</small></span>
      </Link>

      <button className={"mobile-menu-toggle "+(menuOpen?"is-open":"")} type="button" aria-label={menuOpen?"Close navigation menu":"Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={()=>{setOpenMenuPath(menuOpen?null:pathname);setExpandedItem(null);}}>
        <AppIcon name={menuOpen?"close":"menu"}/>
        <span>{menuOpen?"Close":"Menu"}</span>
      </button>

      <nav id="primary-navigation" className={"primary-nav "+(menuOpen?"is-open":"")} aria-label="Main navigation">
        {navigation.map(item=>{
          const active=item.href==="/"?pathname==="/":pathname===item.href||pathname.startsWith(item.href+"/");
          const isExpanded=expandedItem?.path===pathname&&expandedItem.label===item.label;
          const panelId="nav-panel-"+item.href.replaceAll("/","-").replace(/^-+/,"");
          return <div className={"nav-item "+(item.children?"has-dropdown ":"")+(active?"is-active":"")} key={item.href}>
            <div className="nav-item-main">
              <Link className="nav-link" href={item.href} aria-current={active?"page":undefined} onClick={()=>{setOpenMenuPath(null);setExpandedItem(null);}}>
                {item.label}
              </Link>
              {item.children?<button className="nav-dropdown-toggle" type="button" aria-label={"Toggle "+item.label+" menu"} aria-expanded={isExpanded} aria-controls={panelId} onClick={()=>setExpandedItem(current=>current?.path===pathname&&current.label===item.label?null:{path:pathname,label:item.label})}>
                <AppIcon name="chevronDown"/>
              </button>:null}
            </div>
            {item.children?<div id={panelId} className={"dropdown-panel "+(isExpanded?"is-open":"")} aria-label={item.label+" menu"}>
              <div className="dropdown-panel-head">
                <div><span className="dropdown-kicker">EXPLORE</span><strong>{item.label}</strong></div>
                <Link className="dropdown-overview" href={item.href} onClick={()=>{setOpenMenuPath(null);setExpandedItem(null);}}>View overview <AppIcon name="arrowRight"/></Link>
              </div>
              <div className="dropdown-grid">
                {item.children.map(child=><Link className="dropdown-link" href={child.href} key={child.href} onClick={()=>{setOpenMenuPath(null);setExpandedItem(null);}}>
                  <span className="dropdown-link-icon"><AppIcon name={iconForLink(child.href)}/></span>
                  <span className="dropdown-link-copy"><strong>{child.label}</strong><small>Explore this workstream</small></span>
                  <AppIcon name="arrowRight" className="dropdown-arrow"/>
                </Link>)}
              </div>
            </div>:null}
          </div>;
        })}
      </nav>
      <Link className="header-cta" href="/contact-us" onClick={()=>{setOpenMenuPath(null);setExpandedItem(null);}}>Book a consultation <AppIcon name="external"/></Link>
    </div>
  </header>;
}
