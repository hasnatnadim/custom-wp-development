import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {articles} from "@/lib/articles";

type RouteProps={params:Promise<{slug:string}>};

export function generateStaticParams(){
  return articles.map(article=>({slug:article.slug}));
}

export async function generateMetadata({params}:RouteProps):Promise<Metadata>{
  const {slug}=await params;
  const article=articles.find(item=>item.slug===slug);
  if(!article)return {};
  const canonical="/news-updates/"+article.slug;
  return {
    title:article.title,
    description:article.summary,
    alternates:{canonical},
    openGraph:{type:"article",title:article.title,description:article.summary,url:canonical,siteName:"Sunny Fintech",images:[{url:"/opengraph-image",width:1200,height:630,alt:"Sunny Fintech — Forex Brokerage Technology and Consultancy"}]}
  };
}

export default async function EditorialArticlePage({params}:RouteProps){
  const {slug}=await params;
  const article=articles.find(item=>item.slug===slug);
  if(!article)notFound();

  const structuredData={
    "@context":"https://schema.org",
    "@type":"Article",
    headline:article.title,
    description:article.summary,
    author:{"@type":"Organization",name:"Sunny Fintech"},
    publisher:{"@type":"Organization",name:"Sunny Fintech",url:"https://sunny-fintech.vercel.app"},
    mainEntityOfPage:"https://sunny-fintech.vercel.app/news-updates/"+article.slug
  };

  return <main id="main-content" className="article-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/>
    <section className="article-hero">
      <div className="container">
        <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/news-updates">News &amp; Updates</Link><span>/</span><span>Field note</span></div>
        <p className="eyebrow">SUNNY FINTECH / FIELD NOTES</p>
        <p className="article-category">{article.category} <span>·</span> {article.read}</p>
        <h1>{article.title}</h1>
        <p className="article-standfirst">{article.summary}</p>
      </div>
    </section>
    <section className="article-body section-pad">
      <div className="container article-layout">
        <article className="article-content">
          <p className="article-intro">{article.intro}</p>
          {article.sections.map((section,index)=><section className="article-section" key={section.heading}>
            <div className="article-section-number">0{index+1}</div>
            <div><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
              {section.points?<ul>{section.points.map(point=><li key={point}>{point}</li>)}</ul>:null}
            </div>
          </section>)}
          <div className="article-disclaimer">These field notes are general technology-planning information, not legal, tax, regulatory, investment or trading advice. Confirm requirements with the relevant providers and qualified professionals before making a decision.</div>
          <Link className="text-link" href="/news-updates">← Back to News &amp; Updates</Link>
        </article>
        <aside className="article-aside">
          <p className="eyebrow">QUESTIONS TO TAKE INTO YOUR PROJECT</p>
          <h2>Start with the right brief.</h2>
          <ul>{article.keyQuestions.map(question=><li key={question}>{question}</li>)}</ul>
          <div className="article-aside-cta"><span>NEED A SECOND SET OF EYES?</span><strong>Map the technology decisions before you commit.</strong><Link className="button button-primary" href="/contact-us">Discuss your project <span aria-hidden="true">↗</span></Link></div>
        </aside>
      </div>
    </section>
  </main>;
}
