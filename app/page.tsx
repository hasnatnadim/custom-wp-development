import Image from "next/image";
import Link from "next/link";
import {OfferingCard} from "@/components/offering-card";
import {ScrollReveal} from "@/components/scroll-reveal";
import {SectionHeading} from "@/components/section-heading";
import {FaqList} from "@/components/faq-list";
import {AppIcon,getOfferingIcon} from "@/components/app-icon";
import {services,solutions,companyFormation,insights} from "@/lib/site-data";

export default function HomePage(){
 return <main id="main-content">
  <section className="hero-section" aria-labelledby="hero-title">
   <div className="hero-grid-lines" aria-hidden="true"/>
   <div className="hero-container container">
    <div className="hero-content">
     <p className="eyebrow eyebrow-light"><span className="eyebrow-pulse"/> FOREX BROKERAGE TECHNOLOGY & CONSULTING</p>
     <h1 id="hero-title">The technology behind your <span>next move.</span></h1>
     <p className="hero-lead">Build, connect and evolve your brokerage with a technology partner focused on the systems, integrations and operational journeys behind the business.</p>
     <div className="hero-actions"><Link className="button button-primary" href="/contact-us">Plan your next move <AppIcon name="arrowRight"/></Link><Link className="button button-ghost" href="/services">Explore our services <AppIcon name="arrowRight"/></Link></div>
     <div className="hero-proof"><div className="proof-line"/><p>Platform strategy <span>·</span> Connectivity <span>·</span> Operations <span>·</span> Consultation</p></div>
    </div>
    <div className="hero-visual">
     <div className="hero-photo-frame" role="img" aria-label="Professional financial analytics and trading workstation">
      <div className="hero-photo-caption"><span>PLATFORM TECHNOLOGY</span><strong>Built for the business behind every trade.</strong></div>
     </div>
    </div>
   </div>
   <div className="hero-bottom container"><span>01 / DISCOVER</span><span className="hero-bottom-rule"/><span>FROM CONCEPT TO CONNECTED OPERATIONS</span></div>
  </section>

  <section className="intro-band section-pad"><div className="container intro-grid">
   <ScrollReveal><p className="eyebrow">MORE THAN SOFTWARE</p><h2>Every part of your brokerage should work <span>as one.</span></h2></ScrollReveal>
   <ScrollReveal delay={100}><p className="intro-copy">A platform on its own is not a complete brokerage. It takes considered technology choices, well-planned integrations and clear operating responsibilities to create a business that can move forward with confidence.</p><Link className="text-link" href="/about/about-us">Get to know us <span aria-hidden="true">↗</span></Link></ScrollReveal>
  </div></section>

  <section className="system-landscape section-pad">
   <div className="container system-landscape-grid">
    <ScrollReveal className="system-landscape-copy">
     <p className="eyebrow">THE BROKERAGE ECOSYSTEM</p>
     <h2>One business. <span>Many moving parts.</span></h2>
     <p>Trading technology, client operations, liquidity, payments and corporate foundations rarely work in isolation. We help make the connections visible before they become expensive surprises.</p>
     <div className="landscape-principles">
      <div><span>01</span><strong>See the whole picture</strong><small>Map the systems and people around each workflow.</small></div>
      <div><span>02</span><strong>Make dependencies clear</strong><small>Understand providers, handovers and ownership.</small></div>
      <div><span>03</span><strong>Move with a plan</strong><small>Sequence decisions, integration and testing.</small></div>
     </div>
    </ScrollReveal>
    <ScrollReveal delay={120} className="system-landscape-media">
     <div className="landscape-photo landscape-photo-main" role="img" aria-label="Contemporary technology workspace with large windows and natural light"><span>TECHNOLOGY STRATEGY</span></div>
     <div className="landscape-photo-stack">
      <div className="landscape-photo landscape-photo-data" role="img" aria-label="Financial analytics displayed on a digital screen"><span>DATA &amp; CONNECTIVITY</span></div>
      <div className="landscape-photo landscape-photo-team" role="img" aria-label="Professional team collaborating around a project"><span>PEOPLE &amp; OPERATIONS</span></div>
     </div>
     <div className="landscape-media-footer"><span>STRATEGY</span><i/><span>ARCHITECTURE</span><i/><span>INTEGRATION</span><i/><span>OPERATIONS</span></div>
    </ScrollReveal>
   </div>
  </section>

  <section className="services-section section-pad" id="services"><div className="container">
   <ScrollReveal><SectionHeading eyebrow="WHAT WE DO" title="The essential technology, thoughtfully connected." description="Choose a focused service or bring the right workstreams together around your brokerage goals."/></ScrollReveal>
   <div className="offerings-grid">{services.map((item,index)=><ScrollReveal key={item.slug} delay={index*70}><OfferingCard item={item} index={index} basePath="/services"/></ScrollReveal>)}</div>
   <div className="section-link-row"><span>01 — SERVICES</span><Link className="text-link" href="/services">View all services <span aria-hidden="true">↗</span></Link></div>
  </div></section>

  <section className="solutions-section section-pad"><div className="container">
   <ScrollReveal><SectionHeading eyebrow="SOLUTIONS THAT FIT" title="From first blueprint to a connected operation." description="Start where you are. We help bring the right people, technology and project decisions into one coordinated plan." light/></ScrollReveal>
   <div className="solution-feature-grid">{solutions.map((item,index)=><ScrollReveal key={item.slug} delay={index*60}><Link className="solution-feature-card" href={"/solutions/"+item.slug}>
    <div className="solution-card-image"><Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"/><span className="solution-card-icon"><AppIcon name={getOfferingIcon(item.slug)}/></span><span className="solution-card-number">0{index+1}</span></div>
    <div className="solution-card-copy"><p className="eyebrow eyebrow-light">{item.eyebrow}</p><h3>{item.label}</h3><p>{item.summary}</p><span className="solution-card-link">Explore solution <AppIcon name="arrowRight"/></span></div>
   </Link></ScrollReveal>)}</div>
   <div className="section-link-row section-link-row--light"><span>02 — SOLUTIONS</span><Link className="text-link text-link-light" href="/solutions">Explore all solutions <span aria-hidden="true">↗</span></Link></div>
  </div></section>

  <section className="approach-section section-pad"><div className="container approach-layout">
   <ScrollReveal className="approach-intro"><p className="eyebrow">HOW WE WORK</p><h2>Clarity first.<br/><span>Execution next.</span></h2><p>Good technology projects begin with the right questions. Our process keeps decisions visible, dependencies understood and the work aligned with your business.</p><Link className="text-link" href="/about/why-choose-us">Why work with us <span aria-hidden="true">↗</span></Link></ScrollReveal>
   <div className="approach-steps">{[["01","Discover","Understand your business model, current systems and the outcome you want."],["02","Architect","Map providers, technology, integrations, responsibilities and delivery sequence."],["03","Implement","Coordinate configuration, development, vendor work and meaningful testing."],["04","Handover","Document the setup, access, support routes and next operational steps."]].map(([number,title,description],index)=><ScrollReveal key={number} delay={index*75}><div className="approach-step"><span className="step-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="step-arrow" aria-hidden="true">↗</span></div></ScrollReveal>)}</div>
  </div></section>

  <section className="formation-section"><div className="container formation-panel">
   <div className="formation-copy"><p className="eyebrow eyebrow-light">CORPORATE FOUNDATIONS</p><h2>Build the business foundation with the right specialists beside you.</h2><p>Company structure, regulatory permissions, banking and technology are connected decisions. We help coordinate the project and the questions that need qualified professional input.</p><Link className="button button-primary" href="/company-formation">Explore company formation <span aria-hidden="true">↗</span></Link></div>
   <div className="formation-art formation-photo"><Image src={companyFormation[0].image} alt={companyFormation[0].imageAlt} fill sizes="(max-width: 760px) 90vw, 40vw"/></div>
   <div className="formation-index-list">{companyFormation.map((item,index)=><Link href={"/company-formation/"+item.slug} key={item.slug}><span>0{index+1}</span>{item.label}<span aria-hidden="true">↗</span></Link>)}</div>
  </div></section>

  <section className="insights-section section-pad"><div className="container">
   <ScrollReveal><SectionHeading eyebrow="THINK AHEAD" title="Useful perspectives for better decisions." description="Straightforward reading to help you frame the questions before committing to a system or provider."/></ScrollReveal>
   <div className="insights-grid insights-grid--editorial">{insights.map((item,index)=><ScrollReveal delay={index*65} key={item.slug}><article className={"insight-card insight-card--editorial insight-card--"+(index+1)}><div className="insight-card-image" role="img" aria-label={"Editorial photography illustrating "+item.category.toLowerCase()}/><div className="insight-card-content"><div className="insight-topline"><span>{item.category}</span><span>{item.read}</span></div><h3>{item.title}</h3><p>{item.summary}</p><Link className="text-link" href={item.href}>Read field note <span aria-hidden="true">↗</span></Link></div></article></ScrollReveal>)}</div>
   <div className="section-link-row"><span>03 — INSIGHTS</span><Link className="text-link" href="/news-updates">View news & updates <span aria-hidden="true">↗</span></Link></div>
  </div></section>

  <section className="faq-preview-section section-pad"><div className="container faq-preview-grid">
   <ScrollReveal><p className="eyebrow">GOOD TO KNOW</p><h2>Questions worth asking <span>before you start.</span></h2><p className="faq-preview-copy">Understand what technology support covers, how providers fit together and where independent professional advice is essential.</p><Link className="text-link" href="/faqs">Browse all FAQs <span aria-hidden="true">↗</span></Link></ScrollReveal>
   <ScrollReveal delay={120}><FaqList limit={4}/></ScrollReveal>
  </div></section>

  <section className="closing-cta"><div className="container closing-cta-inner"><div><p className="eyebrow eyebrow-light">YOUR NEXT STEP STARTS HERE</p><h2>Let&apos;s make your next technology decision a clearer one.</h2></div><Link className="button button-primary" href="/contact-us">Start a conversation <span aria-hidden="true">↗</span></Link></div></section>
 </main>;
}
