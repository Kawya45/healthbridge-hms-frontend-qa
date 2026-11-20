const { test, expect } = require('@playwright/test');
const { doctor } = require('./env');

test.describe('Doctor Module Tests', () => {

  async function loginAsDoctor(page) {
    const { email, password } = doctor();
    await page.goto('http://localhost:3000', { timeout: 180000 });
    await page.waitForSelector('text=Login', { timeout: 180000 });
    await page.click('text=Login');
    await page.waitForTimeout(8000);

    const emailInput = page.locator('input[type="email"]').first();
    await emailInput.waitFor({ state: 'visible', timeout: 60000 });
    await emailInput.click();
    await emailInput.fill('');
    await emailInput.type(email, { delay: 50 });

    const passwordInput = page.locator('input[type="password"]').first();
    await passwordInput.click();
    await passwordInput.fill('');
    await passwordInput.type(password, { delay: 50 });

    // First login attempt
    await page.click('button[type="submit"]');
    
    // Wait 25–30 seconds (for "backend slow" message)
    console.log('Waiting 28 seconds for backend...');
    await page.waitForTimeout(28000);

    // Click Login again (same as you do manually)
    if (page.url().includes('/login')) {
      console.log('Clicking Login again...');
      await page.click('button[type="submit"]');
      await page.waitForTimeout(15000);
    }
  }

  test('T001 - Doctor Login should succeed', async ({ page }) => {
    await loginAsDoctor(page);
    await expect(page).toHaveURL(/doctor|dashboard/i, { timeout: 30000 });
  });

  test('T002 - Doctor Dashboard should load', async ({ page }) => {
    await loginAsDoctor(page);
    await expect(page.locator('text=Dashboard').first()).toBeVisible({ timeout: 20000 });
  });

  test('T003 - Medical Records page should load', async ({ page }) => {
    await loginAsDoctor(page);
    await page.click('text=Medical Records');
    await page.waitForTimeout(6000);
    await expect(page.locator('text=This page couldn\'t load')).not.toBeVisible();
  });

  test('T004 - Appointments page should load', async ({ page }) => {
    await loginAsDoctor(page);
    await page.click('text=Appointments');
    await page.waitForTimeout(6000);
    await expect(page.locator('text=This page couldn\'t load')).not.toBeVisible();
  });

});