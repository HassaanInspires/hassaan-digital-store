"use client";
import {useEffect,useState,useRef} from "react";
import {Heart,ShoppingBag,Search,Download,X,Menu} from "lucide-react";
import type {Item} from "@/lib/shop";
function Burst({n=13}:{n?:number}){
 return <polygon points={Array.from({length:n*2},(_,i)=>{
   const a=i*Math.PI/n,r=i%2?(n===13?47:86):99;
   return Math.round(Math.cos(a)*r)+","+Math.round(Math.sin(a)*r)
 }).join(" ")}/>
}
function Print({n}:{n:number}){
 return <svg viewBox="-300 -210 600 420" aria-hidden="true" className="hk-print">
 {n===3 ? Array.from({length:10},(_,i)=><rect key={i} x={-155+i*10} y={-155+i*10} width={310-i*20} height={310-i*20} rx="26" transform={`rotate(${i*5})`} fill="none" stroke="currentColor" strokeWidth="6"/>)
 :n===4 ? Array.from({length:5},(_,i)=><rect key={i} x={-165+i*40} y={-90-i*12} width="180" height="235" rx="26" transform="rotate(13)" fill="#ffffff30" stroke="white" strokeWidth="3"/>)
 :n===5 ? Array.from({length:7},(_,i)=><ellipse key={i} cy={i*37-111} rx="147" ry="62" stroke="currentColor" strokeWidth="7" fill="#c8eaff"/>)
 :n%3===0?Array.from({length:13},(_,i)=><ellipse key={i} rx="34" ry="108" cy="-74" transform={`rotate(${360*i/13})`}/>):n%3===1?<g><path d="M-174 -130h348v260h-348z" fill="none" stroke="currentColor" strokeWidth="7" rx="12"/>{[0,1,2,3].map(i=><g key={i}><rect x="-143" y={-96+i*55} width="26" height="26" rx="6"/><rect x="-94" y={-90+i*55} width={222-i*27} height="14" rx="7"/></g>)}</g>:Array.from({length:25},(_,i)=><ellipse key={i} rx="93" ry="164" strokeWidth="5" fill="none" stroke="currentColor" transform={`rotate(${i*7}) translate(79 0)`}/>)}
 </svg>
}
function Hero(){return <section className="hk-hero">
 <div><h1>Digital tools<br/>for builders.</h1>
 <p>Hands-on workbooks, guides and templates<br className="hidden sm:block"/> by Muhammad Hassaan Khan.</p>
 <a className="hk-dark" href="/agent-lab">Explore Agent Reliability Lab</a></div>
 <div className="hk-art" aria-hidden="true">
 <div className="hk-book"><b>Tools</b><Print n={0}/><span>Guide</span></div>
 <div className="hk-book"><b>Agents</b><Print n={2}/><span>Reliability Lab</span></div>
 <svg className="hk-stamp" viewBox="-100 -100 200 200"><g fill="#ff6a3f"><Burst n={18}/></g><path d="M-23 -35v24M23 -35v24M-45 9Q0 80 45 9" stroke="black" strokeWidth="7" strokeLinecap="round" fill="none"/></svg>
 </div>
 </section>}
function useList(key:string){
 const [list,setList]=useState<string[]>([])
 useEffect(()=>{function sync(){try{const a=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(a))setList(a)}catch{}}
 sync();window.addEventListener("hkchange",sync);window.addEventListener("storage",sync)
 return ()=>{window.removeEventListener("hkchange",sync);window.removeEventListener("storage",sync)}},[key])
 function change(url:string){const next=list.includes(url)?list.filter(x=>x!==url):[...list,url];setList(next);try{localStorage.setItem(key,JSON.stringify(next));window.dispatchEvent(new Event("hkchange"))}catch{}}
 return {list,change}
}
export function BagButton(){const bag=useList('hkCart');return <button className="hk-pill" onClick={()=>bag.change('/agent-lab')}>{bag.list.includes('/agent-lab')?'Remove from cart':'Add to cart'}</button>}
export function Header({items}:{items:Item[]}){
 const fav=useList('hkSaved'),bag=useList('hkCart'),[mode,setMode]=useState('Saved')
 const dialog=useRef<HTMLDialogElement>(null)
 const group=mode==='Saved'?fav:bag
 const selected=items.filter(i=>group.list.includes(i.href))
 function open(title:string){setMode(title);dialog.current?.showModal()}
 const links=<><a href="/catalog">Shop</a><a href="/partners">Partners</a><a href="/contact">Contact</a></>
 return <header className="hk-head hk-wrap">
 <a href="/" className="hk-logo"><svg width="34" height="34" viewBox="-100 -100 200 200"><Burst/></svg>Hassaan Supply</a>
 <nav>{links}</nav>
 <button aria-label="Saved products" onClick={()=>open('Saved')}><Heart size={21} fill={fav.list.length?'currentColor':'none'}/></button>
 <button className="hk-pill" onClick={()=>open('Cart')}><ShoppingBag size={17}/>Cart ({bag.list.length})</button>
 <button className="md:hidden" aria-label="Menu" onClick={()=>open('Menu')}><Menu size={21}/></button>
 <dialog className="hk-dialog" ref={dialog}>
 <div className="hk-row"><h2>{mode}</h2><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
 {mode==='Menu'?<div className="grid gap-5 py-6">{links}</div>:<>
 {!selected.length&&<p className="py-6">{mode==='Cart'?'Your cart is empty.':'Use the heart on a product to save it here.'}</p>}
 {selected.map(x=><div key={x.href} className="flex gap-3 items-center border-b border-zinc-200 py-5"><a href={x.href} download={x.href.includes('.')||undefined} className="underline mr-auto">{x.title}</a>{x.price?'$'+x.price:x.kind==='Resources'?'External':'Free'}<button aria-label={'Remove '+x.title} onClick={()=>group.change(x.href)}><X size={18}/></button></div>)}
 {mode==='Cart'&&selected.length?<><p className="py-4">Subtotal · ${selected.reduce((a,x)=>a+x.price,0)} USD</p><a href="/agent-lab#purchase" onClick={()=>dialog.current?.close()} className="hk-dark">Review availability</a></>:<a className="hk-dark mt-4" href="/catalog">Browse products</a>}
 </>}
 </dialog></header>
}
export function Shop({items,home=false}:{items:Item[],home?:boolean}){
 const [cat,setCat]=useState('All'),[q,setQ]=useState(''),[sort,setSort]=useState('Featured'),saved=useList('hkSaved')
 const shown=items.filter(x=>(cat==='All'||x.kind===cat||cat==='Free'&&!x.price&&x.kind!=='Resources')&&(x.title+' '+x.format+' '+x.kind).toLowerCase().includes(q.trim().toLowerCase()))
 if(sort!=='Featured')shown.sort((a,b)=>(sort==='Lowest price'?1:-1)*(a.price-b.price))
 return <main className="hk-wrap hk-shop">{home&&<Hero/>}
 <div className="hk-row"><h2>{cat==='All'?'All products':cat}</h2><label className="hk-pill"><Search size={17}/><input aria-label="Search products" placeholder="Search products" type="search" value={q} onChange={e=>setQ(e.target.value)}/></label></div>
 <div className="hk-filters">{['All',...new Set(items.map(x=>x.kind)),'Free'].map(c=><button key={c} aria-pressed={c===cat} className="hk-pill" onClick={()=>setCat(c)}>{c}</button>)}
 <select className="hk-pill" aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option>Featured</option><option>Lowest price</option><option>Highest price</option></select></div>
 <div className="hk-grid">{shown.map(x=>{
 const id=items.indexOf(x),active=saved.list.includes(x.href),file=x.href.includes('.')
 return <article key={x.href}><a href={x.href} download={file||undefined}>
 <div className={'hk-thumb hk-c'+id%6}><Print n={id}/></div>
 <div className="flex justify-between gap-3 font-semibold mt-4 text-lg tracking-tight"><span>{x.title}</span><span>{x.price?'$'+x.price:x.kind==='Resources'?'External':'Free'}</span></div>
 <span className="flex items-center gap-2 text-sm text-zinc-600 mt-1">{file&&<Download size={16}/>}{x.format}</span></a>
 <button aria-pressed={active} aria-label={'Save '+x.title} className="hk-save" onClick={()=>saved.change(x.href)}><Heart fill={active?'currentColor':'none'} size={19}/></button></article>
 })}</div>
 {!shown.length&&<p>No matching products. <button className="underline" onClick={()=>{setCat('All');setQ('')}}>Clear filters</button></p>}
 </main>
}
