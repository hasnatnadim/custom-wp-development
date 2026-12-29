import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ConsultationForm} from "@/components/consultation-form";
import {FaqList} from "@/components/faq-list";
import {OfferingCard} from "@/components/offering-card";
import {ScrollReveal} from "@/components/scroll-reveal";
import {SectionHeading} from "@/components/section-heading";
import {AppIcon} from "@/components/app-icon";
import {getAllPageSlugs,getPageContent,getOfferingPage,services,solutions,companyFormation,insights} from "@/lib/site-data";
type RouteProps={params:Promise<{slug:string[]}>};
export function generateStaticParams(){return getAllPageSlugs().map(slug=>({slug}));}
export async function generateMetadata({params}:RouteProps):Promise<Metadata>{
 const {slug}=await params;const path=slug.join("/");const page=getPageContent(path);if(!page)return {};
 return {title:page.title,description:page.description,alternates:{canonical:"/"+path},openGraph:{title:page.title,description:page.description,url:"/"+path,siteName:"Sunny Fintech",images:[{url:"/opengraph-image",width:1200,height:630,alt:"Sunny Fintech — Forex Brokerage Technology and Consultancy"}]}};
}
export default async function ContentPage({params}:RouteProps){
 const {slug}=await params;const path=slug.join("/");const page=getPageContent(path);if(!page)notFound();
 const offering=getOfferingPage(path);const activeGroup=slug[0];
 const isCategory=path==="services"||path==="solutions"||path==="company-formation";
 const offerList=activeGroup==="services"?services:activeGroup==="solutions"?solutions:companyFormation;
 const basePath=(activeGroup==="services"||activeGroup==="solutions"||activeGroup==="company-formation")?"/"+activeGroup:"";
 return <main id="main-content" className="interior-page">
  <section className="page-hero"><div className="container page-hero-grid"><div className="page-hero-copy">
   <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>{page.eyebrow}</span></div>
   <p className="eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p className="page-hero-description">{page.description}</p>
   <div className="hero-actions"><Link className="button button-primary" href="/contact-us">Discuss your requirements <span aria-hidden="true">↗</span></Link><Link className="button button-outline-dark" href="/services">Explore services</Link></div>
  </div><div className={"page-hero-visual page-hero-visual--"+slug[0]}><Image src={page.image} alt={page.imageAlt} width={760} height={600} priority sizes="(max-width: 900px) 100vw, 44vw"/></div></div></section>

  {page.kind==="news"?<section className="section-pad"><div className="container"><ScrollReveal><SectionHeading eyebrow="EDITORIAL NOTES" title="Guides for the decisions ahead." description="Evergreen perspectives to help you prepare a useful brief for your team and technology providers."/></ScrollReveal><div className="insights-grid insights-grid--page insights-grid--editorial">{insights.map((item,index)=><ScrollReveal key={item.slug} delay={index*65}><article className={"insight-card insight-card--editorial insight-card--"+(index+1)}><div className="insight-card-image" role="img" aria-label={"Editorial photography illustrating "+item.category.toLowerCase()}/><div className="insight-card-content"><div className="insight-topline"><span>{item.category}</span><span>{item.read}</span></div><h3>{item.title}</h3><p>{item.summary}</p><Link className="text-link" href={item.href}>Read field note <span aria-hidden="true">↗</span></Link></div></article></ScrollReveal>)}</div></div></section>:null}

  {page.kind==="faq"?<section className="section-pad"><div className="container faq-page-layout"><div><p className="eyebrow">HELPFUL CONTEXT</p><h2>Clear expectations make better projects.</h2><p>These answers are a starting point. Confirm project-specific scope, permissions and vendor responsibilities in writing before making a commitment.</p></div><FaqList/></div></section>:null}

  {page.kind==="legal"?<section className="section-pad legal-content"><div className="container legal-layout"><div className="legal-main">{page.disclaimer?<p className="legal-draft-note">{page.disclaimer}</p>:null}{page.legalSections?.map((section,index)=><section className="legal-section" key={section.heading}><span>0{index+1}</span><div><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{section.points?<ul>{section.points.map(point=><li key={point}>{point}</li>)}</ul>:null}</div></section>)}</div><aside className="legal-aside"><p className="eyebrow">PLEASE NOTE</p><h2>Clear scope. Careful decisions.</h2><p>These pages are provisional website drafts and must be checked against the actual business, providers and applicable law before public launch.</p><Link className="text-link" href="/contact-us">Contact Sunny Fintech <span aria-hidden="true">↗</span></Link></aside></div></section>:null}

  {page.kind==="contact"?<section className="section-pad"><div className="container contact-layout"><div className="contact-side"><p className="eyebrow">START WITH CONTEXT</p><h2>Tell us where you want to go.</h2><p>Share a concise project brief. Include the business model, target markets, existing providers and the decision you need help with.</p><div className="contact-prompt-list">{page.bullets.map(b=><div key={b}><AppIcon name="check"/>{b}</div>)}</div><div className="contact-note"><strong>Privacy note</strong><p>Your enquiry is transmitted to the recipient configured by the site owner. Do not submit passwords, account credentials or confidential client records.</p></div></div><ConsultationForm/></div></section>:null}

  {page.kind!=="news"&&page.kind!=="faq"&&page.kind!=="contact"&&page.kind!=="legal"?<>
   <section className="section-pad content-intro-section"><div className="container content-intro-grid"><ScrollReveal><p className="eyebrow"><AppIcon name="briefcase"/> THE THINKING</p><h2>{offering?"A clearer plan for the work that matters.":"Built around your business, not a one-size-fits-all stack."}</h2></ScrollReveal><ScrollReveal delay={100}><p className="content-intro-copy">{page.intro}</p></ScrollReveal></div></section>
   {offering?<section className="section-pad detail-section"><div className="container detail-layout"><div><p className="eyebrow">WHAT THIS COVERS</p><h2>Make each dependency visible.</h2><div className="benefit-list">{page.bullets.map((b,index)=><div className="benefit-item" key={b}><span className="benefit-icon"><AppIcon name="check"/></span><p>{b}</p></div>)}</div></div><div className="deliverable-panel"><p className="eyebrow">POTENTIAL DELIVERABLES</p><h3>What a scoped engagement may include</h3><ul>{offering.deliverables.map(x=><li key={x}>{x}</li>)}</ul></div></div></section>:null}
   {isCategory?<section className="section-pad related-section"><div className="container"><ScrollReveal><SectionHeading eyebrow="EXPLORE THE CATALOGUE" title="Choose the workstream that fits your next decision." description="Each area can be scoped independently or coordinated with related technology and operations work."/></ScrollReveal><div className="offerings-grid">{offerList.map((item,index)=><ScrollReveal key={item.slug} delay={index*55}><OfferingCard item={item} index={index} basePath={basePath}/></ScrollReveal>)}</div></div></section>:null}
   {!offering&&!isCategory?<section className="section-pad about-values-section"><div className="container"><ScrollReveal><SectionHeading eyebrow="OUR PRINCIPLES" title="Clarity in the decisions. Care in the delivery." description="A useful technology engagement should leave your team with a better understanding of the system, providers and work still to be done."/></ScrollReveal><div className="value-grid">{page.bullets.map((b,index)=><ScrollReveal key={b} delay={index*70}><article className="value-card"><span>0{index+1}</span><p>{b}</p></article></ScrollReveal>)}</div></div></section>:null}
   {page.steps&&page.steps.length?<section className="section-pad process-section"><div className="container"><ScrollReveal><SectionHeading eyebrow="A PRACTICAL PROCESS" title="From first questions to a considered handover." description="The sequence is adapted to the scope, vendors and responsibilities agreed for your project."/></ScrollReveal><div className="process-grid">{page.steps.map((step,index)=><ScrollReveal key={step.title} delay={index*75}><article className="process-card"><span className="process-icon"><AppIcon name={index===0?"magnifyingGlass":index===1?"sitemap":index===2?"plug":"checklist"}/></span><h3>{step.title}</h3><p>{step.description}</p></article></ScrollReveal>)}</div></div></section>:null}
   {page.disclaimer?<div className="container"><p className="disclaimer-note">{page.disclaimer}</p></div>:null}
   {offering?<section className="section-pad related-section"><div className="container"><ScrollReveal><SectionHeading eyebrow="RELATED WORKSTREAMS" title="Explore the wider picture." description="Other parts of the technology and operating model may need to be considered alongside this work."/></ScrollReveal><div className="offerings-grid">{offerList.filter(x=>x.slug!==offering.slug).slice(0,3).map((item,index)=><ScrollReveal key={item.slug} delay={index*60}><OfferingCard item={item} index={index} basePath={basePath}/></ScrollReveal>)}</div></div></section>:null}
  </>:null}
  <section className="closing-cta"><div className="container closing-cta-inner"><div><p className="eyebrow eyebrow-light">LET&apos;S TALK THROUGH THE DETAILS</p><h2>Make the next decision with a clearer picture.</h2></div><Link className="button button-primary" href="/contact-us">Start a conversation <span aria-hidden="true">↗</span></Link></div></section>
 </main>;
}
