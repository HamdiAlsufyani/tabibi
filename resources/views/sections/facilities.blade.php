@php
    $facilityCapabilities = [
        'التعريف بالمنشأة وخدماتها.',
        'إضافة الأطباء المرتبطين بالمنشأة.',
        'تنظيم المواعيد والحجوزات.',
        'تسهيل وصول المرضى إلى المنشأة.',
    ];
@endphp

<section id="facilities" class="surface-inverse relative bg-brand-primary text-surface" aria-labelledby="facilities-heading">
    <div class="mx-auto grid max-w-page px-gutter py-section lg:grid-cols-12">
        <div class="lg:col-span-6">
            <h2 id="facilities-heading" class="text-heading font-semibold text-balance">ركّز على رعاية مرضاك، واترك تنظيم المواعيد لنا.</h2>
            <p class="mt-5 max-w-lg text-lead text-pretty text-surface/85">
                يساعد طبيبي المنشآت الطبية على عرض خدماتها وتنظيم مواعيد أطبائها في مكان واحد.
            </p>

            <ul class="mt-10 border-t border-surface/25">
                @foreach ($facilityCapabilities as $capability)
                    <li class="border-b border-surface/25 py-4 text-lg font-medium">{{ $capability }}</li>
                @endforeach
            </ul>

            <a class="text-link mt-8 inline-flex" href="#faq">كيف يمكن للمنشآت الانضمام؟</a>
        </div>
    </div>

    <figure class="aspect-video bg-brand-secondary lg:absolute lg:inset-y-0 lg:end-0 lg:aspect-auto lg:w-[44%]">
        <x-ui.photo
            class="object-[62%_50%]"
            name="clinic-reception"
            :widths="[480, 768, 1024, 1536]"
            width="1536"
            height="864"
            sizes="(min-width: 64rem) 82rem, 100vw"
            alt="صورة توضيحية لمكتب استقبال في منشأة طبية حديثة، مع منطقة انتظار وممر يؤدي إلى غرف الفحص."
        />
    </figure>
</section>
