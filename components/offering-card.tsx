import Image from "next/image";
import Link from "next/link";
import type {Offering} from "@/lib/site-data";
import {TiltCard} from "@/components/tilt-card";
export function OfferingCard({item,index,basePath}:{item:Offering;index:number;basePath:string}){
 return <TiltCard className="offering-card-wrap"><article className="offering-card"><div className="offering-card-art"><Image src={item.image} alt={item.imageAlt} width={560} height={400} sizes="(max-width: 760px) 100vw, 33vw"/><span className="offering-index">{String(index+1).padStart(2,"0")}</span></div><div className="offering-card-copy"><p className="eyebrow">{item.eyebrow}</p><h3>{item.label}</h3><p>{item.summary}</p><Link className="text-link" href={basePath+"/"+item.slug}>Explore service <span aria-hidden="true">↗</span></Link></div></article></TiltCard>;
}
