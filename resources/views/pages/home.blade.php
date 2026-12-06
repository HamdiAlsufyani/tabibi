@extends('layouts.app')

@section('content')
    <main id="main-content" class="outline-none" tabindex="-1">
        @include('sections.hero')
        @include('sections.about')
        @include('sections.specialties')
        @include('sections.how-it-works')
        @include('sections.facilities')
        @include('sections.doctors')
        @include('sections.faq')
        @include('sections.cta')
    </main>
@endsection
