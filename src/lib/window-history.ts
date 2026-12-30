/** Only top-level transitions are recorded here. The iframe owns its own navigation. */
export type WindowView = { slug: string; key: string; practice?: 'cozy' | 'living' };
export type WindowStep = WindowView & {
  // A shared link has no in-site predecessor. Never back out of the site on ×.
  direct?: boolean;
  parentKey?: string;
};

const atlasSlug = 'productivity-methods-atlas';
const atlasPath = '/demo/' + atlasSlug + '/';
// Atlas destinations are document IDs. Never take a frame URL or path from the address bar.
const atlasDestination = /^(?:top|map|chooser|cases|methods|failures|matrix|operating-model|sources|(?:(?:playground|visual|case|record|decision|lens)-|gc_(?:method|antipattern)_)[a-z0-9-]+)$/;

export function atlasView(slug: string, destination: string): WindowView | undefined {
  if (slug !== atlasSlug || !atlasDestination.test(destination)) return;
  return { slug, key: atlasPath + (destination === 'top' ? '' : '#' + destination) };
}

export function windowHash({ slug, key, practice }: WindowView) {
  if (slug === atlasSlug && (key === atlasPath || key.startsWith(atlasPath + '#'))) {
    const id = key.slice(atlasPath.length + 1) || 'top';
    if (atlasDestination.test(id)) return 'project-' + slug + '/' + id;
  }
  const suffix = practice ? 'practice-' + practice :
    ['poster', 'trailer', 'play', 'wiki'].includes(key) ? key : '';
  return 'project-' + slug + (suffix ? '/' + suffix : '');
}

export function sameView(left: WindowView | undefined, right: WindowView) {
  return left?.slug === right.slug && left.key === right.key && left.practice === right.practice;
}

// Exiting a window skips its media screens, but keeps an earlier, different app.
export function windowStart(trail: WindowStep[]) {
  let index = trail.length - 1;
  while (index > 0 && trail[index - 1].slug === trail[index].slug) index--;
  return index;
}

// Navigation keys let supporting browsers skip any intervening child-frame entries.
// Only ever traverse toward a parent that still exists in this tab.
type BrowserNavigation = {
  currentEntry?: { key: string; index: number };
  entries(): { key: string; index: number }[];
  traverseTo(key: string): { committed: Promise<unknown> };
};
function navigation() {
  return (window as Window & { navigation?: BrowserNavigation }).navigation;
}
export function parentKey() {
  return navigation()?.currentEntry?.key;
}

export function returnToParent(step: Pick<WindowStep, 'direct' | 'parentKey'>, distance: number, fallback: () => void) {
  if (step.direct) return fallback();
  const nav = navigation();
  const key = step.parentKey;
  if (key && nav?.currentEntry) {
    const parent = nav.entries().find(entry => entry.key === key);
    if (!parent || parent.index >= nav.currentEntry.index) return fallback();
    void nav.traverseTo(key).committed.catch(fallback);
  } else if (distance > 0 && history.length > distance) {
    history.go(-distance);
  } else fallback();
}
