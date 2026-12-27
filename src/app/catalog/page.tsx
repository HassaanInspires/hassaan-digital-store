import React from "react";
import {supabase} from "@/lib/supabase";
import Link from "next/link";
import { StorefrontCatalog } from "@/components/catalog/StorefrontCatalog";

export default async function CatalogPage() {
  const {data} = await supabase.from("products").select("*").eq("is_active",true);
  return (
    <div className="min-h-screen text-zinc-950 font-sans selection:bg-zinc-200 selection:text-zinc-900 pt-32 sm:pt-40 pb-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-zinc-100 text-zinc-800 border border-zinc-200">
            Precision Catalog · 2026
          </span>
          <h1 className="font-sans text-4xl sm:text-6xl font-black tracking-tighter text-zinc-950 leading-[0.95]">
            Engineering Blueprints &amp; Tooling
          </h1>
          <p className="font-sans text-base sm:text-lg text-zinc-600 leading-relaxed">
            Browse digital workbooks and resources for developers.
          </p>
        </div>

        {/* Dynamic Filtered Product Grid */}
        <div className="pt-4">
          <Link href="/agent-lab" className="block bg-emerald-950 text-white p-8 mb-8 rounded-3xl">
            <span className="text-emerald-200 font-semibold">Interactive workbook · $9 USD</span>
            <h2 className="text-3xl font-bold my-3">Agent Reliability Lab</h2>
            <p>Practice 12 decisions about AI tools and permissions. Try two cases free.</p>
          </Link>
          {data?.length ? <StorefrontCatalog products={data} /> : null}
        </div>
      </div>
    </div>
  );
}
