<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import featureImage from '../assets/image3.jpeg';
import {
  industries,
  countByIndustry,
  totalSubsidiaries,
  continentsServed,
  subsidiaries,
  hasSubsidiaryDetail,
  getSubsidiaryDetail,
  industryLabel,
} from '../data/portfolio';

const featured = computed(() => subsidiaries.filter((s) => hasSubsidiaryDetail(s.id)));

const sectionRef = ref<HTMLElement | null>(null);
const inView = ref(false);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (!sectionRef.value) return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          inView.value = true;
          observer?.disconnect();
          break;
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -80px 0px' },
  );
  observer.observe(sectionRef.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <section
    ref="sectionRef"
    :class="['portfolio bg-white py-20 md:py-28 lg:py-32', { 'is-visible': inView }]"
  >
    <div class="px-6 md:px-12 lg:px-20">
      <!-- Section header -->
      <div class="grid grid-cols-12 gap-x-8 gap-y-8 mb-16 md:mb-20">
        <div class="col-span-12 lg:col-span-7">
          <div
            class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-5"
            style="--delay: 0.05s"
          >
            Our Portfolio
          </div>
          <h2
            class="reveal-on-view font-display text-[36px] sm:text-[44px] md:text-[52px] lg:text-[58px] font-extrabold leading-[1.08] tracking-[-0.02em] text-navy-dark"
            style="--delay: 0.15s"
          >
            A diversified family of enterprises across sectors that matter.
          </h2>
        </div>
        <div class="col-span-12 lg:col-span-5 flex flex-col justify-end">
          <p
            class="reveal-on-view max-w-[44ch] text-[16px] md:text-[17px] leading-[1.65] text-slate"
            style="--delay: 0.25s"
          >
            Our subsidiaries operate across a thoughtfully diversified range of industries — each
            chosen for its capacity to advance dignity, opportunity, and shared prosperity across
            Liberia, West Africa, and beyond.
          </p>
        </div>
      </div>

      <!-- Feature image -->
      <figure
        class="reveal-on-view feature-image mb-16 md:mb-20"
        style="--delay: 0.3s"
      >
        <img
          :src="featureImage"
          alt="Famdova field team in a Liberian palm grove"
          class="w-full h-[280px] sm:h-[360px] md:h-[440px] object-cover"
          loading="lazy"
        />
        <figcaption class="mt-4 text-[13px] text-mist max-w-[60ch]">
          From farm to enterprise — our agriculture team in Nimba County, Liberia.
        </figcaption>
      </figure>

      <!-- Featured subsidiaries -->
      <div v-if="featured.length > 0" class="mb-16 md:mb-20">
        <div class="flex items-end justify-between mb-8 md:mb-10">
          <div
            class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold"
            style="--delay: 0.32s"
          >
            Featured Brands
          </div>
          <span
            class="reveal-on-view text-[13px] text-mist"
            style="--delay: 0.32s"
          >
            {{ featured.length }} published {{ featured.length === 1 ? 'profile' : 'profiles' }}
          </span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <RouterLink
            v-for="(brand, i) in featured"
            :key="brand.id"
            :to="`/portfolio/brand/${brand.id}`"
            class="featured-card reveal-on-view group"
            :style="{ '--delay': `${0.36 + i * 0.06}s` }"
          >
            <div class="flex items-start justify-between mb-6">
              <div class="featured-monogram font-display font-bold">{{ brand.monogram }}</div>
              <span
                v-if="brand.flagship"
                class="text-[11px] uppercase tracking-[0.16em] text-navy font-semibold px-2 py-1 bg-navy/10 rounded-sm"
              >
                Flagship
              </span>
            </div>
            <div class="text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-2">
              {{ industryLabel(brand.industry) }}
            </div>
            <h3
              class="font-display text-[22px] md:text-[26px] font-bold leading-[1.2] tracking-[-0.01em] text-navy-dark group-hover:text-navy transition-colors duration-300"
            >
              {{ brand.name }}
            </h3>
            <p class="mt-3 text-[14px] md:text-[15px] leading-[1.6] text-slate">
              {{ getSubsidiaryDetail(brand.id)?.tagline ?? brand.description }}
            </p>
            <div class="mt-8 pt-5 border-t border-line flex items-center justify-between">
              <span class="text-[13px] font-semibold text-navy">Read profile</span>
              <svg
                class="card-arrow w-5 h-5 text-navy"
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
            </div>
          </RouterLink>
        </div>
      </div>

      <!-- Industry cards -->
      <div class="mb-2 md:mb-4">
        <div
          class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-8 md:mb-10"
          style="--delay: 0.32s"
        >
          By Industry
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <RouterLink
          v-for="(industry, i) in industries"
          :key="industry.slug"
          :to="`/portfolio/${industry.slug}`"
          :class="['industry-card reveal-on-view group', industry.flagship ? 'is-flagship' : '']"
          :style="{ '--delay': `${0.35 + i * 0.06}s` }"
        >
          <div class="flex items-start justify-between mb-6">
            <span class="text-[13px] font-semibold text-navy">{{ industry.num }}</span>
            <span
              v-if="industry.flagship"
              class="text-[11px] uppercase tracking-[0.16em] text-navy font-semibold px-2 py-1 bg-navy/10 rounded-sm"
            >
              Flagship
            </span>
          </div>

          <h3
            class="font-display text-[22px] md:text-[24px] font-bold leading-[1.2] tracking-[-0.01em] text-navy-dark group-hover:text-navy transition-colors duration-300"
          >
            {{ industry.name }}
          </h3>
          <p class="mt-3 text-[14px] md:text-[15px] leading-[1.6] text-slate">
            {{ industry.desc }}
          </p>

          <div class="mt-8 pt-5 border-t border-line flex items-center justify-between">
            <span class="text-[13px] text-mist">
              <span class="font-semibold text-navy-dark">{{ String(countByIndustry(industry.slug)).padStart(2, '0') }}</span> brands
            </span>
            <svg
              class="card-arrow w-5 h-5 text-navy"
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
          </div>
        </RouterLink>
      </div>

      <!-- CTA -->
      <div class="mt-14 md:mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <p class="text-[15px] text-slate max-w-[36ch]">
          {{ totalSubsidiaries }} subsidiaries operating across {{ continentsServed }} continents.
        </p>
        <RouterLink
          to="/portfolio"
          class="group inline-flex items-center gap-2.5 text-navy font-semibold text-[15px] hover:text-navy-dark transition-colors duration-300"
        >
          <span>Explore the full portfolio</span>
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
  animation: rise-in 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
  animation-delay: var(--delay, 0s);
}

.industry-card {
  display: block;
  padding: 1.75rem 1.75rem 1.5rem;
  background: #FFFFFF;
  border: 1px solid var(--line);
  text-decoration: none;
  transition: all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.industry-card:hover {
  border-color: var(--navy);
  box-shadow: 0 18px 40px -20px rgba(8, 26, 54, 0.18);
  transform: translateY(-2px);
}

.industry-card.is-flagship {
  background: linear-gradient(180deg, rgba(14, 42, 82, 0.04) 0%, #FFFFFF 100%);
  border-color: rgba(14, 42, 82, 0.25);
}

.industry-card:hover .card-arrow {
  transform: translateX(3px);
}

.card-arrow {
  transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.feature-image img {
  display: block;
  filter: saturate(0.95);
}

.featured-card {
  display: block;
  padding: 1.75rem 1.75rem 1.5rem;
  background: linear-gradient(180deg, rgba(14, 42, 82, 0.06) 0%, #FFFFFF 60%);
  border: 1px solid rgba(14, 42, 82, 0.22);
  text-decoration: none;
  transition: all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.featured-card:hover {
  border-color: var(--navy);
  box-shadow: 0 18px 40px -20px rgba(8, 26, 54, 0.22);
  transform: translateY(-2px);
}

.featured-card:hover .card-arrow {
  transform: translateX(3px);
}

.featured-monogram {
  font-size: 44px;
  line-height: 1;
  color: var(--navy);
  letter-spacing: -0.03em;
}

@media (prefers-reduced-motion: reduce) {
  .reveal-on-view {
    opacity: 1;
    transform: none;
    animation: none !important;
  }
}
</style>
