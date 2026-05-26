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

const legalMap: Record<string, Content> = {
  '/privacy': {
    headline: 'Privacy',
    subhead: 'policy.',
    description:
      'How we collect, store, and protect information you share with us. Detailed policy publishes in MMXXVI.',
  },
  '/terms': {
    headline: 'Terms',
    subhead: 'of service.',
    description:
      'The terms governing your use of the Famdova website and properties. Final terms publish in MMXXVI.',
  },
  '/cookies': {
    headline: 'Cookies',
    subhead: '& tracking.',
    description:
      'How we use cookies, what we track, and the controls available to you. Policy publishes in MMXXVI.',
  },
  '/accessibility': {
    headline: 'Accessibility',
    subhead: 'statement.',
    description:
      'Our commitment to making Famdova accessible to all visitors — and how to report barriers when you encounter them.',
  },
};

const content = computed<Content>(() => legalMap[route.path] ?? legalMap['/privacy']);
</script>

<template>
  <PagePlaceholder
    num="VIII"
    category="Legal & policies"
    :headline="content.headline"
    :subhead="content.subhead"
    :description="content.description"
  />
</template>
