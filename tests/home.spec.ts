// Home
// ------------
// NOTE • The two things the page exists to do: sell the idea, and get people
// to the App Store
import { expect, test } from '@playwright/test';

test('leads with the pitch and links to the App Store', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(/minus the counting/);
	await expect(page.getByRole('heading', { name: /one meal at a time/ })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Built with Tackl' })).toHaveAttribute(
		'href',
		'https://github.com/12-Studio/Tackl'
	);
	await expect(page.getByRole('link', { name: 'Download Peck on the App Store' }).first()).toHaveAttribute(
		'href',
		'https://apps.apple.com/app/id6760778069'
	);
});

for (const width of [375, 1440]) {
	test(`opens the illustrated day from the header at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 900 });
		await page.goto('/');
		await expect(page.locator('#pal, #how')).toHaveCount(0);
		await page.getByRole('link', { name: 'An illustrated day with Peck' }).click();
		await expect(page).toHaveURL(/#day$/);
		await expect(page.locator('#day-title')).toBeInViewport();
	});
}
