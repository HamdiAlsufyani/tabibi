import { expect, test } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const browserTestDirectory = path.dirname(fileURLToPath(import.meta.url));
const screenshotDirectory = path.join(browserTestDirectory, 'screenshots');

const viewportCases = [
    { name: 'desktop-1920', width: 1920, height: 1080 },
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'desktop-1280', width: 1280, height: 800 },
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

test('renders the hero as the only level-one heading with its approved content', async ({ page }) => {
    await page.goto('/');

    const hero = page.getByRole('region', { name: 'رعايتك الصحية، على بُعد موعد.' });

    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(hero.getByRole('heading', { level: 1, name: 'رعايتك الصحية، على بُعد موعد.' })).toBeVisible();
    await expect(hero.getByText('طبيبي يجمع المرضى والأطباء والمنشآت الطبية في مكان واحد')).toBeVisible();
    await expect(hero.getByRole('link', { name: 'اكتشف طبيبي' })).toHaveAttribute('href', '#about');
    await expect(hero.getByRole('link', { name: 'انضم كمنشأة طبية' })).toHaveAttribute('href', '#facilities');
});

test('reaches the hero actions by keyboard after the navigation', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const expectedOrder = ['انتقل إلى المحتوى الرئيسي', 'طبيبي، الصفحة الرئيسية', 'عن المنصة', 'كيف تعمل؟', 'التخصصات', 'الأسئلة الشائعة', 'انضم كمنشأة طبية', 'اكتشف طبيبي', 'انضم كمنشأة طبية'];
    const focusedNames = [];

    for (let index = 0; index < expectedOrder.length; index++) {
        await page.keyboard.press('Tab');
        focusedNames.push(await page.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent.trim()));
    }

    expect(focusedNames).toEqual(expectedOrder);
});

test('meets WCAG AA contrast for hero text and actions', async ({ page }) => {
    await page.goto('/');

    const contrastRatios = await page.evaluate(() => {
        const toLuminance = (color) => {
            const [red, green, blue] = color.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((channel) => {
                const value = channel / 255;

                return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
            });

            return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
        };
        const ratio = (foreground, background) => {
            const [lighter, darker] = [toLuminance(foreground), toLuminance(background)].sort((first, second) => second - first);

            return (lighter + 0.05) / (darker + 0.05);
        };
        const pageBackground = getComputedStyle(document.body).backgroundColor;
        const hero = document.querySelector('[aria-labelledby="hero-heading"]');
        const [primaryAction, secondaryAction] = hero.querySelectorAll('a');

        return {
            heading: ratio(getComputedStyle(hero.querySelector('h1')).color, pageBackground),
            description: ratio(getComputedStyle(hero.querySelector('p')).color, pageBackground),
            primaryAction: ratio(getComputedStyle(primaryAction).color, getComputedStyle(primaryAction).backgroundColor),
            secondaryAction: ratio(getComputedStyle(secondaryAction).color, pageBackground),
        };
    });

    for (const contrastRatio of Object.values(contrastRatios)) {
        expect(contrastRatio).toBeGreaterThanOrEqual(4.5);
    }
});

for (const viewport of [{ width: 1440, height: 900 }, { width: 1024, height: 768 }, { width: 390, height: 844 }, { width: 320, height: 640 }]) {
    test(`aligns the hero with the navigation and keeps actions touch-sized at ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/');

        const logoBox = await page.getByRole('link', { name: 'طبيبي، الصفحة الرئيسية' }).boundingBox();
        const headingBox = await page.getByRole('heading', { level: 1 }).boundingBox();

        expect(Math.abs(logoBox.x + logoBox.width - (headingBox.x + headingBox.width))).toBeLessThanOrEqual(1);

        for (const name of ['اكتشف طبيبي', 'انضم كمنشأة طبية']) {
            const actionBox = await page.locator('[aria-labelledby="hero-heading"]').getByRole('link', { name }).boundingBox();

            expect(actionBox.height).toBeGreaterThanOrEqual(44);
            expect(actionBox.x).toBeGreaterThanOrEqual(0);
            expect(actionBox.x + actionBox.width).toBeLessThanOrEqual(viewport.width);
        }
    });
}

const heroImageSelector = '[aria-labelledby="hero-heading"] img';
const heroImageWidths = [480, 768, 1024, 1536];

test('loads the hero photograph eagerly with high priority and Arabic alternative text', async ({ page }) => {
    await page.goto('/');

    const heroImage = page.locator(heroImageSelector);

    await expect(heroImage).toBeVisible();
    await expect(heroImage).toHaveAttribute('fetchpriority', 'high');
    await expect(heroImage).not.toHaveAttribute('loading', 'lazy');
    await expect(heroImage).toHaveAttribute('width', '1536');
    await expect(heroImage).toHaveAttribute('height', '1024');
    await expect(heroImage).toHaveAttribute('alt', /طبيبة/);
    await expect.poll(() => heroImage.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);

    const srcset = await heroImage.getAttribute('srcset');

    for (const width of heroImageWidths) {
        expect(srcset).toContain(`/assets/images/optimized/hero-doctor-${width}w.webp ${width}w`);
    }
});

for (const viewport of [
    { width: 1920, height: 1080, layout: 'desktop' },
    { width: 1440, height: 900, layout: 'desktop' },
    { width: 1024, height: 768, layout: 'desktop' },
    { width: 768, height: 1024, layout: 'stacked' },
    { width: 390, height: 844, layout: 'stacked' },
    { width: 320, height: 640, layout: 'stacked' },
]) {
    test(`places the hero photograph responsively with the face visible at ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto('/');

        const heroImage = page.locator(heroImageSelector);

        await expect.poll(() => heroImage.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);

        const imageBox = await heroImage.boundingBox();
        const headingBox = await page.getByRole('heading', { level: 1 }).boundingBox();
        const actionBox = await page.locator('[aria-labelledby="hero-heading"]').getByRole('link', { name: 'انضم كمنشأة طبية' }).boundingBox();
        const heroBox = await page.locator('[aria-labelledby="hero-heading"]').boundingBox();

        if (viewport.layout === 'desktop') {
            expect(imageBox.x).toBe(0);
            expect(imageBox.x + imageBox.width).toBeLessThan(headingBox.x);
            expect(imageBox.x + imageBox.width).toBeLessThan(actionBox.x);
            expect(Math.abs(imageBox.y - heroBox.y)).toBeLessThanOrEqual(1);
            expect(Math.abs(imageBox.height - heroBox.height)).toBeLessThanOrEqual(1);
        } else {
            expect(imageBox.y).toBeGreaterThan(actionBox.y + actionBox.height);
            expect(imageBox.width).toBe(viewport.width);
        }

        const facePosition = await heroImage.evaluate((image) => {
            const box = image.getBoundingClientRect();
            const scale = Math.max(box.width / image.naturalWidth, box.height / image.naturalHeight);
            const renderedWidth = image.naturalWidth * scale;
            const renderedHeight = image.naturalHeight * scale;
            const [positionX, positionY] = getComputedStyle(image).objectPosition.split(' ').map((value) => parseFloat(value) / 100);

            return {
                x: ((box.width - renderedWidth) * positionX + 0.43 * renderedWidth) / box.width,
                y: ((box.height - renderedHeight) * positionY + 0.23 * renderedHeight) / box.height,
            };
        });

        expect(facePosition.x).toBeGreaterThan(0.1);
        expect(facePosition.x).toBeLessThan(0.75);
        expect(facePosition.y).toBeGreaterThan(0.1);
        expect(facePosition.y).toBeLessThan(0.6);

        const currentSource = await heroImage.evaluate((image) => image.currentSrc);
        const selectedWidth = Number(currentSource.match(/hero-doctor-(\d+)w\.webp$/)?.[1]);
        const renderedWidth = await heroImage.evaluate((image) => {
            const box = image.getBoundingClientRect();

            return image.naturalWidth * Math.max(box.width / image.naturalWidth, box.height / image.naturalHeight);
        });

        expect(heroImageWidths).toContain(selectedWidth);
        expect(selectedWidth).toBeGreaterThanOrEqual(Math.min(renderedWidth * 0.9, 1536));
    });
}

test('keeps the hero layout stable while the photograph and fonts load', async ({ page }) => {
    await page.addInitScript(() => {
        window.cumulativeLayoutShift = 0;
        new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                if (!entry.hadRecentInput) {
                    window.cumulativeLayoutShift += entry.value;
                }
            }
        }).observe({ type: 'layout-shift', buffered: true });
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);

    expect(await page.evaluate(() => window.cumulativeLayoutShift)).toBeLessThan(0.02);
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
