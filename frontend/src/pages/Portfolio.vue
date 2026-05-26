<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  industries as portfolioIndustries,
  subsidiaries,
  industryLabel,
  hasSubsidiaryDetail,
} from '../data/portfolio';

const filterChips = [
  { slug: 'all', short: 'All' },
  ...portfolioIndustries.map((i) => ({ slug: i.slug, short: i.short })),
];

const route = useRoute();
const router = useRouter();

const activeIndustry = ref<string>('all');

watch(
  () => route.params.slug,
  (raw) => {
    const slug = (raw as string) || 'all';
    activeIndustry.value = filterChips.some((i) => i.slug === slug) ? slug : 'all';
  },
  { immediate: true },
);

function setFilter(slug: string) {
  if (slug === 'all') {
    router.push('/portfolio');
  } else {
    router.push(`/portfolio/${slug}`);
  }
}

const publishedSubsidiaries = computed(() =>
  subsidiaries.filter((s) => hasSubsidiaryDetail(s.id)),
);

const filtered = computed(() =>
  activeIndustry.value === 'all'
    ? publishedSubsidiaries.value
    : publishedSubsidiaries.value.filter((s) => s.industry === activeIndustry.value),
);

const activeIndustryLabel = computed(() =>
  activeIndustry.value === 'all' ? 'All brands' : industryLabel(activeIndustry.value),
);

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
    { threshold: 0.05 },
  );
  observer.observe(sectionRef.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <section
    ref="sectionRef"
    :class="['portfolio-page bg-white', { 'is-visible': inView }]"
  >
    <!-- Hero strip -->
    <div class="bg-navy-dark text-white px-6 md:px-12 lg:px-20 pt-24 md:pt-32 pb-16 md:pb-20">
      <div class="text-[12px] uppercase tracking-[0.18em] text-white/70 font-semibold mb-5">
        Our Portfolio
      </div>
      <div class="grid grid-cols-12 gap-x-8 gap-y-6">
        <h1
          class="col-span-12 lg:col-span-8 font-display text-[40px] sm:text-[52px] md:text-[64px] lg:text-[76px] font-extrabold leading-[1.06] tracking-[-0.02em] text-white"
        >
          {{ activeIndustry === 'all' ? 'A family of enterprises, one household.' : `${activeIndustryLabel}.` }}
        </h1>
        <p
          class="col-span-12 lg:col-span-4 lg:col-start-9 text-[16px] md:text-[17px] leading-[1.65] text-white/80 self-end max-w-[44ch]"
        >
          A diversified family of businesses operating across six industries and four continents.
        </p>
      </div>
    </div>

    <!-- Filter bar -->
    <div class="border-b border-line bg-white sticky top-[60px] md:top-[68px] z-20">
      <div class="px-6 md:px-12 lg:px-20 -mx-0 overflow-x-auto">
        <div class="flex items-center gap-x-6 py-4 whitespace-nowrap">
          <span class="text-[12px] text-mist hidden md:inline">Filter:</span>
          <button
            v-for="ind in filterChips"
            :key="ind.slug"
            type="button"
            :class="['filter-chip', { 'is-active': activeIndustry === ind.slug }]"
            @click="setFilter(ind.slug)"
          >
            {{ ind.short }}
          </button>
        </div>
      </div>
    </div>

    <div class="px-6 md:px-12 lg:px-20 pt-12 md:pt-16 pb-24 md:pb-28">
      <!-- Count line -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-10 md:mb-12 text-[14px] text-mist">
        <div>
          <span class="text-navy-dark font-semibold">{{ filtered.length }}</span>
          published {{ filtered.length === 1 ? 'profile' : 'profiles' }}
        </div>
        <button
          v-if="activeIndustry !== 'all'"
          class="text-navy font-semibold hover:text-navy-dark transition-colors"
          @click="setFilter('all')"
        >
          Clear filter ✕
        </button>
      </div>

      <!-- Card grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <article
          v-for="(sub, i) in filtered"
          :key="sub.id"
          :class="['brand-card reveal-on-view group', { 'is-flagship': sub.flagship }]"
          :style="{ '--delay': `${0.05 + Math.min(i, 14) * 0.04}s` }"
        >
          <div class="card-top">
            <div class="monogram font-display font-bold">{{ sub.monogram }}</div>
            <span
              v-if="sub.flagship"
              class="flagship-tag"
            >
              Flagship
            </span>
          </div>

          <div class="card-body">
            <div class="text-[12px] uppercase tracking-[0.14em] text-navy font-semibold mb-3">
              {{ industryLabel(sub.industry) }}
            </div>

            <h2 class="font-display text-[22px] md:text-[24px] font-bold leading-[1.2] tracking-[-0.01em] text-navy-dark group-hover:text-navy transition-colors duration-300">
              {{ sub.name }}
            </h2>

            <p class="card-desc text-[14px] md:text-[15px] leading-[1.6] text-slate mt-3">
              {{ sub.description }}
            </p>

            <div class="card-meta mt-5 flex items-center gap-3 text-[13px] text-mist">
              <span>Est. {{ sub.founded }}</span>
              <span class="text-mist/40">·</span>
              <span>{{ sub.location }}</span>
            </div>

            <div class="mt-6 pt-5 border-t border-line flex items-center justify-between gap-4">
              <RouterLink
                :to="`/portfolio/brand/${sub.id}`"
                class="card-cta"
              >
                <span>Learn more</span>
                <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </RouterLink>

              <a
                v-if="sub.website"
                :href="sub.website"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[13px] text-mist hover:text-navy transition-colors"
              >
                Visit ↗
              </a>
            </div>
          </div>
        </article>
      </div>

      <div v-if="filtered.length === 0" class="mt-12 py-16 border border-line text-center">
        <p class="font-display text-[24px] font-bold text-navy-dark">
          No brands in this sector yet.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes rise-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}

.reveal-on-view {
  opacity: 0;
  transform: translateY(14px);
}

.is-visible .reveal-on-view {
  animation: rise-in 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
  animation-delay: var(--delay, 0s);
}

.filter-chip {
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: var(--slate);
  padding: 0.5rem 0;
  background: none;
  border: none;
  cursor: pointer;
  position: relative;
  transition: color 0.3s;
}

.filter-chip::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -4px;
  height: 2px;
  background: var(--navy);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.filter-chip:hover { color: var(--navy-dark); }
.filter-chip.is-active { color: var(--navy); font-weight: 600; }
.filter-chip:hover::after,
.filter-chip.is-active::after { transform: scaleX(1); }

.brand-card {
  display: flex;
  flex-direction: column;
  background: #FFFFFF;
  border: 1px solid var(--line);
  text-decoration: none;
  transition: all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.brand-card:hover {
  border-color: var(--navy);
  transform: translateY(-2px);
  box-shadow: 0 18px 40px -20px rgba(8, 26, 54, 0.18);
}

.brand-card.is-flagship {
  background: linear-gradient(180deg, rgba(14, 42, 82, 0.05) 0%, #FFFFFF 50%);
  border-color: rgba(14, 42, 82, 0.25);
}

.card-top {
  padding: 1.5rem 1.5rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.monogram {
  font-size: 56px;
  line-height: 1;
  color: var(--navy);
  letter-spacing: -0.03em;
}

.flagship-tag {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-weight: 600;
  color: var(--navy);
  background: rgba(14, 42, 82, 0.1);
  padding: 0.25rem 0.6rem;
  border-radius: 2px;
}

.card-body {
  padding: 1rem 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: var(--navy);
  text-decoration: none;
  transition: color 0.3s;
}

.card-cta:hover { color: var(--navy-dark); }
</style>
