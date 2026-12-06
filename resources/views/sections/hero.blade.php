<section class="relative" aria-labelledby="hero-heading">
    <div class="mx-auto grid max-w-page px-gutter pt-12 pb-10 sm:pt-16 sm:pb-12 lg:min-h-[34rem] lg:grid-cols-12 lg:items-center lg:py-20 xl:min-h-[38rem]">
        <div class="lg:col-span-6">
            <h1 id="hero-heading" class="max-w-[13ch] text-display font-semibold text-balance text-brand-primary">
                رعايتك الصحية، على بُعد موعد.
            </h1>

            <p class="mt-5 max-w-136 text-lead text-pretty text-ink-muted lg:mt-7">
                طبيبي يجمع المرضى والأطباء والمنشآت الطبية في مكان واحد، لتصبح رحلة البحث عن الرعاية الصحية وحجز المواعيد أكثر سهولة.
            </p>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:mt-10">
                <a class="primary-action inline-flex min-h-14 justify-center px-8 text-lg" href="#about">اكتشف طبيبي</a>
                <a class="secondary-action inline-flex min-h-14 justify-center px-8 text-lg" href="#facilities">انضم كمنشأة طبية</a>
            </div>
        </div>
    </div>

    <figure class="hero-media aspect-[4/3] sm:aspect-[3/2] lg:absolute lg:inset-y-0 lg:end-0 lg:aspect-auto lg:w-[44%]">
        <img
            class="block size-full object-cover object-[45%_25%]"
            src="{{ asset('assets/images/optimized/hero-doctor-1024w.webp') }}"
            srcset="{{ asset('assets/images/optimized/hero-doctor-480w.webp') }} 480w, {{ asset('assets/images/optimized/hero-doctor-768w.webp') }} 768w, {{ asset('assets/images/optimized/hero-doctor-1024w.webp') }} 1024w, {{ asset('assets/images/optimized/hero-doctor-1536w.webp') }} 1536w"
            sizes="(min-width: 64rem) 57rem, 100vw"
            alt="صورة توضيحية لطبيبة ترتدي حجابًا ومعطفًا طبيًا أبيض، تجلس إلى مكتبها في عيادة حديثة وتبتسم."
            width="1536"
            height="1024"
            fetchpriority="high"
        >
    </figure>
</section>
