const{test,expect} = require('@playwright/test') 

test('My First Test', async({page}) =>{

    await page.goto('https://community.vsured.com/signup')
    await page.click('text=United Kingdom (English)')
    await page.locator('[type=button]').click()
    await page.click('text=Others')
    await page.locator('[type=button]').click()
    await page.locator('[id=dateOfBirth]').fill('1990-05-05')
    await page.locator('//*[@id="root"]/section/div[2]/div[1]/form/div[2]/div[3]/div[4]/div/div').click()
    await page.locator('//*[@id="root"]/section/div[2]/div[1]/form/div[2]/div[3]/div[4]/div/ul/div/li[1]').click()
    await page.locator('id=address').fill('Soho London')
    await page.locator('[type=tel]').fill('2348153353133')
    await page.locator('[id=email]').fill('keyedab127@flektel.com')
    await page.getByPlaceholder('Enter your password').fill('A123456*')
    await page.getByPlaceholder('Confirm password').fill('A123456')
    await page.locator('//*[@id="root"]/section/div[2]/div[1]/form/div[2]/div[4]/div[1]/div').click()
    await page.locator('[id=firstName]').fill('Test')
    await page.locator('[id=lastName]').fill('Test')
    await page.locator('[type=submit]').click()
    
    await page.pause()

    await expect(page).toHaveTitle('Vsured')

})