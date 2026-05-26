<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import PagePlaceholder from '../components/PagePlaceholder.vue';

interface Content {
  headline: string;
  subhead: string;
  description: string;
}

interface KeyFigure {
  value: string;
  suffix?: string;
  label: string;
  caption: string;
}

interface DocumentItem {
  id: string;
  title: string;
  date: string;
  status: 'available' | 'coming' | 'on-request';
  format: string;
}

interface DocumentGroup {
  category: string;
  items: DocumentItem[];
}

const route = useRoute();

const subSectionMap: Record<string, Content> = {
  'annual-report': {
    headline: 'The annual',
    subhead: 'report.',
    description: 'Audited financials, segment performance, and a letter from the board. Due to publish in 2026.',
  },
  governance: {
    headline: 'Governance,',
    subhead: 'in practice.',
    description: 'Board composition, committee charters, and the principles guiding decisions across the Famdova family.',
  },
  esg: {
    headline: 'ESG,',
    subhead: 'embedded.',
    description: 'Environmental, social, and governance metrics across the portfolio — measured, reviewed, reported.',
  },
};

const subContent = computed<Content | null>(() => {
  const section = route.params.section as string | undefined;
  if (!section) return null;
  return subSectionMap[section] ?? null;
});

const keyFigures: KeyFigure[] = [
  { value: '$1.2B+', label: 'Assets', caption: 'Under management' },
  { value: '$480M', label: 'Revenue', caption: '2025 consolidated' },
  { value: '21', label: 'Holdings', caption: 'Subsidiaries operating' },
  { value: '18+', label: 'Years', caption: 'Of compounding work' },
  { value: '12,000+', label: 'People', caption: 'Across the family' },
];

const documentGroups: DocumentGroup[] = [
  {
    category: 'Annual reports',
    items: [
      { id: 'ar-26', title: '2026 Annual Report', date: 'Q3 2026', status: 'coming', format: 'PDF' },
      { id: 'ar-25', title: '2025 Annual Report', date: 'Published Q2 2026', status: 'on-request', format: 'PDF' },
      { id: 'ar-24', title: '2024 Annual Report', date: 'Published Q2 2025', status: 'on-request', format: 'PDF' },
    ],
  },
  {
    category: 'Quarterly summaries',
    items: [
      { id: 'q1-26', title: 'Q1 2026 Summary', date: 'Q2 2026', status: 'coming', format: 'PDF' },
      { id: 'q4-25', title: 'Q4 2025 Summary', date: 'Published Q1 2026', status: 'on-request', format: 'PDF' },
    ],
  },
  {
    category: 'Governance',
    items: [
      { id: 'articles', title: 'Articles of Organisation', date: 'Last revised 2024', status: 'on-request', format: 'PDF' },
      { id: 'board-charter', title: 'Board Charter', date: 'Last revised 2025', status: 'on-request', format: 'PDF' },
      { id: 'code', title: 'Code of Conduct', date: 'Last revised 2025', status: 'on-request', format: 'PDF' },
      { id: 'coi', title: 'Conflicts of Interest Policy', date: 'Last revised 2025', status: 'on-request', format: 'PDF' },
    ],
  },
  {
    category: 'ESG',
    items: [
      { id: 'esg-25', title: '2025 ESG Report', date: 'Published Q2 2026', status: 'on-request', format: 'PDF' },
      { id: 'esg-framework', title: 'ESG Framework Brief', date: '2025', status: 'on-request', format: 'PDF' },
    ],
  },
];

function statusLabel(status: DocumentItem['status']): string {
  switch (status) {
    case 'available': return 'Available';
    case 'coming': return 'Coming';
    case 'on-request': return 'On request';
  }
}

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
  <PagePlaceholder
    v-if="subContent"
    num="03"
    category="For Investors"
    :headline="subContent.headline"
    :subhead="subContent.subhead"
    :description="subContent.description"
  />

  <section
    v-else
    ref="sectionRef"
    :class="['investors-page bg-white', { 'is-visible': inView }]"
  >
    <!-- Hero strip -->
    <div class="bg-navy-dark text-white px-6 md:px-12 lg:px-20 pt-24 md:pt-32 pb-16 md:pb-20">
      <div class="text-[12px] uppercase tracking-[0.18em] text-white/70 font-semibold mb-5">
        Investor Relations
      </div>
      <div class="grid grid-cols-12 gap-x-8 gap-y-6">
        <h1
          class="col-span-12 lg:col-span-8 font-display text-[40px] sm:text-[52px] md:text-[64px] lg:text-[76px] font-extrabold leading-[1.06] tracking-[-0.02em] text-white"
        >
          Purpose, in record.
        </h1>
        <p
          class="col-span-12 lg:col-span-4 lg:col-start-9 text-[16px] md:text-[17px] leading-[1.65] text-white/80 self-end max-w-[44ch]"
        >
          We hold our work to two standards: the rigour of the audit, and the patience of the long
          view. Below — the figures, the filings, and the people behind them.
        </p>
      </div>
    </div>

    <!-- Key figures -->
    <div class="bg-white px-6 md:px-12 lg:px-20 py-16 md:py-20">
      <div class="text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-10">
        By the figures · 2025 consolidated
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10">
        <div v-for="fig in keyFigures" :key="fig.label" class="stat-fig">
          <div
            class="font-display font-extrabold text-navy-dark text-[36px] md:text-[44px] lg:text-[52px] leading-[1] tracking-[-0.025em]"
          >
            {{ fig.value }}
          </div>
          <div class="mt-3 text-[15px] md:text-[16px] font-semibold text-navy-dark">{{ fig.label }}</div>
          <div class="mt-1 text-[13px] text-mist">{{ fig.caption }}</div>
        </div>
      </div>
    </div>

    <!-- Chairman's letter -->
    <div class="bg-cloud px-6 md:px-12 lg:px-20 py-20 md:py-24">
      <div class="grid grid-cols-12 gap-x-10 gap-y-10">
        <div class="col-span-12 lg:col-span-4">
          <div class="text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-6">
            A letter from the Chairman
          </div>
          <div class="w-24 h-24 bg-navy text-white rounded-full flex items-center justify-center mb-6">
            <span class="font-display text-[28px] font-bold">JKB</span>
          </div>
          <div class="font-display text-[20px] md:text-[22px] font-bold text-navy-dark leading-tight">
            Josephus Komen Bartuah
          </div>
          <div class="mt-1 text-[13px] text-mist">Founder &amp; Chairman</div>
          <div class="text-[13px] text-mist">2026 Annual Letter</div>
        </div>

        <div class="col-span-12 lg:col-span-8 lg:pl-8 lg:border-l lg:border-line">
          <blockquote
            class="font-display text-[24px] sm:text-[30px] md:text-[36px] lg:text-[40px] font-semibold leading-[1.3] tracking-[-0.015em] text-navy-dark"
          >
            "We do not separate purpose from performance. The discipline that builds wealth is
            the same discipline that builds trust —
            <span class="text-navy">patiently, audibly, in record.</span>"
          </blockquote>
          <RouterLink
            to="/investors/annual-report"
            class="group inline-flex items-center gap-2.5 mt-10 text-navy font-semibold text-[15px] hover:text-navy-dark transition-colors duration-300"
          >
            <span>Read the full letter</span>
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Document index -->
    <div class="px-6 md:px-12 lg:px-20 py-20 md:py-24">
      <div class="text-[12px] uppercase tracking-[0.18em] text-navy font-semibold mb-5">
        Filings &amp; Documents
      </div>
      <h2 class="font-display text-[32px] md:text-[44px] lg:text-[52px] font-extrabold leading-[1.08] tracking-[-0.02em] text-navy-dark mb-12">
        The complete record.
      </h2>

      <div class="space-y-12 md:space-y-14">
        <div v-for="group in documentGroups" :key="group.category">
          <div class="text-[14px] uppercase tracking-[0.14em] text-navy-dark font-semibold mb-4">
            {{ group.category }}
          </div>
          <ul class="border-t border-line">
            <li v-for="item in group.items" :key="item.id" class="doc-row border-b border-line">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-6 py-5 md:py-6">
                <div class="flex-1 min-w-0">
                  <div class="font-display text-[18px] md:text-[20px] font-semibold text-navy-dark">
                    {{ item.title }}
                  </div>
                  <div class="mt-1 text-[13px] text-mist">{{ item.date }}</div>
                </div>
                <div class="flex items-center gap-4 md:gap-6">
                  <span class="text-[12px] text-mist font-medium">{{ item.format }}</span>
                  <span
                    :class="[
                      'doc-status text-[12px] font-semibold px-2.5 py-1 rounded-sm',
                      item.status === 'available'
                        ? 'text-white bg-navy'
                        : item.status === 'coming'
                        ? 'text-mist bg-line'
                        : 'text-navy bg-navy/10',
                    ]"
                  >
                    {{ statusLabel(item.status) }}
                  </span>
                  <RouterLink
                    to="/contact"
                    class="hidden md:inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy hover:text-navy-dark transition-colors"
                  >
                    <span>Request</span>
                    <span>→</span>
                  </RouterLink>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <p class="mt-10 text-[13px] text-mist">
        Documents are released under standard NDA. Contact Investor Relations to request access.
      </p>
    </div>

    <!-- Leadership / IR contact -->
    <div class="bg-navy-dark text-white px-6 md:px-12 lg:px-20 py-20 md:py-24">
      <div class="grid grid-cols-12 gap-x-10 gap-y-10">
        <div class="col-span-12 lg:col-span-7">
          <div class="text-[12px] uppercase tracking-[0.18em] text-white/70 font-semibold mb-5">
            Investor Relations
          </div>
          <h2 class="font-display text-[36px] md:text-[48px] lg:text-[58px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">
            Speak with our IR team.
          </h2>
          <p class="mt-6 max-w-[52ch] text-[16px] md:text-[17px] leading-[1.65] text-white/75">
            For document requests, briefings, due-diligence enquiries, or quarterly updates — our
            Investor Relations team is the first door. We reply within two business days.
          </p>
          <RouterLink to="/contact" class="header-cta mt-10">
            Write to Investor Relations
          </RouterLink>
        </div>

        <div class="col-span-12 lg:col-span-5 lg:pl-10 lg:border-l lg:border-white/15">
          <dl class="grid grid-cols-1 gap-y-7">
            <div>
              <dt class="text-[12px] uppercase tracking-[0.18em] text-white/55 font-semibold mb-2">Email</dt>
              <dd><a href="mailto:investors@famdova.com" class="font-display text-[20px] md:text-[22px] font-semibold text-white hover:text-white/80 transition-colors">investors@famdova.com</a></dd>
            </div>
            <div>
              <dt class="text-[12px] uppercase tracking-[0.18em] text-white/55 font-semibold mb-2">Telephone</dt>
              <dd class="font-display text-[20px] md:text-[22px] font-semibold text-white">+231 (0) 770 000 000</dd>
            </div>
            <div>
              <dt class="text-[12px] uppercase tracking-[0.18em] text-white/55 font-semibold mb-2">Office</dt>
              <dd class="font-display text-[18px] md:text-[20px] font-semibold text-white leading-[1.5]">
                Famdova LLC · Investor Relations<br />
                Monrovia, Liberia
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.doc-row {
  transition: background 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.doc-row:hover {
  background: var(--cloud);
}

.stat-fig {
  font-feature-settings: 'tnum' 1, 'lnum' 1;
}

.header-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.5rem;
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 600;
  background: #FFFFFF;
  color: var(--navy-dark);
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.header-cta:hover {
  background: var(--navy);
  color: #FFFFFF;
}
</style>
