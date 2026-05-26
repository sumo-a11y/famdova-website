<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import PagePlaceholder from '../components/PagePlaceholder.vue';

const route = useRoute();

const content = computed(() => {
  if (route.path === '/press') {
    return {
      headline: 'Press',
      subhead: '& media.',
      description:
        'Press releases, leadership statements, and media inquiries — all in one place. Opens in MMXXVI.',
    };
  }
  return {
    headline: 'Newsroom,',
    subhead: 'in progress.',
    description:
      'Announcements, acquisitions, leadership changes, and stories from across the Famdova family. The newsroom opens in MMXXVI.',
  };
});
</script>

<template>
  <PagePlaceholder
    num="V"
    category="News & Press"
    :headline="content.headline"
    :subhead="content.subhead"
    :description="content.description"
  />
</template>
