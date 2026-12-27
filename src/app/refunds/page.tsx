import Link from "next/link";
export const metadata={title:"Refunds and downloads | Muhammad Hassaan Khan"};
export default function Refunds(){
 return <main className="max-w-2xl mx-auto pt-36 pb-24 px-6 space-y-6 leading-relaxed">
  <h1 className="text-4xl font-bold tracking-tight">Refunds and downloads</h1>
  <p>For purchases through Lemon Squeezy, check the email address you used at checkout for your receipt and download link. Check your spam folder before ordering again.</p>
  <h2 className="text-2xl font-semibold">Need help with an order?</h2>
  <p>If you were charged twice, cannot download your files, or received a product that differs from its description, contact us with your order number and a short explanation. Never send a card number, password or verification code.</p>
  <p>Refund requests are reviewed individually under our <Link className="underline" href="/terms">terms</Link>. You can also contact Lemon Squeezy through your receipt. Purchases on partner websites follow the partner’s own policies.</p>
  <Link href="/contact" className="inline-block rounded-full bg-zinc-950 px-6 py-3 text-white">Contact support</Link>
 </main>
}
