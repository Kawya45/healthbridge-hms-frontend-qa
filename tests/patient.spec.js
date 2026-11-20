const { test, expect } = require('@playwright/test');
const { patient } = require('./env');

test.describe('Patient Module Tests', () => {

  async function loginAsPatient(page) {
    const { email, password } = patient();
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

    await page.click('button[type="submit"]');
    await page.waitForTimeout(12000);

    if (page.url().includes('/login')) {
      console.log('Backend slow - waiting and retrying login...');
      await page.waitForTimeout(20000);
      await page.click('button[type="submit"]');
      await page.waitForTimeout(15000);
    }
  }

  test('T001 - Patient Login should succeed', async ({ page }) => {
    await loginAsPatient(page);
    await expect(page).toHaveURL(/patient|dashboard/i, { timeout: 30000 });
  });

  test('T002 - Patient Dashboard should load', async ({ page }) => {
    await loginAsPatient(page);
    await expect(page.locator('text=Dashboard').first()).toBeVisible({ timeout: 20000 });
  });

  test('T003 - Health Metrics page should load', async ({ page }) => {
    await loginAsPatient(page);
    await page.click('text=Health Metrics');
    await page.waitForTimeout(6000);
    await expect(page.locator('text=This page couldn\'t load')).not.toBeVisible();
  });

  test('T004 - Appointments page should load', async ({ page }) => {
    await loginAsPatient(page);
    await page.click('text=Appointments');
    await page.waitForTimeout(6000);
    await expect(page.locator('text=This page couldn\'t load')).not.toBeVisible();
  });

  test('T005 - Emergency SOS page should load', async ({ page }) => {
    await loginAsPatient(page);
    await page.click('text=Emergency');
    await page.waitForTimeout(6000);
    await expect(page.locator('text=Emergency SOS').first()).toBeVisible({ timeout: 15000 });
  });

});