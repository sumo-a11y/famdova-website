<script setup lang="ts">
import logoUrl from '../assets/logo.jpeg';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const columns: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Mission & values', href: '/mission' },
      { label: 'Leadership', href: '/leadership' },
      { label: 'Press & media', href: '/press' },
    ],
  },
  {
    title: 'Investors',
    links: [
      { label: 'Investor relations', href: '/investors' },
      { label: 'Annual report', href: '/investors/annual-report' },
      { label: 'Governance', href: '/investors/governance' },
      { label: 'ESG', href: '/investors/esg' },
    ],
  },
  {
    title: 'Careers',
    links: [
      { label: 'Open roles', href: '/careers' },
      { label: 'Internships', href: '/careers/internships' },
      { label: 'Apprenticeships', href: '/careers/apprenticeships' },
      { label: 'Culture', href: '/careers/culture' },
    ],
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'All subsidiaries', href: '/portfolio' },
      { label: 'Industries', href: '/portfolio/industries' },
      { label: 'News & press', href: '/news' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

const legalLinks: FooterLink[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Accessibility', href: '/accessibility' },
];

const year = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer bg-navy-dark text-white relative">
    <div class="px-6 md:px-12 lg:px-20 pt-20 md:pt-24 pb-10">
      <!-- Top: brand + links -->
      <div class="grid grid-cols-12 gap-x-8 gap-y-14">
        <!-- Brand block -->
        <div class="col-span-12 lg:col-span-4">
          <RouterLink to="/" class="brand group inline-flex items-center gap-2.5">
            <img :src="logoUrl" alt="" aria-hidden="true" class="brand-logo" />
            <span class="font-display text-[22px] font-bold text-white">FAMDOVA LLC</span>
          </RouterLink>

          <p class="mt-6 max-w-[36ch] text-[15px] md:text-[16px] leading-[1.6] text-white/70">
            A diversified holding company building a world where dignity justifies rights.
          </p>

          <address class="mt-8 not-italic text-[13px] text-white/60 leading-[1.8]">
            <div class="text-white/90 font-semibold">FAMDOVA LLC</div>
            <div>Monrovia, Liberia</div>
            <div>investors@famdova.com</div>
            <div>+231 (0) 770 000 000</div>
          </address>

          <div class="mt-7 flex items-center gap-3">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Famdova on LinkedIn"
              class="social-icon"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Famdova on X"
              class="social-icon"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
              </svg>
            </a>
            <a
              href="https://youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Famdova on YouTube"
              class="social-icon"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Link columns -->
        <div
          v-for="col in columns"
          :key="col.title"
          class="col-span-6 md:col-span-3 lg:col-span-2"
        >
          <div class="footer-col-title">{{ col.title }}</div>
          <ul class="footer-list">
            <li v-for="link in col.links" :key="link.href">
              <RouterLink :to="link.href" class="footer-link">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-16 md:mt-20 border-t border-white/15"></div>

      <div
        class="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13px] text-white/55"
      >
        <div class="flex items-center flex-wrap gap-x-5 gap-y-2">
          <span class="text-white/75">© {{ year }} FAMDOVA LLC. All rights reserved.</span>
        </div>
        <div class="flex items-center flex-wrap gap-x-5 gap-y-1">
          <template v-for="(link, i) in legalLinks" :key="link.href">
            <RouterLink :to="link.href" class="fine-link">{{ link.label }}</RouterLink>
            <span v-if="i < legalLinks.length - 1" class="text-white/25">·</span>
          </template>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.brand-logo {
  width: 22px;
  height: 22px;
  object-fit: contain;
  display: block;
  background: #FFFFFF;
  padding: 2px;
  border-radius: 4px;
}

.footer-col-title {
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: none;
  color: #FFFFFF;
  margin-bottom: 1.25rem;
}

.footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.footer-link {
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.65);
  text-decoration: none;
  transition: color 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.footer-link:hover {
  color: #FFFFFF;
}

.fine-link {
  color: rgba(255, 255, 255, 0.55);
  text-decoration: none;
  transition: color 0.3s;
}

.fine-link:hover {
  color: #FFFFFF;
}

.social-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
  transition: all 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.social-icon svg {
  width: 15px;
  height: 15px;
}

.social-icon:hover {
  background: var(--navy);
  transform: translateY(-1px);
}
</style>
