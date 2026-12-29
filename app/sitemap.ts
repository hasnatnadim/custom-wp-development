import type {MetadataRoute} from "next";
import {getAllPageSlugs,site} from "@/lib/site-data";
import {articles} from "@/lib/articles";

export default function sitemap():MetadataRoute.Sitemap{
 const base=site.website;
 const routes=["",...getAllPageSlugs().map(parts=>parts.join("/")),...articles.map(article=>"news-updates/"+article.slug)];
 return routes.map(path=>({
  url:path?base+"/"+path:base,
  changeFrequency:path===""?"weekly":"monthly",
  priority:path===""?1:path==="services"||path==="solutions"||path==="company-formation"?0.85:0.65
 }));
}
