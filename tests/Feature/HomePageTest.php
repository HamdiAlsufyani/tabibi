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

    public function test_arabic_is_the_default_and_fallback_locale(): void
    {
        $this->assertSame('ar', config('app.locale'));
        $this->assertSame('ar', config('app.fallback_locale'));
    }
}
