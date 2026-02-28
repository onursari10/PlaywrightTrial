const{test,expect} = require('@playwright/test')

test('Login Test', async ({page}) => {

    await page.goto('https://community.vsured.com/signin')
    await page.locator('[type=tel]').fill('2348153353133')
    await page.getByPlaceholder('Enter your password').fill('A123456*')
    await page.locator('[type=submit]').click()


    await expect(page).toHaveTitle('Vsured')
    








})