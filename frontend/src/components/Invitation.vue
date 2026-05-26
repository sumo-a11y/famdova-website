<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import careersImage from '../assets/image7.jpeg';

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
    { threshold: 0.12 },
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
    :class="['invitation bg-white py-20 md:py-28 lg:py-32', { 'is-visible': inView }]"
  >
    <div class="px-6 md:px-12 lg:px-20">
      <!-- Section header -->
      <div class="grid grid-cols-12 gap-x-8 gap-y-8 mb-16 md:mb-20">
        <div class="col-span-12 lg:col-span-7">
          <div
            class="reveal-on-view text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-5"
            style="--delay: 0.05s"
          >
            Join Famdova
          </div>
          <h2
            class="reveal-on-view font-display text-[36px] sm:text-[44px] md:text-[52px] lg:text-[58px] font-extrabold leading-[1.08] tracking-[-0.02em] text-navy-dark"
            style="--delay: 0.15s"
          >
            Two ways to grow with us.
          </h2>
        </div>
        <div class="col-span-12 lg:col-span-5 flex flex-col justify-end">
          <p
            class="reveal-on-view max-w-[42ch] text-[16px] md:text-[17px] leading-[1.65] text-slate"
            style="--delay: 0.25s"
          >
            Whether you've come to invest in our work or to make our work your own, there's a place
            for you in the Famdova family.
          </p>
        </div>
      </div>

      <!-- Two panels -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Investors panel -->
        <div
          class="reveal-on-view panel bg-navy text-white relative overflow-hidden"
          style="--delay: 0.35s"
        >
          <div class="absolute inset-0 panel-bg" aria-hidden="true"></div>
          <div class="relative p-8 md:p-10 lg:p-12 flex flex-col h-full">
            <div class="text-[12px] uppercase tracking-[0.18em] text-white/70 font-semibold mb-5">
              For investors
            </div>
            <h3
              class="font-display text-[28px] md:text-[34px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.015em] text-white"
            >
              Where purpose meets performance.
            </h3>
            <p class="mt-5 max-w-[44ch] text-[15px] md:text-[16px] leading-[1.65] text-white/80">
              Disciplined capital allocation, transparent governance, and a long-horizon view —
              behind every business in our portfolio.
            </p>
            <div class="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-3 gap-y-3 text-[12px] uppercase tracking-[0.14em] text-white/55 font-medium">
              <span>Annual report</span>
              <span class="text-white/25">·</span>
              <span>Financials</span>
              <span class="text-white/25">·</span>
              <span>Governance</span>
              <span class="text-white/25">·</span>
              <span>ESG</span>
            </div>
            <RouterLink to="/investors" class="cta-light group mt-10 self-start">
              <span>Investor Relations</span>
              <svg class="cta-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </RouterLink>
          </div>
        </div>

        <!-- Careers panel -->
        <div
          class="reveal-on-view panel bg-cloud text-navy-dark relative overflow-hidden"
          style="--delay: 0.5s"
        >
          <div class="careers-image-wrap">
            <img
              :src="careersImage"
              alt="Famdova team engaging with families in the community"
              class="careers-image"
              loading="lazy"
            />
          </div>
          <div class="p-8 md:p-10 lg:p-12 flex flex-col h-full">
            <div class="text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-5">
              For careers
            </div>
            <h3
              class="font-display text-[28px] md:text-[34px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.015em] text-navy-dark"
            >
              Build your craft in a family of enterprises.
            </h3>
            <p class="mt-5 max-w-[44ch] text-[15px] md:text-[16px] leading-[1.65] text-slate">
              Join people working toward a world where dignity justifies rights. Whatever your craft,
              you'll find purpose, belonging, and room to grow.
            </p>
            <div class="mt-10 pt-6 border-t border-line flex flex-wrap items-center gap-x-3 gap-y-3 text-[12px] uppercase tracking-[0.14em] text-mist font-medium">
              <span>Open roles</span>
              <span class="text-mist/40">·</span>
              <span>Internships</span>
              <span class="text-mist/40">·</span>
              <span>Apprenticeships</span>
              <span class="text-mist/40">·</span>
              <span>Fellowships</span>
            </div>
            <RouterLink to="/careers" class="cta-dark group mt-10 self-start">
              <span>Explore Careers</span>
              <svg class="cta-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </RouterLink>
          </div>
        </div>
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

.panel-bg {
  background:
    radial-gradient(ellipse at top right, rgba(63, 108, 166, 0.25), transparent 60%),
    radial-gradient(ellipse at bottom left, rgba(63, 108, 166, 0.15), transparent 60%);
}

.cta-light {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1.5rem;
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 600;
  background: #FFFFFF;
  color: var(--navy-dark);
  text-decoration: none;
  transition: all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.cta-light:hover {
  background: var(--navy-light);
  color: #FFFFFF;
}

.cta-dark {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1.5rem;
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 600;
  background: var(--navy);
  color: #FFFFFF;
  text-decoration: none;
  transition: all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.cta-dark:hover {
  background: var(--navy-dark);
}

.cta-arrow {
  width: 1rem;
  height: 1rem;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.cta-light:hover .cta-arrow,
.cta-dark:hover .cta-arrow {
  transform: translateX(3px);
}

.careers-image-wrap {
  width: 100%;
  height: 220px;
  overflow: hidden;
}

.careers-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.95);
}
</style>
