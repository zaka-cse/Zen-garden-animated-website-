const puppeteer = require('puppeteer-core');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
async function autoScroll(page){
  await page.evaluate(async () => {
    await new Promise(res => {
      let y = 0; const step = 400;
      const t = setInterval(() => {
        window.scrollBy(0, step); y += step;
        if (y >= document.body.scrollHeight) { clearInterval(t); res(); }
      }, 60);
    });
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 900));
}
(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox','--hide-scrollbars'] });
  const shots = [
    { url:'http://localhost:4173/index.html', vp:{width:1440,height:900}, file:'.shots/home-full.png' },
    { url:'http://localhost:4173/index.html', vp:{width:390,height:844,isMobile:true,deviceScaleFactor:2}, file:'.shots/home-mobile.png' },
    { url:'http://localhost:4173/menu.html',  vp:{width:1440,height:900}, file:'.shots/menu-full.png' },
  ];
  for (const s of shots) {
    const page = await browser.newPage();
    await page.setViewport(s.vp);
    await page.goto(s.url, { waitUntil:'networkidle0', timeout:30000 });
    await autoScroll(page);
    await page.screenshot({ path:s.file, fullPage:true });
    console.log('shot:', s.file);
    await page.close();
  }
  await browser.close();
})();
