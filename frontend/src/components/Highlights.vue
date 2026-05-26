<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gallery1 from '../assets/image6.jpeg';
import gallery2 from '../assets/image7.jpeg';
import gallery3 from '../assets/image4.jpeg';

interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  caption: string;
  format?: 'comma' | 'plain';
}

const stats: Stat[] = [
  { prefix: '$', value: 1.2, suffix: 'B+', label: 'Assets under management', caption: 'As of 2025', format: 'plain' },
  { value: 21, suffix: '+', label: 'Portfolio companies', caption: 'Across 6 industries' },
  { value: 18, suffix: '+', label: 'Years of operation', caption: 'Since founding' },
  { value: 12000, suffix: '+', label: 'People in the family', caption: 'Across 4 continents', format: 'comma' },
];

const householdImages = [
  { src: gallery1, alt: 'Women gathered for a community meeting', caption: 'Community gathering' },
  { src: gallery2, alt: 'Famdova leadership engaging with a family', caption: 'Leadership in the field' },
  { src: gallery3, alt: 'Workers processing palm harvest in the forest', caption: 'Agriculture & livelihood' },
];

const sectionRef = ref<HTMLElement | null>(null);
const inView = ref(false);
const progress = ref(0);
let observer: IntersectionObserver | null = null;
let rafId: number | null = null;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function animate(duration = 1600) {
  const start = performance.now();
  const tick = (now: number) => {
    const elapsed = now - start;
    const t = Math.min(elapsed / duration, 1);
    progress.value = easeOutCubic(t);
    if (t < 1) rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
}

function format(stat: Stat) {
  const v = stat.value * progress.value;
  if (stat.format === 'comma') {
    return Math.round(v).toLocaleString('en-US');
  }
  // Preserve decimals for values like 1.2
  if (Number.isInteger(stat.value)) return String(Math.round(v));
  return v.toFixed(1);
}

onMounted(() => {
  if (!sectionRef.value) return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          inView.value = true;
          animate();
          observer?.disconnect();
          break;
        }
      }
    },
    { threshold: 0.18 },
  );
  observer.observe(sectionRef.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  if (rafId !== null) cancelAnimationFrame(rafId);
});
</script>

<template>
  <section
    ref="sectionRef"
    :class="['highlights bg-cloud py-20 md:py-28 lg:py-32', { 'is-visible': inView }]"
  >
    <div class="px-6 md:px-12 lg:px-20">
      <!-- Section header -->
      <div class="grid grid-cols-12 gap-x-8 gap-y-8 mb-16 md:mb-20">
        <div class="col-span-12 lg:col-span-7">
          <div
            class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-5"
            style="--delay: 0.05s"
          >
            By the Numbers
          </div>
          <h2
            class="reveal-on-view font-display text-[36px] sm:text-[44px] md:text-[52px] lg:text-[58px] font-extrabold leading-[1.08] tracking-[-0.02em] text-navy-dark"
            style="--delay: 0.15s"
          >
            Strong foundations. Long vision.
          </h2>
        </div>
        <div class="col-span-12 lg:col-span-5 flex flex-col justify-end">
          <p
            class="reveal-on-view max-w-[42ch] text-[16px] md:text-[17px] leading-[1.65] text-slate"
            style="--delay: 0.25s"
          >
            A standing of the household, drawn from internal filings and reviewed against our most
            recent annual report. Figures grow with us; so does the work.
          </p>
        </div>
      </div>

      <!-- Stat blocks -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-y-12">
        <div
          v-for="(stat, i) in stats"
          :key="stat.label"
          class="reveal-on-view stat"
          :style="{ '--delay': `${0.35 + i * 0.08}s` }"
        >
          <div
            class="font-display tracking-[-0.025em] leading-[0.95] text-navy-dark text-[44px] sm:text-[56px] md:text-[68px] lg:text-[72px] font-extrabold flex items-baseline"
          >
            <span v-if="stat.prefix" class="text-navy">{{ stat.prefix }}</span>
            <span>{{ format(stat) }}</span>
            <span v-if="stat.suffix" class="text-navy ml-0.5">{{ stat.suffix }}</span>
          </div>
          <div class="mt-4 text-[16px] md:text-[17px] font-semibold text-navy-dark">
            {{ stat.label }}
          </div>
          <div class="mt-1 text-[14px] text-mist">{{ stat.caption }}</div>
        </div>
      </div>

      <!-- From the household -->
      <div class="mt-20 md:mt-24">
        <div
          class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-6"
          style="--delay: 0.55s"
        >
          From the household
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <figure
            v-for="(img, i) in householdImages"
            :key="img.caption"
            class="reveal-on-view household-tile"
            :style="{ '--delay': `${0.6 + i * 0.08}s` }"
          >
            <img
              :src="img.src"
              :alt="img.alt"
              class="w-full h-[260px] md:h-[300px] object-cover"
              loading="lazy"
            />
            <figcaption class="mt-3 text-[13px] text-mist">
              {{ img.caption }}
            </figcaption>
          </figure>
        </div>
      </div>

      <!-- Footer link -->
      <div class="mt-16 md:mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-10 border-t border-line">
        <p class="text-[14px] text-mist">
          Audited annually · Source: Internal filings
        </p>
        <RouterLink
          to="/investors/annual-report"
          class="group inline-flex items-center gap-2.5 text-navy font-semibold text-[15px] hover:text-navy-dark transition-colors duration-300"
        >
          <span>Read the annual report</span>
          <svg
            class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes rise-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.reveal-on-view {
  opacity: 0;
  transform: translateY(14px);
}

.is-visible .reveal-on-view {
  animation: rise-in 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
  animation-delay: var(--delay, 0s);
}

.stat {
  font-feature-settings: 'tnum' 1, 'lnum' 1;
}

.household-tile img {
  display: block;
  transition: filter 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
  filter: saturate(0.95);
}

.household-tile:hover img {
  filter: saturate(1.05);
}
</style>
