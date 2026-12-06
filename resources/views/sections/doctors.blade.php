@php
    $doctorBenefits = [
        ['title' => 'مواعيد منظمة', 'description' => 'جدول واضح تديره المنشأة التي تعمل بها، فتتفرغ لمرضاك.'],
        ['title' => 'ملف مهني واضح', 'description' => 'يتعرف المرضى على تخصصك وخبرتك قبل زيارتهم.'],
        ['title' => 'رحلة أبسط للمريض', 'description' => 'يصل إليك المريض وقد اختار التخصص والموعد المناسبين.'],
    ];
@endphp

<section id="doctors" class="bg-page" aria-labelledby="doctors-heading">
    <div class="mx-auto max-w-page px-gutter py-section">
        <div class="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-x-8">
            <h2 id="doctors-heading" class="text-heading font-semibold text-balance text-brand-primary lg:col-span-5">وقت أكثر لمرضاك.</h2>
            <p class="max-w-xl text-lead text-pretty text-ink-muted lg:col-span-7">
                يظهر الأطباء على طبيبي من خلال منشآتهم الطبية، بحضور مهني واضح ودون أن ينشغلوا بتنظيم المواعيد.
            </p>
        </div>

        <figure class="mt-10 aspect-[4/3] overflow-hidden rounded-surface bg-surface-muted sm:aspect-video lg:mt-12 lg:aspect-[5/2]">
            <x-ui.photo
                class="object-[50%_22%]"
                name="medical-team"
                :widths="[480, 768, 1024, 1536]"
                width="1536"
                height="864"
                sizes="(min-width: 80rem) 73rem, 92vw"
                alt="صورة توضيحية لفريق طبي من أطباء وطبيبات بمعاطف بيضاء، يقفون معًا في ممر منشأة طبية."
            />
        </figure>

        <dl class="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-8">
            @foreach ($doctorBenefits as $benefit)
                <div class="border-t border-line pt-5">
                    <dt class="text-lg font-semibold text-ink">{{ $benefit['title'] }}</dt>
                    <dd class="mt-2 text-pretty text-ink-muted">{{ $benefit['description'] }}</dd>
                </div>
            @endforeach
        </dl>
    </div>
</section>
