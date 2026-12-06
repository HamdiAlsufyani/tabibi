<!DOCTYPE html>
<html lang="ar" dir="rtl">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="description" content="طبيبي منصة عربية تجمع المرضى بالمنشآت الطبية والأطباء المنتسبين إليها.">
        <meta name="theme-color" content="#F7F6F2">

        <title>@yield('title', 'طبيبي | رعايتك الصحية، على بُعد موعد')</title>

        <link rel="icon" href="{{ asset('favicon.ico') }}" sizes="48x48">
        <link rel="icon" href="{{ asset('favicon.png') }}" type="image/png" sizes="64x64">

        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>
    <body class="min-h-screen bg-page text-ink antialiased">
        <a class="skip-link" href="#main-content">انتقل إلى المحتوى الرئيسي</a>

        @include('sections.navigation')

        @yield('content')

        @include('sections.footer')
    </body>
</html>
