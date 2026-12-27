"use client";
import {useState} from "react";

type Checkout = { url: string; test: boolean };
type LemonWindow = Window & { LemonSqueezy?: { Url: { Open: (url:string)=>void } } };
export function LemonBuyButton({slug}:{slug:string}) {
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [checkout,setCheckout]=useState<Checkout|null>(null);
  async function check() {
    setBusy(true);
    setMessage("");
    try {
      const response=await fetch("/api/checkout?slug="+encodeURIComponent(slug),{cache:"no-store"});
      if(response.status===404) {
        setMessage("Prelaunch · Card payments are not open yet. No order was placed.");
        return;
      }
      if(!response.ok) throw Error();
      setCheckout(await response.json());
    } catch {setMessage("Checkout is unavailable. Please try again later.");}
    finally {setBusy(false);}
  }
  function pay(){
    if(!checkout)return;
    const api=(window as LemonWindow).LemonSqueezy;
    if(!api){setMessage("The checkout window could not load. Please refresh or try another browser.");return;}
    try {api.Url.Open(checkout.url);}
    catch {setMessage("Could not open checkout. Please refresh and try again.");}
  }
  return <div className="space-y-3">
    {checkout?.test && <p className="text-amber-900 font-semibold">Test mode only · No real charges. Use test cards only.</p>}
    <button type="button" disabled={busy} onClick={checkout?pay:check}
      className="w-full rounded-full bg-zinc-950 px-6 py-4 text-white font-semibold hover:bg-emerald-900 cursor-pointer disabled:opacity-60">
      {busy?"Checking…":checkout?(checkout.test?"Open test checkout":"Pay by card"):"Check availability"}
    </button>
    <p role="status" className="text-sm leading-relaxed text-zinc-600">{message}</p>
  </div>;
}
