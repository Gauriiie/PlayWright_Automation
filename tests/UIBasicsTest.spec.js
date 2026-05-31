const{test, expect}=require('@playwright/test');

test('Browser Context Playwright Test',async function({browser})
{
    //playwright code

    //step1-open browser
   const context= await browser.newContext();
   const page=await context.newPage();
   await page.goto("https://github.com/Gauriiie/PlayWright_Automation");

    //step2-enter u/p
    //step3-click
});

test.only('Page Playwright Test', async function ({ page }) {
    //playwright code

    //step1-open browser
   
    await page.goto("https://github.com/Gauriiie/PlayWright_Automation");
    console.log(await  page.title());
    await expect(page).toHaveTitle("GitHub - Gauriiie/PlayWright_Automation · GitHub");

    //step2-enter u/p
    //step3-click
});