import {BagButton} from "@/components/Shop";
import Link from "next/link";
import {LemonBuyButton} from "@/components/checkout/LemonBuyButton";
export const metadata={title:"Agent Reliability Lab | Muhammad Hassaan Khan"};
export default function Lab(){
 return <main className="pt-8 pb-16 px-6 text-zinc-950">
  <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
   <div>
    <div className="p-8 sm:p-12 bg-[#d5fc53] text-zinc-950 rounded-3xl">
     <p className="uppercase tracking-widest text-sm text-zinc-800">HK &nbsp; / &nbsp; Offline workbook</p>
     <svg viewBox="0 0 440 248" className="w-full my-8" aria-hidden="true">
      {Array.from({length:24},(_,i)=><ellipse key={i} cx={120+i*8.7} cy="124" rx="95" ry="47" transform={`rotate(${i*7} ${120+i*8.7} 124)`} fill="none" stroke="#171715" strokeWidth="2"/>)}
     </svg>
     <b className="text-4xl tracking-tight">Agent Reliability Lab</b>
     <p className="mt-4 text-zinc-800">12 cases · HTML workbook + CSV</p>
    </div>
   </div>
   <div className="space-y-5 self-center">
    <p className="text-zinc-600 font-semibold">By Muhammad Hassaan Khan</p>
    <h1 className="text-4xl sm:text-5xl tracking-tighter font-bold">Agent Reliability Lab</h1>
    <p className="text-lg leading-relaxed text-zinc-600">When a tool times out, should your agent retry? Practice decisions about permissions, stale data and failed actions before they affect a customer.</p>
    <ul className="space-y-2 list-disc pl-5">
     <li>12 interactive scenarios with explanations and pass conditions</li>
     <li>Downloadable score report and a CSV evaluation matrix</li>
     <li>Offline ZIP for one user. Open in a browser with JavaScript enabled.</li>
    </ul>
    <div className="flex flex-wrap gap-4 items-center">
     <a className="rounded-full px-5 py-3 bg-[#e4e4ff] font-semibold text-zinc-950" href="/agent-lab-sample.html">Try two free cases</a>
     <a download href="/agent-lab-sample.html" className="underline underline-offset-4">Download sample</a>
    </div>
    <div className="flex justify-between items-center border-t border-zinc-200 pt-4"><strong id="purchase" className="text-xl">$9 USD</strong><BagButton/></div>
    <LemonBuyButton slug="agent-reliability-lab"/>
    <p className="text-sm text-zinc-600">One-time payment. When available, Lemon Squeezy handles checkout and sends a receipt with download access. <Link className="underline" href="/refunds">Refunds and support</Link></p>
   </div>
  </div>
 </main>
}
