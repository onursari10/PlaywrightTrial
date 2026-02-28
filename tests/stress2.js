const {expect} = require('@playwright/test');

async function stresst(page) {
    await page.goto("https://vsured.com");
    await expect(page).toHaveTitle('Vsured');
}

module.exports = {
    stresst,
};
