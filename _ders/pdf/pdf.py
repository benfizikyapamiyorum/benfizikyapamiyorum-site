import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--font-render-hinting=none']); pg=await b.new_page()
    for s in (9,10,11):
      await pg.goto(f'file:///home/claude/soru-pdf/s{s}.html'); await pg.emulate_media(media='print'); await pg.set_viewport_size(dict(width=680,height=1000)); await pg.evaluate('document.fonts.ready')
      print(s, await pg.evaluate('''()=>[...document.querySelectorAll('.sayfa')].map(e=>{const M=264*96/25.4;let b=10;while(b<30){e.style.setProperty('--b',(b+.5)+'mm');if(e.getBoundingClientRect().height>M)break;b+=.5}e.style.setProperty('--b',b+'mm');return b+'/'+Math.round(e.getBoundingClientRect().height*25.4/96)})'''))
      await pg.pdf(path=f'{s}-sinif-fizik-2-yazili-calisma-sorulari.pdf',format='A4',print_background=True,display_header_footer=True,header_template='<span></span>',
       footer_template=f'<div style="width:100%;font-size:7.5pt;font-family:sans-serif;color:#596a62;padding:0 15mm;display:flex;justify-content:space-between"><span>Ben Fizik Yapamıyorum, {s}. sınıf fizik</span><span>benfizikyapamiyorum.com</span><span class="pageNumber"></span></div>',
       margin=dict(top='13mm',bottom='15mm',left='15mm',right='15mm'))
    await b.close()
asyncio.run(main())
