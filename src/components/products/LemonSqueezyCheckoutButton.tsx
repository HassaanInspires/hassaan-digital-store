// Legacy entry point. Direct customers to the current product and order review.
export function LemonSqueezyCheckoutButton({title}:{title:string;price:number;productId?:string;variantId?:string;affiliateUrl?:string;isAffiliate?:boolean}){
 return <a href={title==="Agent Reliability Lab"?"/agent-lab":"/catalog"}>View available products</a>
}
