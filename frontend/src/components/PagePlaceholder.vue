<script setup lang="ts">
defineProps<{
  num: string;
  category: string;
  headline: string;
  subhead: string;
  description: string;
}>();
</script>

<template>
  <section class="page-placeholder bg-white min-h-[70vh] relative">
    <div class="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-20 md:pb-28">
      <div class="text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-5">
        {{ category }}
      </div>

      <div class="grid grid-cols-12 gap-x-8 gap-y-8">
        <div class="col-span-12 lg:col-span-8">
          <h1
            class="font-display text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] font-extrabold leading-[1.06] tracking-[-0.02em] text-navy-dark"
          >
            {{ headline }} <span class="text-navy font-light">{{ subhead }}</span>
          </h1>
        </div>
        <div class="col-span-12 lg:col-span-4 flex flex-col justify-end">
          <p class="max-w-[44ch] text-[16px] md:text-[17px] leading-[1.65] text-slate">
            {{ description }}
          </p>
        </div>
      </div>

      <div class="mt-16 md:mt-20 pt-8 border-t border-line flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div class="text-[13px] text-mist">
          This page is in preparation · Coming 2026
        </div>
        <RouterLink
          to="/"
          class="group inline-flex items-center gap-2.5 text-navy font-semibold text-[15px] hover:text-navy-dark transition-colors duration-300"
        >
          <svg
            class="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M19 12H5M11 18l-6-6 6-6"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Return home</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
