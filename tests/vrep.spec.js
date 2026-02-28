const {test, expect} = require('@playwright/test')
const { TIMEOUT } = require('dns')

test('Pupil Portal Functionalities', async({page})=> {

    await page.goto('https://vrep-el-pupils-six.vercel.app/')
    await page.locator('id=:r1:-form-item').fill('25318281')
        
    await page.locator('[type=submit]').click()
        
    
    await expect(page).toHaveTitle('Vrep Pupils')
    
    await page.pause()
    await expect(page.locator('//*[@id="root"]/div/div/main/div[2]/div/div/div[1]/div/div/div[1]/h2/text()[2]')).toBeVisible()
    

})
test.use({storageState:"./LoginAuth.json"});

/* test('Dashboard displays required details', async ({ page , context }) => {
    
    await page.goto('https://vrep-el-pupils-six.vercel.app/dashboard');
    await page.pause()
    await expect(page.locator('//*[@id="root"]/div/div/main/div[2]/div/div/div[1]/div/div/div[1]/h2/text()[2]')).toBeVisible()
   
    await expect(page.locator('#current-date')).toBeVisible();
    await expect(page.locator('#class-schedule')).toBeVisible();
    await expect(page.locator('#tuition-fee-payment')).toBeVisible();
    await expect(page.locator('#school-events')).toBeVisible();
}); */