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

const scrollThroughPage = async (page) => {
    await page.evaluate(async () => {
        for (let position = 0; position < document.documentElement.scrollHeight; position += window.innerHeight / 2) {
            window.scrollTo({ top: position, behavior: 'instant' });
            await new Promise((resolve) => setTimeout(resolve, 50));
        }

        window.scrollTo({ top: 0, behavior: 'instant' });
    });
};

const loadAllImages = async (page) => {
    await page.evaluate(async () => {
        const images = [...document.querySelectorAll('img')];

        images.forEach((image) => {
            image.loading = 'eager';
        });
        await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
    });
};

const sectionImages = [
    { section: '#how-it-works', name: 'patient-consultation', widths: [480, 768, 1024, 1448] },
    { section: '#facilities', name: 'clinic-reception', widths: [480, 768, 1024, 1536] },
    { section: '#doctors', name: 'medical-team', widths: [480, 768, 1024, 1536] },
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

test('keeps the skip link visually hidden until focused, even when the page is scrolled', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.getElementById('faq').scrollIntoView({ behavior: 'instant' }));

    const skipLink = page.getByRole('link', { name: 'انتقل إلى المحتوى الرئيسي' });
    const hiddenState = await skipLink.evaluate((element) => {
        const box = element.getBoundingClientRect();

        return { width: box.width, height: box.height, clipPath: getComputedStyle(element).clipPath };
    });

    expect(hiddenState.width).toBeLessThanOrEqual(1);
    expect(hiddenState.height).toBeLessThanOrEqual(1);
    expect(hiddenState.clipPath).not.toBe('none');

    await skipLink.focus();

    const focusedBox = await skipLink.boundingBox();

    expect(focusedBox.width).toBeGreaterThan(100);
    expect(focusedBox.height).toBeGreaterThan(30);
    await expect(skipLink).toBeInViewport();
});

test('stays usable at 200% browser zoom', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 });
    const page = await context.newPage();

    await page.goto('/');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

    expect(overflow).toBeLessThanOrEqual(0);

    const toggle = page.getByRole('button', { name: 'قائمة التنقل' });

    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.locator('#mobile-menu').getByRole('link', { name: 'الأسئلة الشائعة' })).toBeVisible();
    await expect(page.locator('#mobile-menu').getByRole('link', { name: 'انضم كمنشأة طبية' })).toBeInViewport();

    await context.close();
});

test('marks every specialty with a decorative line icon and no booking controls', async ({ page }) => {
    await page.goto('/');

    const items = page.locator('#specialties li');

    await expect(items).toHaveCount(8);

    for (const item of await items.all()) {
        await expect(item.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    }

    await expect(page.locator('#specialties a, #specialties button')).toHaveCount(0);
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
    await scrollThroughPage(page);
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

    const expectedOrder = ['انتقل إلى المحتوى الرئيسي', 'طبيبي، الصفحة الرئيسية', 'عن المنصة', 'التخصصات', 'كيف تعمل؟', 'الأسئلة الشائعة', 'انضم كمنشأة طبية', 'اكتشف طبيبي', 'انضم كمنشأة طبية'];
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

        const logoBox = await page.getByRole('banner').getByRole('link', { name: 'طبيبي، الصفحة الرئيسية' }).boundingBox();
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
    await scrollThroughPage(page);
    await page.waitForLoadState('networkidle');

    expect(await page.evaluate(() => window.cumulativeLayoutShift)).toBeLessThan(0.02);
});

test('keeps a logical heading hierarchy across the page', async ({ page }) => {
    await page.goto('/');

    const headings = await page.locator('h1, h2, h3').evaluateAll((elements) => elements.map((element) => ({ level: Number(element.tagName[1]), text: element.textContent.trim() })));

    expect(headings.filter((heading) => heading.level === 1)).toHaveLength(1);
    expect(headings[0].level).toBe(1);

    for (let index = 1; index < headings.length; index++) {
        expect(headings[index].level, `"${headings[index].text}" skips a level`).toBeLessThanOrEqual(headings[index - 1].level + 1);
    }

    expect(headings.filter((heading) => heading.level === 2).map((heading) => heading.text)).toEqual([
        'لمن صُممت منصة طبيبي؟',
        'رعاية تناسب احتياجاتك.',
        'من البحث إلى الموعد، بخطوات بسيطة.',
        'ركّز على رعاية مرضاك، واترك تنظيم المواعيد لنا.',
        'وقت أكثر لمرضاك.',
        'الأسئلة الشائعة',
        'خطوة نحو تجربة صحية أسهل.',
    ]);
});

test('resolves every internal anchor to a section on the page', async ({ page }) => {
    await page.goto('/');

    const anchorTargets = await page.locator('a[href^="#"]').evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')))]);

    expect(anchorTargets).toEqual(expect.arrayContaining(['#main-content', '#about', '#how-it-works', '#specialties', '#faq', '#facilities', '#doctors']));

    for (const target of anchorTargets) {
        await expect(page.locator(target), `${target} has no matching element`).toHaveCount(1);
    }

    await expect(page.locator('form')).toHaveCount(0);
});

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test(`navigates to sections from the header at ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/');

        if (viewport.width < 1024) {
            await page.getByRole('button', { name: 'قائمة التنقل' }).click();
        }

        const navigation = page.getByRole('navigation', { name: 'التنقل الرئيسي' });

        for (const [label, target] of [['التخصصات', '#specialties'], ['الأسئلة الشائعة', '#faq'], ['انضم كمنشأة طبية', '#facilities']]) {
            if (viewport.width < 1024 && (await page.getByRole('button', { name: 'قائمة التنقل' }).getAttribute('aria-expanded')) === 'false') {
                await page.getByRole('button', { name: 'قائمة التنقل' }).click();
            }

            await navigation.getByRole('link', { name: label }).click();
            await expect(page).toHaveURL(new RegExp(`${target}$`));
            await expect(page.locator(target)).toBeInViewport();
        }
    });
}

test('opens and closes FAQ answers with pointer and keyboard', async ({ page }) => {
    await page.goto('/');

    const faq = page.locator('#faq');
    const items = faq.locator('details');

    await expect(items).toHaveCount(5);

    for (const item of await items.all()) {
        await expect(item).not.toHaveAttribute('open', '');
    }

    const bookingQuestion = faq.locator('summary', { hasText: 'هل الحجز متاح حاليًا؟' });
    const bookingAnswer = faq.getByText('الحجز الإلكتروني عبر طبيبي غير متاح حاليًا');

    await expect(bookingAnswer).toBeHidden();
    await bookingQuestion.click();
    await expect(bookingAnswer).toBeVisible();
    await bookingQuestion.click();
    await expect(bookingAnswer).toBeHidden();

    const firstQuestion = faq.locator('summary').first();

    await firstQuestion.focus();
    await expect(firstQuestion).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(items.first()).toHaveAttribute('open', '');
    await page.keyboard.press('Space');
    await expect(items.first()).not.toHaveAttribute('open', '');

    const summaryHeight = await firstQuestion.evaluate((summary) => summary.getBoundingClientRect().height);

    expect(summaryHeight).toBeGreaterThanOrEqual(44);
});

test('keeps the footer to the logo, tagline, description, navigation, and copyright', async ({ page }) => {
    await page.goto('/');

    const footer = page.getByRole('contentinfo');

    await expect(footer.getByRole('img', { name: 'طبيبي' })).toBeVisible();
    await expect(footer.getByText('رعايتك الصحية، على بُعد موعد.')).toBeVisible();
    await expect(footer.getByText('منصة عربية تربط المرضى بالمنشآت الطبية وأطبائها.')).toBeVisible();
    await expect(footer.getByRole('navigation', { name: 'روابط التذييل' }).getByRole('link')).toHaveCount(6);
    await expect(footer.getByText(/© \d{4} طبيبي\. جميع الحقوق محفوظة\./)).toBeVisible();
    await expect(footer.locator('p')).toHaveCount(3);
});

test('keeps prototype and development language out of the public copy', async ({ page }) => {
    await page.goto('/');

    const bodyText = await page.locator('body').innerText();

    for (const phrase of ['نسخة تعريفية', 'لأغراض العرض', 'التجربة المخطط لها', 'تصور طبيبي', 'الذكاء الاصطناعي', 'التخصصات المتوقعة']) {
        expect(bodyText, `public copy still contains «${phrase}»`).not.toContain(phrase);
    }

    await page.locator('#faq summary', { hasText: 'هل الحجز متاح حاليًا؟' }).click();
    await expect(page.getByText('الحجز الإلكتروني عبر طبيبي غير متاح حاليًا')).toBeVisible();
});

test('lazy-loads section photographs with dimensions, srcset, and Arabic alternative text', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    for (const sectionImage of sectionImages) {
        const image = page.locator(`${sectionImage.section} img`);

        await expect(image).toHaveAttribute('loading', 'lazy');
        await expect(image).toHaveAttribute('alt', /^صورة توضيحية/);
        await expect(image).toHaveAttribute('width', /^\d+$/);
        await expect(image).toHaveAttribute('height', /^\d+$/);

        const srcset = await image.getAttribute('srcset');

        for (const width of sectionImage.widths) {
            expect(srcset).toContain(`/assets/images/optimized/${sectionImage.name}-${width}w.webp ${width}w`);
        }
    }

});

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test(`loads adequately sized section photographs when scrolled into view at ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/');

        for (const sectionImage of sectionImages) {
            const image = page.locator(`${sectionImage.section} img`);

            await image.scrollIntoViewIfNeeded();
            await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0), { timeout: 10_000 }).toBe(true);

            const { selectedWidth, renderedWidth } = await image.evaluate((element) => {
                const box = element.getBoundingClientRect();
                const aspectRatio = Number(element.getAttribute('width')) / Number(element.getAttribute('height'));

                return {
                    selectedWidth: Number(element.currentSrc.match(/-(\d+)w\.webp$/)?.[1]),
                    renderedWidth: Math.max(box.width, box.height * aspectRatio),
                };
            });

            expect(sectionImage.widths).toContain(selectedWidth);
            expect(selectedWidth).toBeGreaterThanOrEqual(Math.min(renderedWidth * 0.9, Math.max(...sectionImage.widths)));
        }
    });
}

for (const viewport of [{ width: 1440, height: 900, layout: 'desktop' }, { width: 1024, height: 768, layout: 'desktop' }, { width: 390, height: 844, layout: 'stacked' }]) {
    test(`arranges section compositions responsively at ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto('/');

        const boxOf = (selector) => page.locator(selector).boundingBox();
        const howFigure = await boxOf('#how-it-works figure');
        const howSteps = await boxOf('#how-it-works ol');
        const facilitiesFigure = await boxOf('#facilities figure');
        const facilitiesHeading = await boxOf('#facilities h2');
        const doctorsFigure = await boxOf('#doctors figure');
        const doctorsBenefits = await boxOf('#doctors dl');
        const headerLogo = await boxOf('header a[aria-label="طبيبي، الصفحة الرئيسية"]');

        const startAlignedHeadings = viewport.layout === 'desktop' ? 'main section:not(#how-it-works) h2' : 'main section h2';

        for (const heading of await page.locator(startAlignedHeadings).all()) {
            const headingBox = await heading.boundingBox();

            expect(Math.abs(headingBox.x + headingBox.width - (headerLogo.x + headerLogo.width)), 'section headings align with the logo edge').toBeLessThanOrEqual(1);
        }

        if (viewport.layout === 'desktop') {
            expect(howFigure.x).toBeGreaterThan(howSteps.x + howSteps.width);
            expect(facilitiesFigure.x).toBe(0);
            expect(facilitiesFigure.x + facilitiesFigure.width).toBeLessThan(facilitiesHeading.x);
        } else {
            expect(howFigure.y).toBeGreaterThan(howSteps.y + howSteps.height);
            expect(facilitiesFigure.y).toBeGreaterThan(facilitiesHeading.y);
            expect(facilitiesFigure.width).toBe(viewport.width);
        }

        expect(doctorsBenefits.y, 'doctor benefits caption the team photograph').toBeGreaterThanOrEqual(doctorsFigure.y + doctorsFigure.height);
    });
}

test('keeps FAQ, call-to-action, and footer controls keyboard reachable with visible focus', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const reachedNames = new Set();

    for (let index = 0; index < 60; index++) {
        await page.keyboard.press('Tab');

        const focused = await page.evaluate(() => {
            const element = document.activeElement;
            const style = getComputedStyle(element);

            return { name: element.textContent.trim(), tag: element.tagName, outline: style.outlineStyle, outlineWidth: parseFloat(style.outlineWidth) };
        });

        if (focused.tag === 'BODY') {
            break;
        }

        expect(focused.outline, `${focused.name} has no visible focus outline`).not.toBe('none');
        expect(focused.outlineWidth).toBeGreaterThanOrEqual(2);
        reachedNames.add(focused.name);
    }

    for (const name of ['هل الحجز متاح حاليًا؟', 'كيف تعمل المنصة؟', 'ما تقدمه للمنشآت', 'للأطباء', 'كيف يمكن للمنشآت الانضمام؟']) {
        expect([...reachedNames], `${name} was not reached by keyboard`).toContain(name);
    }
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

    const visibleLogo = page.locator('header img[alt="طبيبي"]');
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
        await loadAllImages(page);
        await page.screenshot({
            path: path.join(screenshotDirectory, `${viewport.name}.png`),
            fullPage: true,
        });
    });
}

test.describe('auto-hiding sticky header', () => {
    const headerSelector = '[data-site-header]';

    /**
     * Scrolls in small instant steps inside the page, like a wheel or touch scroll, and reports the header state
     * immediately after the last step, before the 250ms settle reveal can run.
     */
    const scrollInSteps = (page, { steps, distance, interval = 40 }) => page.evaluate(async ({ selector, steps, distance, interval }) => {
        const header = document.querySelector(selector);
        const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

        for (let step = 0; step < steps; step++) {
            window.scrollBy({ top: distance, behavior: 'instant' });
            await new Promise((resolve) => setTimeout(resolve, interval));
        }

        await nextFrame();

        return { isHidden: header.hasAttribute('data-hidden'), bottom: header.getBoundingClientRect().bottom, top: header.getBoundingClientRect().top };
    }, { selector: headerSelector, steps, distance, interval });

    const settleAt = async (page, position) => {
        await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), position);
        await expect(page.locator(headerSelector)).not.toHaveAttribute('data-hidden', /.*/);
    };

    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
        test(`is visible at the top and hides while scrolling down at ${viewport.width}px`, async ({ page }) => {
            await page.setViewportSize(viewport);
            await page.goto('/');

            const header = page.locator(headerSelector);
            const initialBox = await header.boundingBox();

            expect(initialBox.y).toBe(0);
            await expect(header).toBeInViewport();
            await expect(header).toHaveCSS('position', 'sticky');

            const state = await scrollInSteps(page, { steps: 12, distance: 60 });

            expect(state.isHidden, 'header hides during a downward scroll').toBe(true);
            expect(state.bottom, 'header is translated fully out of view').toBeLessThanOrEqual(0);
        });

        test(`reveals while scrolling up and after scrolling stops at ${viewport.width}px`, async ({ page }) => {
            await page.setViewportSize(viewport);
            await page.goto('/');
            await settleAt(page, 2000);

            expect((await scrollInSteps(page, { steps: 6, distance: 60 })).isHidden).toBe(true);

            const upward = await scrollInSteps(page, { steps: 2, distance: -40, interval: 30 });

            expect(upward.isHidden, 'header reveals immediately on an upward scroll').toBe(false);

            expect((await scrollInSteps(page, { steps: 6, distance: 60 })).isHidden).toBe(true);

            const shortlyAfterStopping = await page.evaluate((selector) => new Promise((resolve) => setTimeout(() => resolve(document.querySelector(selector).hasAttribute('data-hidden')), 100)), headerSelector);

            expect(shortlyAfterStopping, 'header stays hidden for the first moments after scrolling stops').toBe(true);
            await expect(page.locator(headerSelector)).not.toHaveAttribute('data-hidden', /.*/, { timeout: 1000 });
            await expect.poll(async () => (await page.locator(headerSelector).boundingBox()).y).toBe(0);
        });
    }

    test('ignores minor scroll movements', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto('/');
        await settleAt(page, 2000);

        const afterSmallDownward = await scrollInSteps(page, { steps: 1, distance: 5 });

        expect(afterSmallDownward.isHidden, 'a 5px nudge does not hide the header').toBe(false);

        expect((await scrollInSteps(page, { steps: 6, distance: 60 })).isHidden).toBe(true);

        const afterSmallUpward = await scrollInSteps(page, { steps: 1, distance: -4 });

        expect(afterSmallUpward.isHidden, 'a 4px nudge does not reveal the header').toBe(true);
    });

    test('stays visible while the mobile menu is open', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto('/');
        await page.getByRole('button', { name: 'قائمة التنقل' }).click();
        await expect(page.locator('#mobile-menu')).toBeVisible();

        const state = await scrollInSteps(page, { steps: 12, distance: 60 });

        expect(state.isHidden).toBe(false);
        expect(state.top).toBe(0);

        await page.getByRole('button', { name: 'قائمة التنقل' }).click();
        await expect(page.locator('#mobile-menu')).toBeHidden();
        expect((await scrollInSteps(page, { steps: 6, distance: 60 })).isHidden, 'hiding resumes once the menu is closed by pointer').toBe(true);
    });

    test('stays visible while a header control has keyboard focus, and reveals on focus', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto('/');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await expect(page.getByRole('banner').getByRole('link', { name: 'طبيبي، الصفحة الرئيسية' })).toBeFocused();

        const whileFocused = await scrollInSteps(page, { steps: 12, distance: 60 });

        expect(whileFocused.isHidden).toBe(false);
        expect(whileFocused.top).toBe(0);

        await page.locator('#main-content').evaluate((main) => {
            main.setAttribute('tabindex', '-1');
            main.focus();
        });
        expect((await scrollInSteps(page, { steps: 6, distance: 60 })).isHidden).toBe(true);

        await page.keyboard.press('Shift+Tab');
        await expect(page.locator(headerSelector)).not.toHaveAttribute('data-hidden', /.*/);
        await expect.poll(async () => page.locator(headerSelector).evaluate((header) => header.contains(document.activeElement))).toBe(true);
    });

    test('animates with a short transition and respects reduced motion', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto('/');

        const header = page.locator(headerSelector);

        await expect(header).toHaveCSS('transition-duration', '0.22s');

        await page.emulateMedia({ reducedMotion: 'reduce' });

        const duration = await header.evaluate((element) => parseFloat(getComputedStyle(element).transitionDuration));

        expect(duration).toBeLessThanOrEqual(0.001);

        const state = await scrollInSteps(page, { steps: 4, distance: 80 });

        expect(state.isHidden).toBe(true);
        expect(state.bottom, 'the header moves out of view without animating').toBeLessThanOrEqual(0);
    });

    test('does not shift the page layout when hiding or revealing', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto('/');

        const measure = () => page.evaluate(() => ({
            mainTop: document.querySelector('main').getBoundingClientRect().top + window.scrollY,
            pageHeight: document.documentElement.scrollHeight,
        }));
        const before = await measure();

        expect((await scrollInSteps(page, { steps: 12, distance: 60 })).isHidden).toBe(true);
        expect(await measure()).toEqual(before);

        await expect(page.locator(headerSelector)).not.toHaveAttribute('data-hidden', /.*/);
        expect(await measure()).toEqual(before);
    });

    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
        test(`keeps anchor targets clear of the header at ${viewport.width}px`, async ({ page }) => {
            await page.setViewportSize(viewport);
            await page.goto('/');

            if (viewport.width < 1024) {
                await page.getByRole('button', { name: 'قائمة التنقل' }).click();
            }

            await page.getByRole('navigation', { name: 'التنقل الرئيسي' }).getByRole('link', { name: 'الأسئلة الشائعة' }).click();
            await expect(page).toHaveURL(/#faq$/);
            await expect(page.locator(headerSelector)).not.toHaveAttribute('data-hidden', /.*/);
            await expect.poll(async () => (await page.locator('#faq').boundingBox()).y, { message: 'the FAQ section starts below the header' }).toBeGreaterThanOrEqual((await page.locator(headerSelector).boundingBox()).height - 1);
            await expect.poll(async () => (await page.locator('#faq').boundingBox()).y).toBeLessThanOrEqual((await page.locator(headerSelector).boundingBox()).height + 2);
        });
    }
});
