import {supabase} from "@/lib/supabase";
export type Item={title:string,href:string,kind:string,price:number,format:string};
export const lab:Item={title:"Agent Reliability Lab",href:"/agent-lab",kind:"Workbooks",price:9,format:"HTML + CSV · 12 cases"};
export async function getItems():Promise<Item[]>{
  const {data}=await supabase.from("products").select("slug,title,price,ui_metadata").eq("is_active",true);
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
