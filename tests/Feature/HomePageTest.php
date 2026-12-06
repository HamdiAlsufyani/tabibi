<?php

namespace Tests\Feature;

use Tests\TestCase;

class HomePageTest extends TestCase
{
    public function test_homepage_renders_the_arabic_rtl_application_shell(): void
    {
        $response = $this->get('/');

        $response
            ->assertOk()
            ->assertViewIs('pages.home')
            ->assertSee('lang="ar"', false)
            ->assertSee('dir="rtl"', false)
            ->assertSee('انتقل إلى المحتوى الرئيسي')
            ->assertSee('id="main-content"', false);
    }

    public function test_homepage_renders_the_navigation_and_local_brand_assets(): void
    {
        $response = $this->get('/');

        $response
            ->assertOk()
            ->assertSeeInOrder([
                'عن المنصة',
                'كيف تعمل؟',
                'التخصصات',
                'الأسئلة الشائعة',
                'انضم كمنشأة طبية',
            ])
            ->assertSee('/assets/logos/optimized/tabibi-logo-320w.webp', false)
            ->assertSee('/assets/logos/optimized/tabibi-logo-480w.webp', false)
            ->assertSee('aria-controls="mobile-menu"', false);

        $this->assertFileExists(public_path('assets/logos/optimized/tabibi-logo-480w.webp'));

        $this->assertFileExists(public_path('assets/fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-Regular.woff2'));
    }

    public function test_homepage_renders_the_approved_hero_content_with_a_single_heading(): void
    {
        $response = $this->get('/');

        $response
            ->assertOk()
            ->assertSeeInOrder([
                'رعايتك الصحية، على بُعد موعد.',
                'طبيبي يجمع المرضى والأطباء والمنشآت الطبية في مكان واحد، لتصبح رحلة البحث عن الرعاية الصحية وحجز المواعيد أكثر سهولة.',
                'اكتشف طبيبي',
                'انضم كمنشأة طبية',
            ])
            ->assertSee('href="#about"', false)
            ->assertSee('href="#facilities"', false);

        $this->assertSame(1, substr_count($response->getContent(), '<h1'));
        $response
            ->assertSee('/assets/images/optimized/hero-doctor-1536w.webp 1536w', false)
            ->assertSee('fetchpriority="high"', false)
            ->assertDontSee('loading="lazy"', false);

        foreach ([480, 768, 1024, 1536] as $width) {
            $this->assertFileExists(public_path("assets/images/optimized/hero-doctor-{$width}w.webp"));
        }
    }

    public function test_arabic_is_the_default_and_fallback_locale(): void
    {
        $this->assertSame('ar', config('app.locale'));
        $this->assertSame('ar', config('app.fallback_locale'));
    }
}
