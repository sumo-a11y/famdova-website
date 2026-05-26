<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import logoUrl from '../assets/logo.jpeg';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Investors', href: '/investors' },
  { label: 'Careers', href: '/careers' },
  { label: 'News', href: '/news' },
];

const scrolled = ref(false);
const mobileOpen = ref(false);
const lang = ref<'EN' | 'RU'>('EN');

function setLang(next: 'EN' | 'RU') {
  lang.value = next;
}

const onScroll = () => {
  scrolled.value = window.scrollY > 40;
};

function closeMenu() {
  mobileOpen.value = false;
}

watch(mobileOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
});

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  document.body.style.overflow = '';
});
</script>

<template>
  <header
    :class="[
      'site-header sticky top-0 z-40 transition-all duration-300',
      scrolled ? 'is-scrolled' : '',
    ]"
  >
    <div
      :class="[
        'px-6 md:px-12 lg:px-20 flex items-center justify-between transition-all duration-300',
        scrolled ? 'py-3' : 'py-5',
      ]"
    >
      <!-- Brand lockup -->
      <RouterLink
        to="/"
        class="brand group flex items-center gap-2.5"
        aria-label="Famdova home"
      >
        <img
          :src="logoUrl"
          alt=""
          aria-hidden="true"
          class="brand-logo"
        />
        <span class="font-display text-[18px] md:text-[19px] font-bold tracking-[-0.01em] text-navy-dark">
          FAMDOVA LLC
        </span>
      </RouterLink>

      <!-- Desktop nav -->
      <nav class="hidden lg:flex items-center gap-8" aria-label="Primary">
        <RouterLink
          v-for="link in navLinks"
          :key="link.href"
          :to="link.href"
          class="nav-link"
          active-class="is-active"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <!-- Right side -->
      <div class="flex items-center gap-3 md:gap-4">
        <div
          class="lang-switch hidden md:inline-flex"
          role="group"
          aria-label="Language"
        >
          <button
            type="button"
            class="lang-btn"
            :class="{ 'is-active': lang === 'EN' }"
            :aria-pressed="lang === 'EN'"
            @click="setLang('EN')"
          >
            EN
          </button>
          <span class="lang-divider" aria-hidden="true">|</span>
          <button
            type="button"
            class="lang-btn"
            :class="{ 'is-active': lang === 'RU' }"
            :aria-pressed="lang === 'RU'"
            @click="setLang('RU')"
          >
            RU
          </button>
        </div>

        <RouterLink to="/contact" class="header-cta hidden lg:inline-flex">
          <span>Become a partner</span>
        </RouterLink>

        <button
          class="lg:hidden flex flex-col justify-center gap-[5px] p-2 -mr-2"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="mobileOpen"
          @click="mobileOpen = !mobileOpen"
        >
          <span
            :class="[
              'block w-5 h-px bg-navy-dark transition-transform duration-300',
              mobileOpen ? 'translate-y-[3px] rotate-45' : '',
            ]"
          ></span>
          <span
            :class="[
              'block w-5 h-px bg-navy-dark transition-transform duration-300',
              mobileOpen ? '-translate-y-[3px] -rotate-45' : '',
            ]"
          ></span>
        </button>
      </div>
    </div>

    <!-- Mobile drawer -->
    <Transition name="menu">
      <div
        v-if="mobileOpen"
        class="mobile-menu fixed inset-0 z-50 bg-white flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div class="px-6 py-5 flex items-center justify-between border-b border-line">
          <RouterLink to="/" class="flex items-center gap-2.5" @click="closeMenu">
            <img :src="logoUrl" alt="" aria-hidden="true" class="brand-logo" />
            <span class="font-display text-[18px] font-bold text-navy-dark">FAMDOVA LLC</span>
          </RouterLink>
          <button
            class="p-2 -mr-2"
            aria-label="Close menu"
            @click="closeMenu"
          >
            <svg viewBox="0 0 24 24" class="w-5 h-5 text-navy-dark" fill="none">
              <path
                d="M6 6 L18 18 M6 18 L18 6"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>

        <nav class="flex-1 flex flex-col items-start px-6 py-10 gap-4 overflow-y-auto" aria-label="Mobile primary">
          <RouterLink
            v-for="link in navLinks"
            :key="link.href"
            :to="link.href"
            class="mobile-link font-display text-[36px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-navy-dark hover:text-navy transition-colors duration-300"
            active-class="is-active"
            @click="closeMenu"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <div class="px-6 py-6 border-t border-line">
          <RouterLink
            to="/contact"
            class="header-cta w-full justify-center"
            @click="closeMenu"
          >
            <span>Become a partner</span>
          </RouterLink>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  background: rgba(255, 255, 255, 0.92);
  border-bottom: 1px solid transparent;
}

.brand-logo {
  width: 24px;
  height: 24px;
  object-fit: contain;
  display: block;
  transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.brand:hover .brand-logo {
  transform: scale(1.04);
}

.site-header.is-scrolled {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom-color: var(--line);
  box-shadow: 0 4px 24px -16px rgba(8, 26, 54, 0.22);
}

.nav-link {
  position: relative;
  font-family: 'Manrope', sans-serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.005em;
  color: var(--navy-dark);
  padding: 0.4rem 0;
  text-decoration: none;
  transition: color 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--navy);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.nav-link:hover {
  color: var(--navy-dark);
}

.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
}

.nav-link.is-active {
  color: var(--navy);
  font-weight: 800;
}

.header-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.2rem;
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 600;
  background: var(--navy);
  color: #FFFFFF;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.header-cta:hover {
  background: var(--navy-dark);
}

.lang-switch {
  align-items: center;
  gap: 0.4rem;
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.lang-btn {
  appearance: none;
  background: transparent;
  border: none;
  padding: 0.25rem 0.35rem;
  color: var(--slate, #6b7280);
  cursor: pointer;
  transition: color 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.lang-btn:hover {
  color: var(--navy-dark);
}

.lang-btn.is-active {
  color: var(--navy);
  font-weight: 800;
}

.lang-divider {
  color: rgba(8, 26, 54, 0.25);
}

.mobile-link.is-active {
  color: var(--navy);
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
