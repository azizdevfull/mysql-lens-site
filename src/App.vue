<script setup lang="ts">
import { computed, ref } from 'vue';
import { ArrowLeftRight, Bot, Braces, CheckCircle2, ChevronDown, Code2, Download, GitCommitHorizontal, Link2, Lock, Menu, Network, ShieldCheck, Table2, X } from 'lucide-vue-next';
import { locale, t, type Locale } from './i18n';
import { claudeCodeCmd, installCmd, installPowerShell, links } from './config';
import { useRelease } from './useRelease';
import CopyBox from './components/CopyBox.vue';
import Shot from './components/Shot.vue';
import Lightbox from './components/Lightbox.vue';

const { version, url } = useRelease();
const downloadLabel = computed(() => (version.value ? t.value.hero.downloadVersion.replace('{v}', version.value) : t.value.hero.download));
const menuOpen = ref(false);
const openFaq = ref<number | null>(0);

const icons = { table: Table2, link: Link2, network: Network, git: GitCommitHorizontal, code: Code2, braces: Braces, arrows: ArrowLeftRight, shield: ShieldCheck, lock: Lock };
const nav = computed(() => [
  { href: '#features', label: t.value.nav.features },
  { href: '#ai', label: t.value.nav.ai },
  { href: '#install', label: t.value.nav.install },
  { href: '#faq', label: t.value.nav.faq },
]);
const setLocale = (l: Locale) => (locale.value = l);
</script>

<template>
  <div class="min-h-screen overflow-x-clip">
    <!-- Header -->
    <header class="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
      <div class="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <a href="#" class="flex items-center gap-2.5 font-semibold">
          <img src="/icon.png" alt="" width="28" height="28" class="size-7 rounded-lg" />
          MySQL Lens
        </a>
        <nav class="hidden items-center gap-6 text-sm text-muted md:flex">
          <a v-for="n in nav" :key="n.href" :href="n.href" class="transition hover:text-white">{{ n.label }}</a>
        </nav>
        <div class="ml-auto flex items-center gap-2">
          <div class="flex rounded-lg border border-line p-0.5 text-xs font-medium" role="group" aria-label="Language">
            <button v-for="l in ['uz', 'en'] as Locale[]" :key="l" type="button" class="rounded-md px-2 py-1 uppercase transition" :class="locale === l ? 'bg-panel-2 text-white' : 'text-muted hover:text-white'" :aria-pressed="locale === l" @click="setLocale(l)">
              {{ l }}
            </button>
          </div>
          <a :href="links.repo" class="hidden rounded-lg p-2 text-muted transition hover:text-white sm:block" aria-label="GitHub">
            <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
          </a>
          <a :href="url" class="hidden items-center gap-2 rounded-lg bg-brand px-3.5 py-2 text-sm font-medium text-white transition hover:bg-brand/90 sm:flex">
            <Download class="size-4" /> {{ t.nav.install }}
          </a>
          <button type="button" class="rounded-lg p-2 text-muted md:hidden" :aria-expanded="menuOpen" aria-label="Menu" @click="menuOpen = !menuOpen">
            <X v-if="menuOpen" class="size-5" />
            <Menu v-else class="size-5" />
          </button>
        </div>
      </div>
      <nav v-if="menuOpen" class="border-t border-line px-4 py-3 md:hidden">
        <a v-for="n in nav" :key="n.href" :href="n.href" class="block rounded-lg px-2 py-2 text-sm text-muted hover:bg-panel hover:text-white" @click="menuOpen = false">{{ n.label }}</a>
      </nav>
    </header>

    <main>
      <!-- Hero -->
      <section class="relative">
        <div class="grid-bg pointer-events-none absolute inset-0" />
        <div class="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
        <div class="relative mx-auto max-w-6xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24">
          <span class="inline-flex items-center gap-2 rounded-full border border-line bg-panel/80 px-3 py-1 text-xs text-muted">
            <span class="size-1.5 rounded-full bg-ok" /> {{ t.hero.badge }}
          </span>
          <h1 class="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{{ t.hero.title }}</h1>
          <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">{{ t.hero.lead }}</p>
          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a :href="url" class="flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-medium text-white shadow-lg shadow-brand/30 transition hover:bg-brand/90">
              <Download class="size-5" /> {{ downloadLabel }}
            </a>
            <a :href="links.repo" class="rounded-xl border border-line px-5 py-3 font-medium text-[#d6dbe6] transition hover:border-muted/60 hover:text-white">{{ t.hero.github }}</a>
          </div>
          <p class="mt-3 text-xs text-muted">{{ t.hero.size }}</p>
          <div class="mx-auto mt-8 max-w-2xl text-left">
            <p class="mb-2 text-center text-xs text-muted">{{ t.hero.orInstall }}</p>
            <CopyBox :text="installPowerShell" />
          </div>
          <div class="mt-14">
            <Shot src="/screens/table.webp" :alt="t.shots.table" :caption="t.shots.table" eager />
          </div>
          <dl class="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            <div v-for="s in t.stats" :key="s.label" class="rounded-xl border border-line bg-panel/60 px-4 py-3">
              <dt class="text-xs text-muted">{{ s.label }}</dt>
              <dd class="mt-0.5 text-xl font-semibold">{{ s.value }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- Features -->
      <section id="features" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{{ t.features.title }}</h2>
          <p class="mt-3 text-muted">{{ t.features.lead }}</p>
        </div>
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="f in t.features.items" :key="f.title" class="rounded-2xl border border-line bg-panel p-6 transition hover:border-brand/40">
            <span class="flex size-10 items-center justify-center rounded-xl bg-brand/12 text-brand-2">
              <component :is="icons[f.icon as keyof typeof icons]" class="size-5" />
            </span>
            <h3 class="mt-4 font-semibold">{{ f.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ f.text }}</p>
          </article>
        </div>
        <div class="mt-14 grid gap-6 lg:grid-cols-2">
          <Shot src="/screens/er.webp" :alt="t.shots.er" :caption="t.shots.er" />
          <Shot src="/screens/query.webp" :alt="t.shots.query" :caption="t.shots.query" />
        </div>
      </section>

      <!-- AI access -->
      <section id="ai" class="relative border-y border-line bg-panel/40">
        <div class="pointer-events-none absolute top-1/3 -left-40 size-[420px] rounded-full bg-brand-2/10 blur-[120px]" />
        <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <span class="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-medium text-brand-2">
              <Bot class="size-3.5" /> {{ t.ai.eyebrow }} · MCP
            </span>
            <h2 class="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{{ t.ai.title }}</h2>
            <p class="mt-4 leading-relaxed text-muted">{{ t.ai.lead }}</p>
            <ul class="mt-8 space-y-5">
              <li v-for="p in t.ai.points" :key="p.title" class="flex gap-3">
                <CheckCircle2 class="mt-0.5 size-5 shrink-0 text-ok" />
                <div>
                  <h3 class="font-medium">{{ p.title }}</h3>
                  <p class="mt-1 text-sm leading-relaxed text-muted">{{ p.text }}</p>
                </div>
              </li>
            </ul>
            <p class="mt-8 mb-2 text-sm text-muted">{{ t.ai.setup }}</p>
            <CopyBox :text="claudeCodeCmd" />
          </div>
          <div class="space-y-6">
            <Shot src="/screens/mcp-approve.webp" :alt="t.ai.approveAlt" />
            <Shot src="/screens/mcp-settings.webp" :alt="t.ai.settingsAlt" class="hidden sm:block" />
          </div>
        </div>
      </section>

      <!-- Install -->
      <section id="install" class="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div class="text-center">
          <h2 class="text-3xl font-semibold tracking-tight sm:text-4xl">{{ t.install.title }}</h2>
          <p class="mt-3 text-muted">{{ t.install.lead }}</p>
        </div>
        <div class="mt-10 space-y-4">
          <CopyBox :label="t.install.ps" :text="installPowerShell" />
          <CopyBox :label="t.install.cmd" :text="installCmd" />
          <div class="flex flex-col items-start justify-between gap-4 rounded-xl border border-line bg-panel p-5 sm:flex-row sm:items-center">
            <div>
              <h3 class="font-medium">{{ t.install.manual }}</h3>
              <p class="mt-1 text-sm text-muted">{{ t.install.manualText }}</p>
            </div>
            <a :href="url" class="flex shrink-0 items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand/90">
              <Download class="size-4" /> {{ downloadLabel }}
            </a>
          </div>
          <p class="flex gap-2 rounded-xl border border-warn/30 bg-warn/5 p-4 text-sm leading-relaxed text-[#f1d39a]">
            <ShieldCheck class="mt-0.5 size-4 shrink-0" /> {{ t.install.smartscreen }}
          </p>
          <p class="text-center font-mono text-xs text-muted">{{ t.install.winget }}</p>
        </div>
        <div class="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-line bg-panel p-6 text-center sm:flex-row sm:text-left">
          <Code2 class="size-8 shrink-0 text-brand-2" />
          <p class="flex-1 text-sm text-muted">{{ t.install.extension }}</p>
          <a :href="links.extension" class="rounded-lg border border-line px-4 py-2 text-sm font-medium transition hover:border-brand/60">{{ t.install.extensionLink }}</a>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq" class="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
        <h2 class="text-center text-3xl font-semibold tracking-tight sm:text-4xl">{{ t.faq.title }}</h2>
        <div class="mt-10 divide-y divide-line rounded-2xl border border-line bg-panel">
          <div v-for="(f, i) in t.faq.items" :key="f.q">
            <button type="button" class="flex w-full items-center gap-3 px-5 py-4 text-left font-medium" :aria-expanded="openFaq === i" @click="openFaq = openFaq === i ? null : i">
              <span class="flex-1">{{ f.q }}</span>
              <ChevronDown class="size-4 shrink-0 text-muted transition" :class="openFaq === i && 'rotate-180'" />
            </button>
            <p v-show="openFaq === i" class="px-5 pb-5 text-sm leading-relaxed text-muted">{{ f.a }}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-line">
      <div class="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <span class="flex items-center gap-2">
          <img src="/icon.png" alt="" width="20" height="20" class="size-5 rounded" />
          {{ t.footer.made }} <a :href="links.author" class="text-[#d6dbe6] hover:text-white">Azizbek Isroilov</a>
        </span>
        <nav class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:ml-auto">
          <a v-if="links.telegram" :href="links.telegram" class="hover:text-white">{{ t.footer.telegram }}</a>
          <a :href="links.repo" class="hover:text-white">GitHub</a>
          <a :href="links.issues" class="hover:text-white">{{ t.footer.issues }}</a>
          <span>{{ t.footer.license }}</span>
        </nav>
      </div>
    </footer>
    <Lightbox />
  </div>
</template>
