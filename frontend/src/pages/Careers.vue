<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import PagePlaceholder from '../components/PagePlaceholder.vue';

interface Content {
  headline: string;
  subhead: string;
  description: string;
}

const route = useRoute();

const sectionMap: Record<string, Content> = {
  internships: {
    headline: 'Internships',
    subhead: 'across the family.',
    description:
      'Summer and rotational programmes across our subsidiaries. Listings open in MMXXVI.',
  },
  apprenticeships: {
    headline: 'Apprenticeships',
    subhead: '& crafts.',
    description:
      'Hands-on, multi-year programmes that build deep craft inside our portfolio companies. Listings open in MMXXVI.',
  },
  culture: {
    headline: 'Culture,',
    subhead: 'lived.',
    description:
      'How we work, what we value, and what it means to belong to the Famdova family.',
  },
};

const content = computed<Content>(() => {
  const section = route.params.section as string | undefined;
  if (section && sectionMap[section]) return sectionMap[section];
  return {
    headline: 'Work,',
    subhead: 'with belonging.',
    description:
      'Open roles across the Famdova family, with internships, apprenticeships, and fellowships rolled in. The full Careers portal opens in MMXXVI.',
  };
});
</script>

<template>
  <PagePlaceholder
    num="IV"
    category="Careers"
    :headline="content.headline"
    :subhead="content.subhead"
    :description="content.description"
  />
</template>
