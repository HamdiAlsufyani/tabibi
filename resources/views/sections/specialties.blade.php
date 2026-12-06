@php
    /** @var array<int, array{name: string, scope: string, icon: string}> $specialties */
    $specialties = [
        ['name' => 'الطب العام', 'scope' => 'الفحص والمتابعة الأولية', 'icon' => '<path d="M6 3.5v5a4 4 0 0 0 8 0v-5"/><path d="M4.75 3.5h2.5M12.75 3.5h2.5"/><path d="M10 12.5v2.25a4.75 4.75 0 0 0 9.5 0V13"/><circle cx="19.5" cy="11" r="2"/>'],
        ['name' => 'طب الأسنان', 'scope' => 'صحة الفم والأسنان', 'icon' => '<path d="M12 6.2C10.6 5 9.1 4.4 7.6 4.6 5.2 5 4.1 7 4.6 9.5c.4 1.9 1.2 3.1 1.6 5.1.5 2.6.9 5.4 2.3 5.4 1.6 0 1.5-4.2 3.5-4.2s1.9 4.2 3.5 4.2c1.4 0 1.8-2.8 2.3-5.4.4-2 1.2-3.2 1.6-5.1.5-2.5-.6-4.5-3-4.9-1.5-.2-3 .4-4.4 1.6Z"/>'],
        ['name' => 'طب الأطفال', 'scope' => 'رعاية الرضّع والأطفال', 'icon' => '<circle cx="12" cy="13" r="7.5"/><path d="M12 5.5c-.2-1.6 1.1-2.6 2.4-2"/><path d="M9.5 12v.01M14.5 12v.01" stroke-width="2.2"/><path d="M9.5 15.5a3 3 0 0 0 5 0"/>'],
        ['name' => 'الجلدية', 'scope' => 'البشرة والشعر والأظافر', 'icon' => '<path d="M12 3.25c2.1 2.6 3.25 4.4 3.25 5.9a3.25 3.25 0 0 1-6.5 0c0-1.5 1.15-3.3 3.25-5.9Z"/><path d="M3 16.5c2-1.4 4-1.4 6 0s4 1.4 6 0 4-1.4 6 0"/><path d="M3 20.5h18"/>'],
        ['name' => 'العيون', 'scope' => 'الإبصار وصحة العين', 'icon' => '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'],
        ['name' => 'العظام', 'scope' => 'العظام والمفاصل والعمود الفقري', 'icon' => '<g transform="rotate(-45 12 12)"><path d="M7.9 10.5H16.1A2.5 2.5 0 1 1 19.69 12A2.5 2.5 0 1 1 16.1 13.5H7.9A2.5 2.5 0 1 1 4.31 12A2.5 2.5 0 1 1 7.9 10.5Z"/></g>'],
        ['name' => 'القلب', 'scope' => 'القلب والأوعية الدموية', 'icon' => '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.5 2.7C19.5 15.4 12 20 12 20Z"/><path d="M7.5 12h2.25l1.25-2.5 2 5 1.25-2.5h2.25"/>'],
        ['name' => 'النساء والولادة', 'scope' => 'صحة المرأة والحمل', 'icon' => '<circle cx="12" cy="8.5" r="5"/><path d="M12 13.5V21M8.75 17.5h6.5"/>'],
    ];
@endphp

<section id="specialties" class="bg-page" aria-labelledby="specialties-heading">
    <div class="mx-auto grid max-w-page gap-10 px-gutter py-section lg:grid-cols-12 lg:gap-x-8">
        <div class="lg:col-span-4 lg:pe-6">
            <h2 id="specialties-heading" class="text-heading font-semibold text-balance text-brand-primary">رعاية تناسب احتياجاتك.</h2>
            <p class="mt-5 max-w-sm text-lead text-pretty text-ink-muted">
                يعرض طبيبي الأطباء والمنشآت حسب التخصص، ليصل كل مريض إلى الرعاية الأقرب لحاجته.
            </p>
        </div>

        <ul class="grid grid-cols-2 border-t border-line sm:grid-cols-4 lg:col-span-8" aria-label="التخصصات الطبية">
            @foreach ($specialties as $specialty)
                <li class="flex flex-col gap-3 border-b border-line py-6 pe-4 sm:py-8">
                    <svg class="size-8 text-brand-primary" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">{!! $specialty['icon'] !!}</svg>
                    <span class="text-lg leading-snug font-semibold text-ink">{{ $specialty['name'] }}</span>
                    <span class="-mt-2 text-sm text-pretty text-ink-muted">{{ $specialty['scope'] }}</span>
                </li>
            @endforeach
        </ul>
    </div>
</section>
