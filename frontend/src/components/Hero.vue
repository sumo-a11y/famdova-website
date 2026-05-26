<script setup lang="ts">
import heroImage from '../assets/image01.jpeg'
</script>

<template>
  <section class="hero relative bg-navy text-white overflow-hidden">
    <img
      :src="heroImage"
      alt=""
      aria-hidden="true"
      class="absolute inset-0 w-full h-full object-cover"
    />
    <div class="absolute inset-0 hero-overlay" aria-hidden="true"></div>

    <!-- Content -->
    <div class="relative z-10 px-6 md:px-12 lg:px-20 pt-28 md:pt-36 pb-20 md:pb-28 min-h-[600px] md:min-h-[640px] lg:min-h-[720px] flex flex-col justify-end">
      <div class="max-w-4xl">
        <div
          class="reveal inline-flex items-center gap-4 mb-8 uppercase tracking-[0.16em] text-white font-bold text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px]"
          style="animation-delay: 0.05s"
        >
          <span class="inline-block w-10 md:w-14 h-px bg-white/70"></span>
          <span>FAMDOVA LLC</span>
        </div>

        <h1
          class="reveal font-display text-[44px] sm:text-[60px] md:text-[78px] lg:text-[92px] leading-[1.02] tracking-[-0.02em] text-white font-extrabold"
          style="animation-delay: 0.2s"
        >
          We want to see a world<br />
          where dignity justifies rights!
        </h1>

        <p
          class="reveal mt-7 max-w-[58ch] text-[16px] md:text-[18px] leading-[1.6] text-white/85"
          style="animation-delay: 0.4s"
        >
          Famdova is a diversified holding company headquartered in Liberia, stewarding a family of
          twenty-one enterprises across finance, technology, infrastructure, and community impact.
          Long-horizon capital, transparent governance, dignified work.
        </p>

        <div
          class="reveal mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
          style="animation-delay: 0.55s"
        >
          <RouterLink to="/contact" class="cta-primary group">
            <span>Become a partner</span>
            <svg class="cta-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </RouterLink>
          <RouterLink to="/portfolio" class="cta-ghost group">
            <span>Explore our portfolio</span>
            <svg class="cta-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-overlay {
  background:
    linear-gradient(180deg, rgba(8, 26, 54, 0.55) 0%, rgba(8, 26, 54, 0.92) 100%),
    radial-gradient(ellipse at 20% 30%, rgba(255, 255, 255, 0.06) 0%, transparent 60%);
}

.cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 1rem 1.65rem;
  font-family: 'Manrope', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.005em;
  background: #FFFFFF;
  color: var(--navy-dark);
  border: 1px solid #FFFFFF;
  text-decoration: none;
  transition: all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.cta-primary:hover {
  background: var(--navy);
  color: #FFFFFF;
  border-color: #FFFFFF;
  transform: translateY(-1px);
}

.cta-ghost {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 1rem 1.65rem;
  font-family: 'Manrope', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.005em;
  background: transparent;
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.5);
  text-decoration: none;
  transition: all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.cta-ghost:hover {
  border-color: #FFFFFF;
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-1px);
}

.cta-arrow {
  width: 1rem;
  height: 1rem;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.cta-primary:hover .cta-arrow,
.cta-ghost:hover .cta-arrow {
  transform: translateX(3px);
}
</style>
