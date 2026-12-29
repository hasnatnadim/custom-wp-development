"use client";
import Image from "next/image";
import Link from "next/link";
import type {Offering} from "@/lib/site-data";
import {AppIcon,getOfferingIcon} from "@/components/app-icon";

export function OfferingCard({item,index,basePath}:{item:Offering;index:number;basePath:string}){
 return <article className="offering-card">
  <Link className="offering-card-media" href={basePath+"/"+item.slug} aria-label={"Explore "+item.label}>
   <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"/>
   <span className="offering-index">{String(index+1).padStart(2,"0")}</span>
   <span className="offering-card-icon"><AppIcon name={getOfferingIcon(item.slug)}/></span>
  </Link>
  <div className="offering-card-copy">
   <p className="eyebrow">{item.eyebrow}</p>
   <h3>{item.label}</h3>
   <p>{item.summary}</p>
   <Link className="text-link" href={basePath+"/"+item.slug}>Explore service <AppIcon name="arrowRight"/></Link>
  </div>
 </article>;
}
