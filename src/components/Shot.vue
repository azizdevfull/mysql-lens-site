<script setup lang="ts">
import { Maximize2 } from 'lucide-vue-next';
import { open, register } from '../lightbox';

const props = defineProps<{ src: string; alt: string; caption?: string; eager?: boolean }>();
register({ src: props.src, alt: props.alt });
</script>

<template>
  <figure class="overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/50">
    <div class="flex items-center gap-1.5 border-b border-line bg-panel-2 px-4 py-2.5">
      <span class="size-2.5 rounded-full bg-[#3a3f4c]" />
      <span class="size-2.5 rounded-full bg-[#3a3f4c]" />
      <span class="size-2.5 rounded-full bg-[#3a3f4c]" />
      <span v-if="caption" class="ml-3 truncate text-xs text-muted">{{ caption }}</span>
    </div>
    <button type="button" class="group relative block w-full cursor-zoom-in" :aria-label="alt" @click="open(src)">
      <img :src="src" :alt="alt" width="2880" height="1760" :loading="eager ? 'eager' : 'lazy'" decoding="async" class="block h-auto w-full" />
      <span class="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-lg bg-black/60 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
        <Maximize2 class="size-4" />
      </span>
    </button>
  </figure>
</template>
