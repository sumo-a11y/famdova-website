<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import PagePlaceholder from '../components/PagePlaceholder.vue';
import photoFounder from '../assets/team/Josephus Komen Bartuah.jpeg';
import photoSenkro from '../assets/team/Senkro O. Sumo.jpeg';
import photoGonyeyee from '../assets/team/Gonyeyee Bartuah.jpeg';
import photoDarlington from '../assets/team/Dartington F. Doe.jpeg';
import photoCEO from '../assets/team/CEO.jpeg';

const route = useRoute();

const isAbout = computed(() => route.path === '/about');

const placeholderContent = computed(() => {
  if (route.path === '/mission') {
    return {
      headline: 'Mission',
      subhead: '& values.',
      description:
        'Igniting shared values in dignity through alternative actions. Commitment, Inclusivity, Authenticity — what each means in practice across our subsidiaries.',
    };
  }
  return {
    headline: 'Leadership',
    subhead: '& stewardship.',
    description:
      'The board, executive team, and subsidiary leaders entrusted with carrying the dove forward.',
  };
});

interface TeamMember {
  name: string;
  title: string;
  qualifications: string[];
  photo?: string;
}

const team: TeamMember[] = [
  {
    name: 'Josephus Komen Bartuah',
    title: 'Founder/Director',
    photo: photoFounder,
    qualifications: ['Master Degree in Agriculture Engineering'],
  },
  {
    name: 'Senkro Sumo',
    title: 'Board Member',
    photo: photoSenkro,
    qualifications: [
      'Board Member at Famdova LLC since 2020.',
      'Over 25+ years of experience in Agriculture Extension and Livelihood development.',
      "Holds a Bachelor's degree in General Agriculture, Cuttington University.",
    ],
  },
  {
    name: 'Gonyeyee Bartuah',
    title: 'Board Member',
    photo: photoGonyeyee,
    qualifications: ['Board Member at Famdova LLC since 2020.'],
  },
  {
    name: 'Darlington F. Doe',
    title: 'Board Member',
    photo: photoDarlington,
    qualifications: ['Board Member at Famdova LLC since 2020.'],
  },
  {
    name: 'Agnes Kwaloe Johnson',
    title: 'Board Member',
    qualifications: ['Board Member at Famdova LLC since 2020.'],
  },
  {
    name: 'Josephus K. Bartuah',
    title: 'Board Member',
    photo: photoCEO,
    qualifications: ['Board Member at Famdova LLC since 2020.'],
  },
];

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

const services = [
  {
    name: 'Microloan',
    desc: 'For small businesses, farmers and teachers.',
  },
  {
    name: 'Market Linkages',
    desc: 'For farmers, processors and off-takers.',
  },
  {
    name: 'Consulting & Advisory',
    desc: 'For NGOs and SMEs.',
  },
];

</script>

<template>
  <PagePlaceholder
    v-if="!isAbout"
    num="VI"
    category="About Famdova"
    :headline="placeholderContent.headline"
    :subhead="placeholderContent.subhead"
    :description="placeholderContent.description"
  />

  <template v-else>
    <!-- Hero: About on left, Team on right -->
    <section class="about-hero relative overflow-hidden">
      <div class="relative z-10 px-6 md:px-12 lg:px-20 pt-16 md:pt-20 pb-20 md:pb-24">
        <div class="hero-grid">
          <!-- Left: About + What We Stand For + Main Functions stacked -->
          <div class="hero-left">
            <div class="hero-about">
              <div class="hero-about-bg" aria-hidden="true">
                <div class="hero-glow" aria-hidden="true"></div>
                <div class="architectural-bg" aria-hidden="true">
                  <div class="arch-plane arch-plane--front"></div>
                  <div class="arch-plane arch-plane--side"></div>
                  <div class="arch-plane arch-plane--accent"></div>
                  <div class="arch-skyline"></div>
                </div>
              </div>

              <nav class="text-[13px] text-white/60 mb-10 relative z-10" aria-label="Breadcrumb">
                <RouterLink to="/" class="breadcrumb-link">Home</RouterLink>
                <span class="mx-2 text-white/30">·</span>
                <span class="text-white">About</span>
              </nav>
              <h1
                class="font-display text-[46px] sm:text-[60px] md:text-[66px] lg:text-[90px] xl:text-[100px] font-extrabold leading-[0.95] tracking-[-0.025em] text-white"
              >
                About Us
              </h1>

              <p
                class="mt-10 md:mt-14 max-w-[46ch] text-[18px] md:text-[22px] leading-[1.5] font-display font-medium text-white tracking-[-0.005em]"
              >
                Famdova is working to ignite shared values in human dignity through alternative
                actions — delivering inclusive solutions in marketing, housing, energy, healthcare
                and financing.
              </p>

              <RouterLink to="/portfolio" class="discover-link group mt-12 md:mt-16">
                <span>Discover the full potential<br />of our household.</span>
                <svg class="discover-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

            <!-- What We Stand For -->
            <div class="stand-block">
              <svg
                class="stand-graphic hidden md:block"
                viewBox="0 0 600 400"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="xMaxYMid meet"
              >
                <path d="M -40 60 C 200 60, 240 200, 600 200" stroke="rgba(8, 26, 54, 0.09)" stroke-width="1.5" fill="none" />
                <path d="M -40 130 C 200 130, 260 260, 600 260" stroke="rgba(8, 26, 54, 0.07)" stroke-width="1.5" fill="none" />
                <path d="M -40 200 C 200 200, 280 320, 600 320" stroke="rgba(8, 26, 54, 0.06)" stroke-width="1.5" fill="none" />
                <path d="M -40 290 C 200 290, 320 380, 600 380" stroke="rgba(8, 26, 54, 0.05)" stroke-width="1.5" fill="none" />
              </svg>

              <h2 class="block-heading">What We Stand For</h2>

              <div class="pillars-grid">
                <div class="pillar">
                  <div class="pillar-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                      <circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.6" />
                    </svg>
                  </div>
                  <h3 class="pillar-title">Vision</h3>
                  <p class="pillar-body">
                    We want to see a world where dignity justifies rights — where every household,
                    regardless of origin, has standing, opportunity, and a seat at the table.
                  </p>
                </div>

                <div class="pillar">
                  <div class="pillar-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" />
                      <circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="1.6" />
                      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
                    </svg>
                  </div>
                  <h3 class="pillar-title">Mission</h3>
                  <p class="pillar-body">
                    We are working toward igniting shared values in dignity through alternative
                    actions — guided by our tripartite values of Commitment, Inclusivity, and
                    Authenticity.
                  </p>
                </div>
              </div>
            </div>

            <!-- Our Services -->
            <div class="functions-block">
              <h2 class="block-heading">Our Services</h2>
              <p class="block-lede">
                Practical, inclusive offerings that move dignity, opportunity and shared prosperity
                from idea to action.
              </p>

              <ul class="services-list">
                <li
                  v-for="(svc, i) in services"
                  :key="svc.name"
                  class="service-row"
                >
                  <div class="service-num">{{ String(i + 1).padStart(2, '0') }}</div>
                  <div class="service-body">
                    <h3 class="service-name">{{ svc.name }}</h3>
                    <p class="service-desc">{{ svc.desc }}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <!-- Right: Team Management -->
          <aside class="hero-team" aria-labelledby="team-heading">
            <div class="team-label">
              <span class="team-label-dot" aria-hidden="true"></span>
              <span>Team</span>
            </div>
            <h2
              id="team-heading"
              class="font-display text-[36px] sm:text-[48px] md:text-[56px] font-extrabold leading-[1.02] tracking-[-0.02em] mb-8 md:mb-10 team-heading"
            >
              Management
            </h2>

            <div class="team-grid">
              <article
                v-for="member in team"
                :key="member.name"
                class="team-card"
                tabindex="0"
              >
                <div class="team-photo">
                  <img
                    v-if="member.photo"
                    :src="member.photo"
                    :alt="member.name"
                    class="team-photo-img"
                    loading="lazy"
                  />
                  <span v-else class="team-initials" aria-hidden="true">
                    {{ initialsOf(member.name) }}
                  </span>
                </div>
                <div class="team-meta">
                  <h3 class="team-name">{{ member.name }}</h3>
                  <p class="team-title">{{ member.title }}</p>
                </div>
                <div class="team-qual" role="tooltip">
                  <div class="qual-title">Experience<br />and Qualifications:</div>
                  <ul class="qual-list">
                    <li v-for="b in member.qualifications" :key="b">{{ b }}</li>
                  </ul>
                </div>
              </article>
            </div>
          </aside>
        </div>
      </div>
    </section>

  </template>
</template>

<style scoped>
.about-hero {
  background: #FFFFFF;
}

/* Dark navy backdrop that sits behind the About copy only (height = content height,
   so no long blue field below the discover link). Full-bleed to the viewport left edge. */
.hero-about-bg {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background:
    radial-gradient(ellipse at 80% 20%, rgba(63, 108, 166, 0.38) 0%, transparent 55%),
    linear-gradient(180deg, var(--navy-dark) 0%, #061a36 100%);
  overflow: hidden;
  z-index: 0;
}

@media (min-width: 1024px) {
  /* Extend the dark navy backdrop to the viewport's left edge */
  .hero-about-bg {
    left: calc(50% - 50vw);
  }
}

.hero-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 20% 90%, rgba(255, 255, 255, 0.04), transparent 60%);
}

/* Architectural backdrop — angular tower planes with horizontal floor-band detail.
   Visible primarily on lg+ screens where the team grid leaves negative space around it. */
.architectural-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
  opacity: 0.85;
}

.arch-plane {
  position: absolute;
  will-change: transform;
}

/* Front-facing facade: larger, lighter plane suggesting the tower's main face */
.arch-plane--front {
  top: -8%;
  right: 22%;
  width: 30%;
  height: 120%;
  background:
    repeating-linear-gradient(
      0deg,
      transparent 0,
      transparent 30px,
      rgba(255, 255, 255, 0.05) 30px,
      rgba(255, 255, 255, 0.05) 31px
    ),
    linear-gradient(
      180deg,
      rgba(63, 108, 166, 0.32) 0%,
      rgba(14, 42, 82, 0.18) 65%,
      rgba(6, 26, 54, 0.05) 100%
    );
  transform: skewY(-7deg);
  transform-origin: top right;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.04);
}

/* Side facade: smaller, darker plane meeting the front at the tower's corner edge */
.arch-plane--side {
  top: -4%;
  right: 0%;
  width: 22%;
  height: 115%;
  background:
    repeating-linear-gradient(
      0deg,
      transparent 0,
      transparent 28px,
      rgba(255, 255, 255, 0.03) 28px,
      rgba(255, 255, 255, 0.03) 29px
    ),
    linear-gradient(
      180deg,
      rgba(31, 77, 143, 0.22) 0%,
      rgba(8, 26, 54, 0.04) 100%
    );
  transform: skewY(6deg);
  transform-origin: top left;
}

/* Far-right accent: a narrower, deeper-toned mass implying an adjacent tower */
.arch-plane--accent {
  top: 18%;
  right: -8%;
  width: 14%;
  height: 90%;
  background:
    repeating-linear-gradient(
      0deg,
      transparent 0,
      transparent 24px,
      rgba(255, 255, 255, 0.025) 24px,
      rgba(255, 255, 255, 0.025) 25px
    ),
    linear-gradient(180deg, rgba(20, 50, 95, 0.28) 0%, rgba(6, 26, 54, 0.05) 100%);
  transform: skewY(4deg);
}

/* Soft horizon glow at the base where towers meet the navy field */
.arch-skyline {
  position: absolute;
  right: -5%;
  bottom: -10%;
  width: 75%;
  height: 28%;
  background: radial-gradient(
    ellipse at 50% 0%,
    rgba(63, 108, 166, 0.18) 0%,
    transparent 70%
  );
}

/* On small screens the hero stacks; soften the backdrop so it doesn't dominate */
@media (max-width: 1023px) {
  .architectural-bg {
    opacity: 0.5;
  }
  .arch-plane--front {
    right: 8%;
    width: 42%;
  }
  .arch-plane--side {
    right: -4%;
    width: 26%;
  }
}


.breadcrumb-link {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: color 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.breadcrumb-link:hover {
  color: #FFFFFF;
}

/* Hero grid: stacks on mobile, side-by-side on lg+ */
.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  align-items: start;
}

@media (min-width: 1024px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    gap: 4.5rem;
  }
}

/* Left column stacks About, What We Stand For, Main Functions */
.hero-left {
  display: flex;
  flex-direction: column;
}

.hero-about {
  position: relative;
  display: flex;
  flex-direction: column;
  padding-top: 0.5rem;
  padding-bottom: 10rem;
}

@media (min-width: 768px) {
  .hero-about {
    padding-bottom: 14rem;
  }
}

@media (min-width: 1024px) {
  .hero-about {
    padding-bottom: 18rem;
  }
}

@media (min-width: 1024px) {
  .hero-about {
    padding-right: 2rem;
  }
}

/* Bring the actual About content above the backdrop */
.hero-about > nav,
.hero-about > h1,
.hero-about > p,
.hero-about > a {
  position: relative;
  z-index: 1;
}

/* Sub-block: What We Stand For (inside hero left column) */
.stand-block {
  position: relative;
  padding: 2.5rem 0 2.5rem;
}

.block-heading {
  font-family: 'Fraunces', serif;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--navy-dark);
  margin-bottom: 1.5rem;
}

@media (min-width: 768px) {
  .block-heading {
    font-size: 36px;
  }
}

.pillars-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .pillars-grid {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
}

/* Sub-block: Main Functions (inside hero left column) */
.functions-block {
  position: relative;
  padding: 2.5rem 1.5rem;
  background: var(--cloud, #F4F6F9);
  border-radius: 10px;
}

.block-lede {
  font-size: 15px;
  line-height: 1.6;
  color: var(--slate);
  max-width: 56ch;
  margin-bottom: 1.5rem;
}

/* Our Services */
.services-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.service-row {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 1rem;
  align-items: start;
  padding: 1.25rem 0;
  border-top: 1px solid var(--line, #E5E8EE);
}

.service-row:last-child {
  border-bottom: 1px solid var(--line, #E5E8EE);
}

.service-num {
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 700;
  color: var(--navy);
  padding-top: 0.15rem;
}

.service-name {
  font-family: 'Fraunces', serif;
  font-size: 19px;
  font-weight: 700;
  color: var(--navy-dark);
  letter-spacing: -0.005em;
  line-height: 1.2;
}

.service-desc {
  margin-top: 0.3rem;
  font-size: 14px;
  line-height: 1.55;
  color: var(--slate);
}

.discover-link {
  display: inline-flex;
  align-items: flex-end;
  gap: 1rem;
  align-self: flex-start;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.45;
  transition: color 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.discover-link:hover {
  color: #FFFFFF;
}

.discover-arrow {
  width: 1.2rem;
  height: 1.2rem;
  flex-shrink: 0;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.discover-link:hover .discover-arrow {
  transform: translateX(3px);
}

/* Team (inside hero, right side) */
.hero-team {
  display: flex;
  flex-direction: column;
}

.team-label {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--navy);
  font-family: 'Manrope', sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  margin-bottom: 1.25rem;
}

.team-label-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--navy);
}

.team-heading {
  color: var(--navy-dark);
}

/* CSS Grid for the team cards */
.team-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .team-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }
}

.team-card {
  position: relative;
  display: block;
  text-decoration: none;
  outline: none;
  transition: transform 0.3s ease;
}

.team-card:hover {
  transform: translateY(-2px);
  z-index: 5;
}

.team-photo {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  background:
    radial-gradient(ellipse at 30% 20%, rgba(63, 108, 166, 0.4), transparent 60%),
    linear-gradient(180deg, #0e2a52 0%, #061a36 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.team-initials {
  font-family: 'Fraunces', serif;
  font-size: 72px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -0.04em;
}

.team-photo-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Blue qualifications panel — slides in beside the hovered card */
.team-qual {
  position: absolute;
  top: 0;
  left: 100%;
  width: 100%;
  aspect-ratio: 4 / 5;
  margin-left: 1.25rem;
  background: linear-gradient(160deg, #1f4d8f 0%, #1a6bcc 100%);
  color: #FFFFFF;
  padding: 1.25rem 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  opacity: 0;
  transform: translateX(-12px);
  transition: opacity 0.3s ease, transform 0.3s ease;
  pointer-events: none;
  z-index: 6;
  box-shadow: 0 22px 50px -22px rgba(8, 26, 54, 0.55);
}

/* Right-column cards: flip panel to the left side */
.team-card:nth-child(2n) .team-qual {
  left: auto;
  right: 100%;
  margin-left: 0;
  margin-right: 1.25rem;
  transform: translateX(12px);
}

.team-card:hover .team-qual,
.team-card:focus-visible .team-qual {
  opacity: 1;
  transform: translateX(0);
}

/* On narrow screens overlay the panel directly over the avatar */
@media (max-width: 639px) {
  .team-qual,
  .team-card:nth-child(2n) .team-qual {
    left: 0;
    right: auto;
    margin: 0;
    transform: translateY(8px);
  }

  .team-card:hover .team-qual,
  .team-card:focus-visible .team-qual {
    transform: translateY(0);
  }
}

.qual-title {
  font-family: 'Fraunces', serif;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.005em;
  color: #FFFFFF;
}

.qual-list {
  list-style: disc;
  padding-left: 1.05rem;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 12.5px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.9);
}

.team-meta {
  margin-top: 0.85rem;
}

.team-name {
  font-family: 'Fraunces', serif;
  font-size: 17px;
  font-weight: 700;
  color: var(--navy-dark);
  letter-spacing: -0.005em;
}

.team-title {
  margin-top: 0.2rem;
  font-size: 13px;
  color: var(--mist, #6b7280);
}

.team-card:focus-visible .team-photo {
  outline: 2px solid rgba(255, 255, 255, 0.85);
  outline-offset: 3px;
}

/* Curved decorative lines behind the Vision/Mission block */
.stand-block {
  overflow: hidden;
}

.stand-graphic {
  position: absolute;
  right: -10%;
  top: 0;
  width: 70%;
  max-width: 600px;
  height: auto;
  pointer-events: none;
  z-index: 0;
}

.stand-block > * {
  position: relative;
  z-index: 1;
}

.pillar-icon {
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--cloud, #F4F6F9);
  color: var(--navy);
  margin-bottom: 1rem;
  border-radius: 4px;
}

.pillar-icon svg {
  width: 22px;
  height: 22px;
}

.pillar-title {
  font-family: 'Fraunces', serif;
  font-size: 26px;
  font-weight: 700;
  color: var(--navy-dark);
  letter-spacing: -0.01em;
  margin-bottom: 0.6rem;
}

.pillar-body {
  font-size: 16px;
  line-height: 1.65;
  color: var(--slate);
  max-width: 46ch;
}

/* Sector cards */
.sector-card {
  padding: 1.5rem 1.4rem;
  background: #FFFFFF;
  border: 1px solid var(--line, #E5E8EE);
  transition: all 0.3s ease;
}

.sector-card:hover {
  border-color: var(--navy);
  box-shadow: 0 18px 40px -22px rgba(8, 26, 54, 0.22);
  transform: translateY(-2px);
}
</style>
