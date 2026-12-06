@props([
    'name',
    'widths',
    'width',
    'height',
    'alt',
    'sizes' => '100vw',
])

@php
    $srcset = collect($widths)
        ->map(fn (int $variantWidth): string => asset("assets/images/optimized/{$name}-{$variantWidth}w.webp")." {$variantWidth}w")
        ->implode(', ');
    $fallbackWidth = collect($widths)->first(fn (int $variantWidth): bool => $variantWidth >= 1024, last($widths));
@endphp

<img
    {{ $attributes->merge(['class' => 'block size-full object-cover']) }}
    src="{{ asset("assets/images/optimized/{$name}-{$fallbackWidth}w.webp") }}"
    srcset="{{ $srcset }}"
    sizes="{{ $sizes }}"
    alt="{{ $alt }}"
    width="{{ $width }}"
    height="{{ $height }}"
    loading="lazy"
    decoding="async"
>
