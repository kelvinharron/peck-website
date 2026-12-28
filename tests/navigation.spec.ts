import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
	test(`mobile header taps reach each section with motion set to ${reducedMotion}`, async ({ page }) => {
		await page.emulateMedia({ reducedMotion });
		await page.goto('/');
		await expect(page.getByText('iPhone Duo supported')).toBeVisible();
		const nav = page.getByRole('navigation', { name: 'Main' });
		for (const id of ['day', 'features', 'plus', 'faq', 'top']) {
			await nav.locator(`a[href$="#${id}"]`).tap();
			await expect(page).toHaveURL(new RegExp(`#${id}$`));
			const target = page.locator(`#${id}`);
			await expect.poll(() => target.evaluate(el => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(3);
			if (id !== 'top') {
				const heading = target.getByRole('heading', { level: 2 });
				const headingTop = await heading.evaluate(el => el.getBoundingClientRect().top);
				const navBottom = await nav.evaluate(el => el.getBoundingClientRect().bottom);
				expect(headingTop).toBeGreaterThan(navBottom);
			}
		}
	});

	test(`read a guide and return to the homepage features with motion set to ${reducedMotion}`, async ({ page }) => {
		await page.emulateMedia({ reducedMotion });
		await page.goto('/');
		await page.locator('a[href="/log-meals-by-text/"]').click();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Log meals by typing/);
		await page.getByRole('link', { name: 'Free barcode scanner' }).click();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Scan food barcodes/);
		await page.getByRole('link', { name: 'Why Peck' }).tap();
		await expect(page).toHaveURL(/\/#features$/);
		await expect(page.locator('#features-title')).toBeInViewport();
	});
}
