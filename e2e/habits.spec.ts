import { expect, test } from '@playwright/test';

test('habits survive a reload', async ({ page }) => {
	await page.goto('/');
	await page.getByLabel('New habit').fill('Read 10 pages');
	await page.getByRole('button', { name: 'Add habit' }).click();
	await page.getByRole('checkbox', { name: 'Read 10 pages' }).check();

	await page.reload();

	await expect(page.getByRole('checkbox', { name: 'Read 10 pages' })).toBeChecked();
});
