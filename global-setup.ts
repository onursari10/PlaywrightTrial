import { Browser, chromium, Page,expect } from "@playwright/test";

async function globalSetup() {
    const browser: Browser = await chromium.launch({headless:false});
    const context= await browser.newContext();
    const page: Page = await context.newPage();
    await page.goto('https://vrep-el-pupils-six.vercel.app/')
        await page.locator('id=:r1:-form-item').fill('25318281')
        
        await page.locator('[type=submit]').click()
        
    
        await expect(page).toHaveTitle('Vrep Pupils')

        await page.context().storageState({path: './LoginAuth.json'});

        await browser.close();


}

export default globalSetup;