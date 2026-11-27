<script setup lang="ts">
defineProps<{ src: string; alt: string; caption?: string; eager?: boolean }>();
</script>

<template>
  <figure class="overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/50">
    <div class="flex items-center gap-1.5 border-b border-line bg-panel-2 px-4 py-2.5">
      <span class="size-2.5 rounded-full bg-[#3a3f4c]" />
      <span class="size-2.5 rounded-full bg-[#3a3f4c]" />
      <span class="size-2.5 rounded-full bg-[#3a3f4c]" />
      <span v-if="caption" class="ml-3 truncate text-xs text-muted">{{ caption }}</span>
    </div>
    <img :src="src" :alt="alt" width="2880" height="1760" :loading="eager ? 'eager' : 'lazy'" decoding="async" class="block h-auto w-full" />
  </figure>
</template>
