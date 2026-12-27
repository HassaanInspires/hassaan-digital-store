import {supabase} from "@/lib/supabase";

const blocked=()=>Response.json({available:false},{status:404});
async function read(path:string,key:string){
  const result=await fetch("https://api.lemonsqueezy.com/v1/"+path,{
    headers:{Authorization:"Bearer "+key,Accept:"application/vnd.api+json"},
    redirect:"error",cache:"no-store",signal:AbortSignal.timeout(6500)
  });
  if(!result.ok)throw Error();
  return (await result.json()).data;
}
export async function GET(request:Request){
  const slug=new URL(request.url).searchParams.get("slug");
  const key=process.env.LEMONSQUEEZY_API_KEY;
  const test=process.env.LEMONSQUEEZY_MODE!=="live";
  const store=process.env.LEMONSQUEEZY_STORE_ID;
  if(!key||!slug||!/^[a-z0-9-]{1,96}$/.test(slug)||(!test&&!store))return blocked();
  try {
    const lab=slug==="agent-reliability-lab";
    const item=lab?{title:"Agent Reliability Lab",price:9,lemon_squeezy_product_id:process.env.LEMONSQUEEZY_LAB_PRODUCT_ID}:
      (await supabase.from("products").select("title,price,lemon_squeezy_product_id").eq("slug",slug).eq("is_active",true).single()).data;
    if(!item||Number(item.price)<=0)return blocked();
    const id=item.lemon_squeezy_product_id;
    if(!id&&!(lab&&test))return blocked();
    if(id&&!/^\d+$/.test(id))return blocked();
    const products=id?[await read("products/"+id,key)]:await read("products?page[size]=100",key);
    const matches=products.filter((p:{attributes:{name:string}})=>p.attributes.name===item.title);
    if(matches.length!==1)return blocked();
    const product=matches[0],p=product.attributes;
    if(p.test_mode!==test||p.status!=="published"||p.price!==Math.round(Number(item.price)*100)||
      (store&&String(p.store_id)!==store)||!/^\d+$/.test(product.id))return blocked();
    const [merchant,variants]=await Promise.all([read("stores/"+p.store_id,key),read("variants?filter[product_id]="+product.id,key)]);
    if(merchant.attributes.currency!=="USD"||variants.length!==1)return blocked();
    const v=variants[0].attributes;
    if(String(v.product_id)!==product.id||v.test_mode!==test||v.is_subscription!==false||v.status!=="published"||v.pay_what_you_want||v.price!==p.price)return blocked();
    const files=await read("files?filter[variant_id]="+variants[0].id,key);
    if(!files.some((f:{attributes:{variant_id:number;status:string;test_mode:boolean;name:string}})=>
      String(f.attributes.variant_id)===variants[0].id&&f.attributes.status==="published"&&f.attributes.test_mode===test&&
      (!lab||f.attributes.name==="Agent-Reliability-Lab.zip")))return blocked();
    const url=new URL(p.buy_now_url);
    if(url.origin!=="https://"+merchant.attributes.slug+".lemonsqueezy.com"||!/^\/(checkout\/)?buy\/[a-f0-9-]+$/i.test(url.pathname))return blocked();
    url.searchParams.set("embed","1");
    return Response.json({url:url.href,test},{headers:{"Cache-Control":"no-store"}});
  } catch {return Response.json({available:false},{status:503});}
}
