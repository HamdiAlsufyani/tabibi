@php
    $patientSteps = [
        ['title' => 'ابحث عن التخصص المناسب.', 'description' => 'حدد التخصص الذي تحتاجه لتظهر لك الخيارات المرتبطة به.'],
        ['title' => 'اختر الطبيب والمنشأة الطبية.', 'description' => 'تعرّف على الأطباء والمنشآت المرتبطة بالتخصص، واختر ما يناسبك.'],
        ['title' => 'حدد الموعد المناسب لك.', 'description' => 'اختر الوقت الملائم من المواعيد التي تعرضها المنشأة.'],
    ];
@endphp

<section id="how-it-works" class="bg-surface" aria-labelledby="how-it-works-heading">
    <div class="mx-auto grid max-w-page gap-12 px-gutter py-section lg:grid-cols-12 lg:items-center lg:gap-x-8">
        <div class="lg:col-span-5 lg:col-start-8">
            <h2 id="how-it-works-heading" class="text-heading font-semibold text-balance text-brand-primary">من البحث إلى الموعد، بخطوات بسيطة.</h2>

            <ol class="mt-8 border-t border-line lg:mt-10">
                @foreach ($patientSteps as $step)
                    <li class="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-6 sm:grid-cols-[4rem_1fr]">
                        <span class="text-3xl leading-none font-semibold text-brand-secondary" aria-hidden="true">{{ $loop->iteration }}</span>
                        <div>
                            <h3 class="text-xl font-semibold text-ink">{{ $step['title'] }}</h3>
                            <p class="mt-2 text-pretty text-ink-muted">{{ $step['description'] }}</p>
                        </div>
                    </li>
                @endforeach
            </ol>

        </div>

        <figure class="aspect-[4/3] overflow-hidden rounded-surface bg-surface-muted lg:order-first lg:col-span-6 lg:aspect-square">
            <x-ui.photo
                class="object-[15%_35%]"
                name="patient-consultation"
                :widths="[480, 768, 1024, 1448]"
                width="1448"
                height="1086"
                sizes="(min-width: 64rem) 48rem, 100vw"
                alt="صورة توضيحية لطبيب يستمع إلى مريض ويشرح له أثناء استشارة في عيادة."
            />
        </figure>
    </div>
</section>
