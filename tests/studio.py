import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
 p=b.new_page(viewport={'width':1400,'height':1100})
 p.set_default_timeout(5000)
 p.on('pageerror',lambda e:print('ERROR',e))
 root='http://127.0.0.1:3000'
 def go(path):
  r=p.goto(root+path,wait_until='domcontentloaded',timeout=25000)
  assert r.status==200,(path,r.status)
  p.wait_for_function('document.fonts.status==="loaded"')
  p.wait_for_timeout(150)
  assert p.evaluate("document.documentElement.scrollWidth<=window.innerWidth"),(path,p.viewport_size)
 def snap(name):p.screenshot(path=''+name+'.png',full_page=True)
 def click(s):p.get_by_text(s,exact=True).first.click()
 go('/');snap('Studio-Store')
 assert p.locator('.hk-grid article').count()==4
 p.locator('.hk-filters button').last.click();assert p.locator('.hk-grid article').count()==3
 p.locator('.hk-save').first.click();p.get_by_label('Search products').click();p.get_by_label('Find products').fill('CSV');assert p.locator('.result').count()==2
 go('/favorites');assert p.locator('.shelf').count()==1
 go('/read');click('Next lesson');go('/read');assert p.locator('select').input_value()=='1'
 go('/checklist');p.locator('input').first.check();go('/checklist');assert p.locator('input').first.is_checked()
 print('catalog, search, favorites, reader and checklist passed')
 go('/agent-lab');click('Add to cart');click('View cart');click('Review order →')
 p.locator(".orderState").get_by_text("Checking availability…").wait_for(state="hidden",timeout=16000);print(p.locator('.orderState').inner_text(timeout=15000));snap('Studio-Checkout')
 for width in [390,320,768]:
  p.set_viewport_size(dict(width=width,height=840))
  for path in ['/','/agent-lab','/favorites','/library','/account','/cart','/review','/orders','/planner','/read','/checklist','/contact','/help','/about','/license','/terms','/privacy','/refunds','/catalog']:
   go(path)
   if width==390 and path=='/':snap('Studio-Phone')
  print('checked',width)
 go('/cart');click('Remove');go('/review');assert 'empty' in p.locator('main').inner_text()
 for x in ['Seven-Cups.pdf','agent-lab-sample.html','tool-permissions.md','agent-test-planner.csv','studio.webp']:
  assert p.request.get(root+'/'+x).status==200
 assert p.request.get(root+'/Agent-Reliability-Lab.zip').status==404
 print('cart removal, public downloads and paid file exclusion passed')
