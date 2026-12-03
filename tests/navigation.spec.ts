import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
	test(`mobile header taps reach each section with motion set to ${reducedMotion}`, async ({ page }) => {
		await page.emulateMedia({ reducedMotion });
		await page.goto('/');
		await expect(page.getByText('iPhone Duo supported')).toBeVisible();
		const nav = page.getByRole('navigation', { name: 'Main' });
		for (const id of ['how', 'features', 'plus', 'faq', 'top']) {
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
}
