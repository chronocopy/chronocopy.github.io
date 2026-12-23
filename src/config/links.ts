import { GROUPS } from './commands';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** An internal link that respects the site's base path, such as `to('install/#brew')`. */
export const to = (path = '') => `${base}${path}`;

const anchors = new Set([
  'global',
  'exit-codes',
  ...GROUPS.flatMap(({ id, commands }) => [id, ...commands.map(command => command.id)])
]);

/** A link to an anchor of the Docs page. An unknown id fails the build instead of leaving a dead link. */
export const doc = (id: string) => {
  if (!anchors.has(id)) throw new Error(`No "${id}" on the Docs page, see src/config/commands.ts`);
  return to(`docs/#${id}`);
};

export const NAV = [
  { path: 'how-it-works/', label: 'How it works' },
  { path: 'install/', label: 'Install' },
  { path: 'config/', label: 'Config' },
  { path: 'daily-use/', label: 'Daily use' },
  { path: 'faq/', label: 'FAQ' },
  { path: 'docs/', label: 'Docs' }
] as const;
