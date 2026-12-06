@php
    $questions = [
        ['question' => 'ما هي منصة طبيبي؟', 'answer' => 'طبيبي منصة عربية تربط المرضى بالمنشآت الطبية والأطباء المنتسبين إليها، وتجمع التخصصات والمواعيد في مكان واحد.'],
        ['question' => 'كيف تعمل المنصة؟', 'answer' => 'يبحث المريض عن التخصص الذي يحتاجه، ثم يختار الطبيب والمنشأة، ويحدد الموعد المناسب. وتعرض كل منشأة خدماتها ومواعيد أطبائها.'],
        ['question' => 'كيف يمكن للمنشآت الطبية الانضمام؟', 'answer' => 'لم يُفتح باب انضمام المنشآت الطبية بعد، وستُعلن آلية التسجيل عند إتاحتها.'],
        ['question' => 'هل يمكن للأطباء التسجيل بشكل مستقل؟', 'answer' => 'لا، يعرض طبيبي الأطباء من خلال المنشآت الطبية التي ينتسبون إليها، ولا يتوفر تسجيل مستقل للأطباء.'],
        ['question' => 'هل الحجز متاح حاليًا؟', 'answer' => 'لا، الحجز الإلكتروني عبر طبيبي غير متاح حاليًا.'],
    ];
@endphp

<section id="faq" class="bg-surface" aria-labelledby="faq-heading">
    <div class="mx-auto grid max-w-page gap-10 px-gutter py-section lg:grid-cols-12 lg:gap-x-8">
        <div class="lg:col-span-4">
            <h2 id="faq-heading" class="text-heading font-semibold text-balance text-brand-primary">الأسئلة الشائعة</h2>
            <p class="mt-5 max-w-sm text-pretty text-ink-muted">إجابات مختصرة عن طبيبي وطريقة عمله.</p>
        </div>

        <div class="border-t border-line lg:col-span-8">
            @foreach ($questions as $item)
                <details class="faq-item group border-b border-line">
                    <summary class="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-lg leading-snug font-semibold text-ink transition-colors hover:text-brand-primary group-open:text-brand-primary sm:text-xl">
                        {{ $item['question'] }}
                        <svg class="size-6 shrink-0 text-brand-primary" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                            <path d="M5 12h14" />
                            <path class="group-open:hidden" d="M12 5v14" />
                        </svg>
                    </summary>
                    <p class="max-w-2xl pe-12 pb-7 text-lead text-pretty text-ink-muted">{{ $item['answer'] }}</p>
                </details>
            @endforeach
        </div>
    </div>
</section>
