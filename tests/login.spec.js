import { test, expect } from '@playwright/test';
import { loginPage } from '../Pages/Login'



test('test1', async ({ page }) => {

    const login = new loginPage (page)
    await login.gotoLoginPage()
    await login.login('tomsmith', 'SuperSecretPassword!')


//   await page.goto('https://the-internet.herokuapp.com/login');
//   await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
//   await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
//   await page.waitForTimeout(5000);
//   await page.getByRole('button', { name: ' Login' }).click();
});