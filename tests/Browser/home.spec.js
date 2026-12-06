import { expect, test } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const browserTestDirectory = path.dirname(fileURLToPath(import.meta.url));
const screenshotDirectory = path.join(browserTestDirectory, 'screenshots');

const viewportCases = [
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'laptop-1024', width: 1024, height: 768 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'mobile-360', width: 360, height: 800 },
    { name: 'mobile-320', width: 320, height: 640 },
];

test('renders the Arabic RTL shell and navigation', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('navigation', { name: 'التنقل الرئيسي' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'عن المنصة' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'انضم كمنشأة طبية' }).first()).toBeVisible();
});

test('opens and closes the mobile menu with predictable keyboard focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const menuToggle = page.getByRole('button', { name: 'قائمة التنقل' });
    const mobileMenu = page.locator('#mobile-menu');

    await expect(menuToggle).toBeVisible();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(mobileMenu).toBeHidden();

    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(mobileMenu).toBeVisible();
    await expect(mobileMenu.getByRole('link', { name: 'عن المنصة' })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(mobileMenu).toBeHidden();
    await expect(menuToggle).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(mobileMenu).toBeVisible();
    await mobileMenu.getByRole('link', { name: 'التخصصات' }).click();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(mobileMenu).toBeHidden();
});

test('shows the desktop navigation and hides the menu toggle at 1024px and wider', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/');

    const navigation = page.getByRole('navigation', { name: 'التنقل الرئيسي' });

    await expect(page.getByRole('button', { name: 'قائمة التنقل' })).toBeHidden();
    await expect(page.locator('#mobile-menu')).toBeHidden();

    for (const label of ['عن المنصة', 'كيف تعمل؟', 'التخصصات', 'الأسئلة الشائعة', 'انضم كمنشأة طبية']) {
        const link = navigation.getByRole('link', { name: label });

        await expect(link).toBeVisible();
        await expect.poll(() => link.evaluate((element) => element.getBoundingClientRect().height)).toBeLessThan(56);
    }
});

test('keeps navigation usable when JavaScript is unavailable', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const page = await context.newPage();

    await page.goto('/');

    await expect(page.getByRole('button', { name: 'قائمة التنقل' })).toBeHidden();
    await expect(page.locator('#mobile-menu').getByRole('link', { name: 'عن المنصة' })).toBeVisible();
    await expect(page.locator('#mobile-menu').getByRole('link', { name: 'انضم كمنشأة طبية' })).toBeVisible();

    await context.close();
});

test('moves focus to the main content through the skip link', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');

    const skipLink = page.getByRole('link', { name: 'انتقل إلى المحتوى الرئيسي' });

    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
});

test('produces no console errors or page errors', async ({ page }) => {
    const errors = [];

    page.on('console', (message) => {
        if (message.type() === 'error') {
            errors.push(message.text());
        }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    expect(errors).toEqual([]);
});

test('loads the local logo and IBM Plex Sans Arabic font without external requests', async ({ page }) => {
    const externalRequests = [];
    const localFontRequests = [];
    const logoRequests = [];

    page.on('request', (request) => {
        const requestUrl = new URL(request.url());

        if (requestUrl.hostname !== '127.0.0.1') {
            externalRequests.push(request.url());
        }

        if (requestUrl.pathname.includes('/assets/fonts/ibm-plex-sans-arabic/')) {
            localFontRequests.push(requestUrl.pathname);
        }

        if (requestUrl.pathname.startsWith('/assets/logos/')) {
            logoRequests.push(requestUrl.pathname);
        }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const visibleLogo = page.locator('img[alt="طبيبي"]:visible');
    await expect(visibleLogo).toBeVisible();
    await expect.poll(() => visibleLogo.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);
    await expect.poll(() => page.evaluate(() => document.fonts.check('16px "IBM Plex Sans Arabic"'))).toBe(true);
    expect(localFontRequests).toContain('/assets/fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-Regular.woff2');
    expect(externalRequests).toEqual([]);
    expect(logoRequests).toHaveLength(1);
});

for (const viewport of viewportCases) {
    test(`has no horizontal overflow at ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto('/');

        const hasHorizontalOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );

        expect(hasHorizontalOverflow).toBe(false);
        await page.screenshot({
            path: path.join(screenshotDirectory, `${viewport.name}.png`),
            fullPage: true,
        });
    });
}
