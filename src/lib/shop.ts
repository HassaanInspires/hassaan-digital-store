import {supabase} from "@/lib/supabase";
export type Item={title:string,href:string,kind:string,price:number,format:string};
export const lab:Item={title:"Agent Reliability Lab",href:"/agent-lab",kind:"Workbooks",price:9,format:"HTML + CSV · 12 cases"};
import {cache} from "react";
import {PRODUCTS} from "@/data/products";

// Only the three previously published descriptions are available offline.
export const getPublished=cache(async()=>{
  const {data,error}=await supabase.from("products")
    .select("*")
    .eq("is_active",true).abortSignal(AbortSignal.timeout(3200));
  if(!error)return {preview:false,rows:data||[]};
  return {preview:true,rows:PRODUCTS.map(p=>({
    slug:p.id,title:p.title,price:p.price,subtitle:p.subtitle,description:p.description,
    ui_metadata:{type:p.type,category:p.category,affiliateUrl:p.details.affiliateUrl,
      badge:p.type==="affiliate"?"External resource":"Coming soon"}
  }))};
});
export async function getItems():Promise<Item[]>{
  const {rows:data}=await getPublished();
  return [
    lab,
    {title:"Agent Test Planner",href:"/agent-test-planner.csv",kind:"Templates",price:0,format:"CSV · 5 test scenarios"},
    {title:"Tool Permissions Checklist",href:"/tool-permissions.md",kind:"Guides",price:0,format:"Markdown · 9 checks"},
    ...(data??[]).filter(p=>p.slug!=="agent-reliability-lab").map(p=>({
      title:p.title,href:"/products/"+encodeURIComponent(p.slug),price:Number(p.price),
      kind:"Resources",format:p.ui_metadata?.badge||"Developer resource"
    }))
  ]
}
