<footer class="bg-page">
    <div class="mx-auto max-w-page px-gutter pt-16 pb-10 lg:pt-20">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            <div class="lg:col-span-5">
                <a class="focus-ring inline-block rounded-control" href="{{ route('home') }}" aria-label="طبيبي، الصفحة الرئيسية">
                    <img
                        class="h-14 w-auto"
                        src="{{ asset('assets/logos/optimized/tabibi-logo-320w.webp') }}"
                        srcset="{{ asset('assets/logos/optimized/tabibi-logo-320w.webp') }} 320w, {{ asset('assets/logos/optimized/tabibi-logo-480w.webp') }} 480w"
                        sizes="158px"
                        alt="طبيبي"
                        width="480"
                        height="171"
                        loading="lazy"
                        decoding="async"
                    >
                </a>
                <p class="mt-6 text-xl font-semibold text-brand-primary">رعايتك الصحية، على بُعد موعد.</p>
                <p class="mt-2 max-w-sm text-pretty text-ink-muted">منصة عربية تربط المرضى بالمنشآت الطبية وأطبائها.</p>
            </div>

            <nav class="lg:col-span-7" aria-label="روابط التذييل">
                <ul class="grid grid-cols-2 gap-x-8 gap-y-1 border-t border-line pt-4 sm:grid-cols-3 lg:border-t-0 lg:pt-1">
                    <li><a class="footer-link" href="#about">عن المنصة</a></li>
                    <li><a class="footer-link" href="#specialties">التخصصات</a></li>
                    <li><a class="footer-link" href="#how-it-works">كيف تعمل؟</a></li>
                    <li><a class="footer-link" href="#facilities">للمنشآت الطبية</a></li>
                    <li><a class="footer-link" href="#doctors">للأطباء</a></li>
                    <li><a class="footer-link" href="#faq">الأسئلة الشائعة</a></li>
                </ul>
            </nav>
        </div>

        <p class="mt-12 border-t border-line pt-6 text-sm text-ink-muted">© {{ now()->year }} طبيبي. جميع الحقوق محفوظة.</p>
    </div>
</footer>
