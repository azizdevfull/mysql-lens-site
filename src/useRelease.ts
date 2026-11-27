import { onMounted, ref } from 'vue';
import { links } from './config';

/** The latest Windows installer from GitHub Releases (falls back to the releases page). */
export function useRelease() {
  const version = ref<string | null>(null);
  const url = ref(links.releases);
  onMounted(async () => {
    try {
      const r = await fetch('https://api.github.com/repos/azizdevfull/mysql-lens/releases/latest', { headers: { Accept: 'application/vnd.github+json' } });
      if (!r.ok) return;
      const rel = (await r.json()) as { tag_name: string; assets: { name: string; browser_download_url: string }[] };
      const exe = rel.assets.find((a) => a.name.endsWith('_x64-setup.exe'));
      if (exe) {
        url.value = exe.browser_download_url;
        version.value = rel.tag_name.replace(/^app-v/, '');
      }
    } catch {
      // offline or rate-limited: the button opens the releases page instead
    }
  });
  return { version, url };
}
