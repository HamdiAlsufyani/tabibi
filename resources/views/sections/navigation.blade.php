<header class="sticky top-0 z-40 border-b border-line bg-page transition-transform duration-220 ease-out data-hidden:-translate-y-full" data-site-header>
    <nav class="mx-auto max-w-page px-gutter" aria-label="التنقل الرئيسي">
        <div class="flex min-h-[calc(4rem-1px)] items-center justify-between gap-x-8 lg:min-h-[calc(5rem-1px)]">
            <a class="focus-ring shrink-0 rounded-control" href="{{ route('home') }}" aria-label="طبيبي، الصفحة الرئيسية">
                <picture>
                    <source
                        type="image/webp"
                        srcset="{{ asset('assets/logos/optimized/tabibi-logo-320w.webp') }} 320w, {{ asset('assets/logos/optimized/tabibi-logo-480w.webp') }} 480w"
                        sizes="(min-width: 64rem) 144px, 112px"
                    >
                    <img
                        class="h-auto w-28 lg:w-36"
                        src="{{ asset('assets/logos/optimized/tabibi-logo-320w.png') }}"
                        srcset="{{ asset('assets/logos/optimized/tabibi-logo-320w.png') }} 320w, {{ asset('assets/logos/optimized/tabibi-logo-480w.png') }} 480w"
                        sizes="(min-width: 64rem) 144px, 112px"
                        alt="طبيبي"
                        width="480"
                        height="171"
                        fetchpriority="high"
                    >
                </picture>
            </a>

            <div class="hidden items-center gap-8 lg:flex xl:gap-12">
                <a class="nav-link" href="#about">عن المنصة</a>
                <a class="nav-link" href="#specialties">التخصصات</a>
                <a class="nav-link" href="#how-it-works">كيف تعمل؟</a>
                <a class="nav-link" href="#faq">الأسئلة الشائعة</a>
            </div>

            <a class="primary-action hidden min-h-11 shrink-0 lg:inline-flex" href="#facilities">انضم كمنشأة طبية</a>

            <button
                class="menu-toggle focus-ring size-11 items-center justify-center rounded-control border border-brand-primary text-brand-primary"
                type="button"
                aria-controls="mobile-menu"
                aria-expanded="false"
                aria-label="قائمة التنقل"
                data-menu-toggle
            >
                <svg class="size-6" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                    <path data-menu-icon-open d="M4 7h16M4 12h16M4 17h16" />
                    <path class="hidden" data-menu-icon-close d="M6 6l12 12M18 6 6 18" />
                </svg>
            </button>
        </div>

        <div id="mobile-menu" class="mobile-menu w-full border-t border-line py-5 lg:hidden" data-mobile-menu>
            <div class="flex flex-col items-stretch gap-1">
                <a class="mobile-nav-link" href="#about">عن المنصة</a>
                <a class="mobile-nav-link" href="#specialties">التخصصات</a>
                <a class="mobile-nav-link" href="#how-it-works">كيف تعمل؟</a>
                <a class="mobile-nav-link" href="#faq">الأسئلة الشائعة</a>
                <a class="primary-action mt-3 flex justify-center" href="#facilities">انضم كمنشأة طبية</a>
            </div>
        </div>
    </nav>
</header>
