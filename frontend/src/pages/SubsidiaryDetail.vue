<script setup lang="ts">
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import {
  getSubsidiaryById,
  getSubsidiaryDetail,
  industryLabel,
} from '../data/portfolio';

const route = useRoute();

const subsidiaryId = computed(() => String(route.params.id ?? ''));
const subsidiary = computed(() => getSubsidiaryById(subsidiaryId.value));
const detail = computed(() => getSubsidiaryDetail(subsidiaryId.value));
const notFound = computed(() => !subsidiary.value);

const sectionRef = ref<HTMLElement | null>(null);
const inView = ref(false);
let observer: IntersectionObserver | null = null;

function attachObserver() {
  observer?.disconnect();
  inView.value = false;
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
    { threshold: 0.04 },
  );
  observer.observe(sectionRef.value);
}

onMounted(attachObserver);
onBeforeUnmount(() => observer?.disconnect());
watch(subsidiaryId, () => attachObserver());
</script>

<template>
  <section
    ref="sectionRef"
    :class="['subsidiary-detail bg-white', { 'is-visible': inView }]"
  >
    <!-- Not found state -->
    <div v-if="notFound" class="px-6 md:px-12 lg:px-20 py-32 text-center">
      <p class="text-[12px] uppercase tracking-[0.18em] text-mist font-semibold mb-4">
        Portfolio
      </p>
      <h1 class="font-display text-[40px] md:text-[56px] font-extrabold text-navy-dark mb-4">
        Subsidiary not found.
      </h1>
      <p class="text-slate max-w-[44ch] mx-auto mb-8">
        The subsidiary you are looking for is not part of the published portfolio. Please return to
        the full list.
      </p>
      <RouterLink
        to="/portfolio"
        class="inline-flex items-center gap-2 text-navy font-semibold hover:text-navy-dark transition-colors"
      >
        <span>← Back to portfolio</span>
      </RouterLink>
    </div>

    <template v-else-if="subsidiary">
      <!-- Hero -->
      <div class="bg-navy-dark text-white px-6 md:px-12 lg:px-20 pt-24 md:pt-32 pb-16 md:pb-20">
        <RouterLink
          to="/portfolio"
          class="inline-flex items-center gap-2 text-[13px] text-white/70 hover:text-white transition-colors mb-8"
        >
          <span>← Portfolio</span>
        </RouterLink>

        <div class="grid grid-cols-12 gap-x-8 gap-y-6">
          <div class="col-span-12 lg:col-span-8">
            <div class="text-[12px] uppercase tracking-[0.18em] text-white/70 font-semibold mb-5">
              {{ industryLabel(subsidiary.industry) }}
              <span v-if="subsidiary.flagship" class="ml-3 text-white/90">· Flagship</span>
            </div>
            <h1
              class="font-display text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] font-extrabold leading-[1.06] tracking-[-0.02em] text-white"
            >
              {{ subsidiary.name }}
            </h1>
            <p
              v-if="detail?.tagline"
              class="mt-6 max-w-[52ch] text-[18px] md:text-[20px] leading-[1.55] text-white/85"
            >
              {{ detail.tagline }}
            </p>
          </div>

          <div
            class="col-span-12 lg:col-span-4 lg:col-start-9 flex flex-col gap-3 self-end text-[14px] text-white/75"
          >
            <div class="flex items-center gap-3">
              <span class="uppercase tracking-[0.14em] text-white/55">Established</span>
              <span class="text-white">{{ subsidiary.founded }}</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="uppercase tracking-[0.14em] text-white/55">Location</span>
              <span class="text-white">{{ subsidiary.location }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- No detail available state -->
      <div
        v-if="!detail"
        class="px-6 md:px-12 lg:px-20 py-24 md:py-28 max-w-3xl"
      >
        <p
          class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-5"
          style="--delay: 0.05s"
        >
          Profile
        </p>
        <h2
          class="reveal-on-view font-display text-[32px] md:text-[40px] font-extrabold text-navy-dark mb-6"
          style="--delay: 0.12s"
        >
          A fuller profile is coming soon.
        </h2>
        <p class="reveal-on-view text-[16px] leading-[1.7] text-slate" style="--delay: 0.2s">
          {{ subsidiary.description }}
        </p>
        <RouterLink
          to="/portfolio"
          class="reveal-on-view inline-flex items-center gap-2 mt-10 text-navy font-semibold hover:text-navy-dark transition-colors"
          style="--delay: 0.28s"
        >
          <span>← Back to portfolio</span>
        </RouterLink>
      </div>

      <template v-else>
        <!-- Company overview -->
        <div class="px-6 md:px-12 lg:px-20 pt-20 md:pt-24 pb-12 md:pb-16">
          <div class="grid grid-cols-12 gap-x-8 gap-y-6">
            <div class="col-span-12 lg:col-span-3">
              <p
                class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold"
                style="--delay: 0.05s"
              >
                Company Overview
              </p>
            </div>
            <div class="col-span-12 lg:col-span-8 lg:col-start-5">
              <p
                class="reveal-on-view font-display text-[24px] md:text-[28px] leading-[1.4] tracking-[-0.01em] text-navy-dark"
                style="--delay: 0.12s"
              >
                {{ detail.companyOverview }}
              </p>
            </div>
          </div>
        </div>

        <!-- Academy overview -->
        <div
          v-if="detail.academyOverview"
          class="px-6 md:px-12 lg:px-20 py-16 md:py-20 border-t border-line"
        >
          <div class="grid grid-cols-12 gap-x-8 gap-y-10">
            <div class="col-span-12 lg:col-span-4">
              <p
                class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-4"
                style="--delay: 0.05s"
              >
                About {{ subsidiary.name }}
              </p>
              <p
                class="reveal-on-view font-display text-[24px] md:text-[30px] leading-[1.25] tracking-[-0.01em] text-navy-dark"
                style="--delay: 0.12s"
              >
                {{ detail.academyOverview.intro }}
              </p>
            </div>

            <dl
              class="col-span-12 lg:col-span-7 lg:col-start-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8"
            >
              <div class="reveal-on-view" style="--delay: 0.2s">
                <dt class="text-[12px] uppercase tracking-[0.14em] text-navy font-semibold mb-2">
                  Training Structure
                </dt>
                <dd class="text-[15px] leading-[1.65] text-slate">
                  {{ detail.academyOverview.trainingStructure }}
                </dd>
              </div>
              <div class="reveal-on-view" style="--delay: 0.28s">
                <dt class="text-[12px] uppercase tracking-[0.14em] text-navy font-semibold mb-2">
                  Industries Expertise
                </dt>
                <dd class="text-[15px] leading-[1.65] text-slate">
                  {{ detail.academyOverview.industriesExpertise }}
                </dd>
              </div>
              <div class="reveal-on-view" style="--delay: 0.36s">
                <dt class="text-[12px] uppercase tracking-[0.14em] text-navy font-semibold mb-2">
                  Certification & Credibility
                </dt>
                <dd class="text-[15px] leading-[1.65] text-slate">
                  {{ detail.academyOverview.certification }}
                </dd>
              </div>
              <div class="reveal-on-view" style="--delay: 0.44s">
                <dt class="text-[12px] uppercase tracking-[0.14em] text-navy font-semibold mb-2">
                  Collaborators
                </dt>
                <dd class="text-[15px] leading-[1.65] text-slate">
                  {{ detail.academyOverview.collaborators }}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <!-- Training contents (overview list) -->
        <div
          v-if="detail.trainingContents && detail.trainingContents.length > 0"
          class="px-6 md:px-12 lg:px-20 py-16 md:py-20 border-t border-line bg-[#FAFAF7]"
        >
          <div class="grid grid-cols-12 gap-x-8 gap-y-8">
            <div class="col-span-12 lg:col-span-4">
              <p
                class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-4"
                style="--delay: 0.05s"
              >
                Training Contents
              </p>
              <h2
                class="reveal-on-view font-display text-[28px] md:text-[36px] font-extrabold leading-[1.15] tracking-[-0.01em] text-navy-dark"
                style="--delay: 0.12s"
              >
                Specialized tracks across leadership, entrepreneurship and impact.
              </h2>
            </div>
            <ol class="col-span-12 lg:col-span-7 lg:col-start-6 flex flex-col">
              <li
                v-for="(track, i) in detail.trainingContents"
                :key="track"
                class="reveal-on-view track-row"
                :style="{ '--delay': `${0.18 + i * 0.05}s` }"
              >
                <span class="track-row__num">{{ String(i + 1).padStart(2, '0') }}</span>
                <span class="track-row__name">{{ track }}</span>
              </li>
            </ol>
          </div>
        </div>

        <!-- Certificate tracks -->
        <div
          v-if="detail.certificateTracks && detail.certificateTracks.length > 0"
          class="px-6 md:px-12 lg:px-20 py-20 md:py-24 border-t border-line"
        >
          <div class="mb-16 md:mb-20 grid grid-cols-12 gap-x-8 gap-y-6">
            <div class="col-span-12 lg:col-span-8">
              <p
                class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-5"
                style="--delay: 0.05s"
              >
                Certificate Tracks
              </p>
              <h2
                class="reveal-on-view font-display text-[36px] sm:text-[44px] md:text-[52px] font-extrabold leading-[1.08] tracking-[-0.02em] text-navy-dark"
                style="--delay: 0.12s"
              >
                Five tracks. One purpose.
              </h2>
            </div>
          </div>

          <div class="flex flex-col gap-16 md:gap-20">
            <article
              v-for="(track, i) in detail.certificateTracks"
              :key="track.name"
              :class="['track reveal-on-view', { 'is-flagship': i === 0 }]"
              :style="{ '--delay': `${0.05 + Math.min(i, 4) * 0.04}s` }"
            >
              <div class="grid grid-cols-12 gap-x-8 gap-y-8">
                <div class="col-span-12 lg:col-span-4">
                  <div class="track__num font-display">
                    {{ String(i + 1).padStart(2, '0') }}
                  </div>
                  <h3
                    class="font-display text-[24px] md:text-[28px] font-bold leading-[1.2] tracking-[-0.01em] text-navy-dark mt-4"
                  >
                    {{ track.name }}
                  </h3>
                  <p class="mt-4 text-[15px] leading-[1.65] text-slate">{{ track.purpose }}</p>
                </div>

                <div class="col-span-12 lg:col-span-3 lg:col-start-6">
                  <dl class="flex flex-col gap-5">
                    <div>
                      <dt class="text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-1.5">
                        Audience
                      </dt>
                      <dd class="text-[14px] leading-[1.6] text-slate">{{ track.audience }}</dd>
                    </div>
                    <div>
                      <dt class="text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-1.5">
                        Duration
                      </dt>
                      <dd class="text-[14px] leading-[1.6] text-slate">{{ track.duration }}</dd>
                    </div>
                    <div>
                      <dt class="text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-1.5">
                        Levels
                      </dt>
                      <dd class="text-[14px] leading-[1.6] text-slate">{{ track.levels }}</dd>
                    </div>
                    <div>
                      <dt class="text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-1.5">
                        Delivery
                      </dt>
                      <dd class="text-[14px] leading-[1.6] text-slate">{{ track.modes }}</dd>
                    </div>
                  </dl>
                </div>

                <div class="col-span-12 lg:col-span-4 lg:col-start-9">
                  <div
                    v-if="track.modules && track.modules.length > 0"
                    class="track__list"
                  >
                    <div class="text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-3">
                      Modules
                    </div>
                    <ol class="flex flex-col">
                      <li
                        v-for="(mod, idx) in track.modules"
                        :key="mod"
                        class="track__list-item"
                      >
                        <span class="track__list-num">{{ String(idx + 1).padStart(2, '0') }}</span>
                        <span class="text-[14px] leading-[1.55] text-navy-dark">{{ mod }}</span>
                      </li>
                    </ol>
                  </div>
                  <div
                    v-else-if="track.courses && track.courses.length > 0"
                    class="track__list"
                  >
                    <div class="text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-3">
                      Courses
                    </div>
                    <ul class="flex flex-col">
                      <li
                        v-for="course in track.courses"
                        :key="course"
                        class="track__list-item"
                      >
                        <span class="track__bullet" aria-hidden="true">·</span>
                        <span class="text-[14px] leading-[1.55] text-navy-dark">{{ course }}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Closing CTA -->
        <div class="px-6 md:px-12 lg:px-20 py-20 md:py-24 border-t border-line bg-navy-dark text-white">
          <div class="grid grid-cols-12 gap-x-8 gap-y-8">
            <div class="col-span-12 lg:col-span-8">
              <p class="text-[12px] uppercase tracking-[0.18em] text-white/60 font-semibold mb-5">
                Partner with us
              </p>
              <h2 class="font-display text-[32px] md:text-[44px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
                Bring dignity-centred learning to your team or community.
              </h2>
            </div>
            <div class="col-span-12 lg:col-span-4 flex items-end">
              <div class="flex flex-col sm:flex-row gap-4 lg:justify-end w-full">
                <RouterLink
                  to="/contact"
                  class="inline-flex items-center justify-center gap-2 bg-white text-navy-dark font-semibold text-[15px] px-6 py-3 hover:bg-white/90 transition-colors"
                >
                  Contact the Academy
                </RouterLink>
                <RouterLink
                  to="/portfolio"
                  class="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-semibold text-[15px] px-6 py-3 hover:border-white transition-colors"
                >
                  ← Back to portfolio
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </template>
    </template>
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

@media (prefers-reduced-motion: reduce) {
  .reveal-on-view {
    opacity: 1;
    transform: none;
    animation: none !important;
  }
}

.track {
  padding-top: 2rem;
  border-top: 1px solid var(--line);
}

.track:first-of-type {
  padding-top: 0;
  border-top: 0;
}

.track__num {
  font-size: 14px;
  font-weight: 600;
  color: var(--navy);
  letter-spacing: 0.02em;
}

.track.is-flagship .track__num {
  font-size: 56px;
  line-height: 1;
  letter-spacing: -0.03em;
}

.track__list-item {
  display: flex;
  gap: 0.75rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--line);
}

.track__list-item:last-child {
  border-bottom: 0;
}

.track__list-num {
  font-family: 'Manrope', sans-serif;
  font-size: 12px;
  font-weight: 600;
  color: var(--navy);
  min-width: 1.5rem;
  padding-top: 2px;
}

.track__bullet {
  color: var(--navy);
  font-weight: 700;
  min-width: 1rem;
}

.track-row {
  display: flex;
  align-items: baseline;
  gap: 1.25rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--line);
}

.track-row:last-child {
  border-bottom: 0;
}

.track-row__num {
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: var(--navy);
  letter-spacing: 0.04em;
  min-width: 2.25rem;
}

.track-row__name {
  font-family: var(--font-display, 'Fraunces', serif);
  font-size: 18px;
  font-weight: 600;
  color: var(--navy-dark);
  letter-spacing: -0.005em;
}
</style>
