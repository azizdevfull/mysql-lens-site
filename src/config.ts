/** Links used across the site. */
export const links = {
  repo: 'https://github.com/azizdevfull/mysql-lens',
  releases: 'https://github.com/azizdevfull/mysql-lens/releases/latest',
  issues: 'https://github.com/azizdevfull/mysql-lens/issues',
  extension: 'https://marketplace.visualstudio.com/items?itemName=azizdevfull.mysql-lens',
  /** Telegram channel; the link is hidden while empty. */
  telegram: '',
  author: 'https://github.com/azizdevfull',
};

export const installPowerShell = 'irm https://raw.githubusercontent.com/azizdevfull/mysql-lens/main/install.ps1 | iex';
export const installCmd = 'powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/azizdevfull/mysql-lens/main/install.ps1 | iex"';
export const claudeCodeCmd = 'claude mcp add --transport http mysql-lens http://127.0.0.1:7421/mcp --header "Authorization: Bearer <token>"';
