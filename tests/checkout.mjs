import {readFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
import assert from 'node:assert/strict'
const code=readFileSync('src/app/api/checkout/route.ts','utf8').replace(/^import .*supabase.*$/m,'')
const {GET}=await import('data:text/javascript;base64,'+Buffer.from(stripTypeScriptTypes(code)).toString('base64'))
const product={id:'1',attributes:{name:'Agent Reliability Lab',store_id:2,price:900,status:'published',test_mode:true,buy_now_url:'https://demo.lemonsqueezy.com/checkout/buy/aba-cde'}}
const variant={id:'3',attributes:{product_id:1,test_mode:true,status:'published',price:900,is_subscription:false}}
const files=[{attributes:{variant_id:3,name:'Agent-Reliability-Lab.zip',test_mode:true,status:'published'}}]
global.fetch=async url=>Response.json({data:url.includes('/products')?[product]:url.includes('/stores')?{attributes:{slug:'demo',currency:'USD'}}:url.includes('/variants')?[variant]:files})
const request=()=>GET(new Request('https://example.com/api/checkout?slug=agent-reliability-lab'))
delete process.env.LEMONSQUEEZY_API_KEY
delete process.env.LEMONSQUEEZY_STORE_ID
delete process.env.LEMONSQUEEZY_LAB_PRODUCT_ID
process.env.LEMONSQUEEZY_MODE='test'
assert.equal((await request()).status,404)
process.env.LEMONSQUEEZY_API_KEY='mock'
assert.equal((await (await request()).json()).test,true)
for(const [k,v] of Object.entries({price:100,test_mode:false,status:'draft',buy_now_url:'https://example.com/buy/abc'})){
 const old=product.attributes[k];product.attributes[k]=v
 assert.equal((await request()).status,404);product.attributes[k]=old
}
files.pop()
assert.equal((await request()).status,404)
process.env.LEMONSQUEEZY_MODE='live'
assert.equal((await request()).status,404)
console.log('Checkout checks passed')
