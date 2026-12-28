import { expect, test } from '@playwright/test';

const origin = 'https://peck.kelvinharron.com';

test('search and social metadata are present without JavaScript', async ({ browser }) => {
	const page = await browser.newPage({ javaScriptEnabled: false });
	await page.goto('/');
	await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `${origin}/`);
	await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${origin}/`);
	for (const tag of ['property="og:image"', 'name="twitter:image"']) {
		await expect(page.locator(`meta[${tag}]`)).toHaveAttribute('content', `${origin}/share.png`);
	}
	const image = await page.request.get('/share.png');
	expect(image.headers()['content-type']).toContain('image/png');
	expect((await image.body()).readUInt32BE(0)).toBe(0x89504e47);
	const data = await page.locator('script[type="application/ld+json"]').textContent();
	expect(JSON.parse(data ?? '')).toMatchObject({
		'@type': 'MobileApplication',
		name: 'Peck',
		url: `${origin}/`,
		downloadUrl: 'https://apps.apple.com/app/id6760778069',
	});
	await page.close();
});

test('robots and the sitemap identify all canonical privacy translations', async ({ request }) => {
	const robots = await (await request.get('/robots.txt')).text();
	expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
	const xml = await (await request.get('/sitemap.xml')).text();
	expect(xml).toContain(`<loc>${origin}/</loc>`);
	for (const lang of ['en', 'es', 'fr', 'pt', 'ca']) {
		const path = lang === 'en' ? '/privacy-policy.html' : `/privacy-policy-${lang}.html`;
		const html = await (await request.get(path)).text();
		expect(html).toContain(`rel="canonical" href="${origin}${path}"`);
		expect(xml).toContain(`<loc>${origin}${path}</loc>`);
		expect(xml.split(`hreflang="${lang}" href="${origin}${path}"`)).toHaveLength(6);
	}
});

test('the homepage and guides expose distinct search metadata and crawlable links', async ({ browser }) => {
	const page = await browser.newPage({ javaScriptEnabled: false });
	const paths = ['/log-meals-by-text/', '/food-diary-with-feedback/', '/free-barcode-scanner/'];
	const sitemap = await (await page.request.get('/sitemap.xml')).text();
	const titles = new Set<string>();
	const descriptions = new Set<string>();

	for (const path of ['/', ...paths]) {
		expect((await page.goto(path))?.status()).toBe(200);
		expect(sitemap).toContain(`<loc>${origin}${path}</loc>`);
		await expect(page.locator('h1')).toHaveCount(1);
		await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', origin + path);
		await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', origin + path);
		const title = await page.title();
		expect(title).toContain('Peck');
		titles.add(title);
		const description = await page.locator('meta[name=description]').getAttribute('content');
		expect(description).toBeTruthy();
		descriptions.add(description ?? '');
		for (const other of paths.filter(href => href !== path)) {
			await expect(page.locator(`a[href="${other}"]`)).toHaveCount(1);
		}
		if (path !== '/') {
			await expect(page.locator('article ol li')).toHaveCount(3);
			await expect(page.locator('article a[href="https://apps.apple.com/app/id6760778069"]')).toHaveCount(1);
		}
	}
	expect(titles.size).toBe(4);
	expect(descriptions.size).toBe(4);
	await page.close();
});
