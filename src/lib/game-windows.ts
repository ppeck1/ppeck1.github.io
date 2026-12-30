import { bindDemoLinks, createDemoWindow, demoTarget } from './demo-windows';
import { atlasView, type WindowView } from './window-history';
import { demoName, demoRoute, directoryDemo } from './demo-routes.mjs';
import { positionable } from './window-position';

type Media = HTMLIFrameElement | HTMLVideoElement | HTMLImageElement;
type PracticeMode = 'cozy' | 'living';

type Navigation = {
  launch(view: WindowView, source?: HTMLElement): void;
  syncDemo(view: WindowView): void;
  up(view: WindowView): void;
  dismiss(close: boolean): void;
};

export function mountDesktopWindows(root: HTMLElement, navigation: Navigation) {
  const chart = root.querySelector<HTMLElement>('#chart-window')!;
  const compact = matchMedia('(max-width:700px), (max-height:520px)');
  const shortcuts = root.querySelectorAll<HTMLElement>('.ws-icons');
  function updateFocusLayer() {
    chart.inert = !!active && (compact.matches || active.frame.classList.contains('expanded'));
    for (const icons of shortcuts) icons.inert = chart.inert;
  }
  compact.addEventListener('change', updateFocusLayer);
  const games = new Map<string, ReturnType<typeof setup>>();
  let active: ReturnType<typeof setup> | undefined;

  function setup(frame: HTMLElement) {
    const demo = frame.dataset.demo;
    const slug = demo ?? frame.dataset.game!;
    let currentKey = 'folder';
    const get = <T extends HTMLElement = HTMLElement>(selector: string) => frame.querySelector<T>(selector)!;
    const task = root.querySelector<HTMLButtonElement>(`[data-task="${slug}"]`)!;
    const folder = get('.game-folder');
    const body = get('.game-body');
    const title = get('.game-title');
    const back = get('.game-back');
    const actions = frame.querySelector<HTMLElement>('.demo-actions');
    const loading = frame.querySelector<HTMLElement>('.demo-loading');
    const size = get('.game-max');
    const template = get<HTMLTemplateElement>('template');
    const files = Array.from(folder.querySelectorAll<HTMLButtonElement>('.game-files button[data-file][data-url]'));
    const loaded = new Map<string, Media>();
    let currentPractice: PracticeMode | undefined;

    const isMax = () => frame.classList.contains('expanded');
    function expand(full: boolean) {
      frame.classList.toggle('expanded', full);
      updateFocusLayer();
      size.title = full ? 'Restore window size' : 'Maximize window';
      size.setAttribute('aria-label', size.title);
    }
    const toggle = () => expand(!isMax());
    const center = positionable(frame, isMax, toggle);
    size.addEventListener('click', toggle);

    function signal(media: Media, visible: boolean) {
      if (media instanceof HTMLIFrameElement && new URL(media.src).origin === location.origin)
        media.contentWindow?.postMessage({ type: 'workstation:visibility', visible }, location.origin);
      if (media instanceof HTMLVideoElement && !visible) media.pause();
    }

    function load(url: string, key: string, practice?: PracticeMode) {
      const selector = key === 'trailer' ? 'video' : key === 'poster' ? 'img' : 'iframe';
      const media = template.content.querySelector(selector)!.cloneNode(true) as Media;
      if (media instanceof HTMLIFrameElement) {
        if (demo) {
          if (url.startsWith('https://')) {
            media.setAttribute('sandbox', 'allow-scripts allow-same-origin');
            media.referrerPolicy = 'no-referrer';
          } else {
            media.allow = 'clipboard-write';
          }
          media.title = demoName(demo) + ' demo';
          media.dataset.loading = '';
          media.addEventListener('load', () => {
            delete media.dataset.loading;
            if (loading && currentKey === key) loading.hidden = true;
            bindDemoLinks(media, (slug, url) => navigation.launch({ slug, key: url }));
            const child = media.contentDocument?.defaultView;
            if (demo === 'productivity-methods-atlas' && child) {
              // Follow the exercise inside the same frame, including browser Back.
              // Re-key the cache so reopening the original link cannot show another lesson.
              const sync = () => {
                if (frame.hidden || media.hidden || loaded.get(currentKey) !== media) return;
                const view = atlasView(demo, child.location.hash.slice(1) || 'top');
                if (!view || view.key === currentKey) return;
                loaded.delete(currentKey);
                loaded.get(view.key)?.remove();
                loaded.set(view.key, media);
                currentKey = view.key;
                navigation.syncDemo(view);
              };
              child.addEventListener('hashchange', sync);
              child.addEventListener('atlas:destination', sync);
            }
          });
        } else media.title = frame.getAttribute('aria-label') + (key === 'wiki' ? ' wiki' : practice ? ' practice garden' : ' game');
        media.addEventListener('load', () => {
          if (frame.hidden || media.hidden) signal(media, false);
          else media.focus({ preventScroll: true });
        });
      }
      media.src = url + (practice ? '?demo=' + practice : '');
      loaded.set(key, media);
      body.append(media);
      return media;
    }

    function show(key = 'folder', practice?: PracticeMode) {
      const previous = currentKey;
      currentPractice = practice;
      const isDemo = demo && key && key !== 'folder';
      const file = files.find(f => f.dataset.file === key);
      // Give each wiki exercise a temporary frame. Keep both the garden and
      // the reader's current article intact, including filters and scroll.
      if (previous === 'practice') {
        loaded.get('practice')?.remove();
        loaded.delete('practice');
      }
      if (practice) key = 'practice';
      else if (!file && !isDemo) key = 'folder';
      currentKey = key;
      frame.dataset.show = isDemo ? 'demo' : key;
      folder.hidden = key !== 'folder';
      back.hidden = !folder.hidden || !folder.childElementCount;
      if (actions) actions.hidden = back.hidden;
      if (loading) loading.hidden = true;
      if (!demo) {
        const destination = practice ? 'wiki' : 'folder';
        back.title = 'Back to ' + destination;
        back.setAttribute('aria-label', 'Back to ' + frame.getAttribute('aria-label') + ' ' + destination);
      }
      title.textContent = practice ? (practice === 'cozy' ? 'Cozy demo' : 'Living Garden demo') :
        key === 'play' ? 'Game' : file?.querySelector('strong')?.textContent ?? 'Game folder';
      if (demo) title.textContent = isDemo ? 'Demo' : frame.hasAttribute('data-example') ? 'Interactive example' : 'Project folder';
      for (const [id, media] of loaded) {
        if (id !== key && !media.hidden) signal(media, false);
        media.hidden = id !== key;
      }
      if (file || isDemo) {
        const media = loaded.get(key) ?? load(file?.dataset.url ?? key, key, practice);
        if (loading && demo && media.hasAttribute('data-loading')) {
          loading.textContent = 'Opening ' + demoName(demo) + '…';
          loading.hidden = false;
        }
        signal(media, true);
        if (media instanceof HTMLVideoElement) void media.play().catch(() => { /* Native controls remain available. */ });
        (media instanceof HTMLImageElement ? back : media).focus({ preventScroll: true });
      } else {
        const target = files.find(f => f.dataset.file === previous) ?? files[0] ?? folder;
        target.focus({ preventScroll: true });
      }
    }

    function minimize(focus = true) {
      for (const media of loaded.values()) if (!media.hidden) signal(media, false);
      frame.hidden = true;
      task.setAttribute('aria-expanded', 'false');
      root.classList.remove('game-active');
      active = undefined;
      updateFocusLayer();
      if (focus) task.focus();
    }

    function open(key: string, practice?: PracticeMode) {
      if (active && active !== api) active.minimize(false);
      const firstOpen = task.hidden;
      active = api;
      updateFocusLayer();
      task.hidden = frame.hidden = false;
      task.setAttribute('aria-expanded', 'true');
      root.classList.add('game-active');
      if (firstOpen) center();
      const strip = task.parentElement!;
      const start = task.getBoundingClientRect().left - strip.getBoundingClientRect().left;
      if (start < 0) strip.scrollLeft += start;
      else if (start + task.offsetWidth > strip.clientWidth) strip.scrollLeft += start + task.offsetWidth - strip.clientWidth;
      const all = folder.querySelector<HTMLAnchorElement>('.case-nav a');
      if (all) all.href = root.querySelector('[data-worklist]')?.getAttribute('data-mode') === 'list' ? '#group-archive' : '#projects';
      if (!frame.dataset.show || (practice ? currentPractice !== practice : currentKey !== key)) show(key, practice);
      else {
        const current = loaded.get(currentKey);
        if (current) signal(current, true);
        (current instanceof HTMLIFrameElement || current instanceof HTMLVideoElement ? current : current ? back : (files[0] ?? folder)).focus({ preventScroll: true });
      }
    }

    function close() {
      minimize(false);
      task.hidden = true;
      for (const media of loaded.values()) media.remove();
      loaded.clear();
      if (demo) {
        folder.querySelector<HTMLButtonElement>('[data-reset]')?.click();
        folder.scrollTop = 0;
      }
      currentKey = 'folder';
      delete frame.dataset.show;
      expand(false);
      frame.style.removeProperty('--ws-x');
      frame.style.removeProperty('--ws-y');
    }

    const current = (): WindowView => ({ slug, key: currentPractice ? 'play' : currentKey, practice: currentPractice });
    const goBack = () => back.hidden ? navigation.dismiss(false) :
      navigation.up({ slug, key: currentPractice ? 'wiki' : 'folder' });
    const api = { open, minimize, close, center, expand, goBack, loaded, frame, current };
    task.addEventListener('click', () => frame.hidden ? navigation.launch(current(), task) : navigation.dismiss(false));
    get('.game-min').addEventListener('click', () => navigation.dismiss(false));
    get('.game-close').addEventListener('click', () => navigation.dismiss(true));
    back.addEventListener('click', goBack);
    for (const file of files) file.addEventListener('click', () => navigation.launch({ slug, key: file.dataset.file! }));
    return api;
  }

  for (const frame of root.querySelectorAll<HTMLElement>('[data-game]')) games.set(frame.dataset.game!, setup(frame));

  function present({ slug, key, practice }: WindowView) {
    if (!games.has(slug) && demoName(slug)) games.set(slug, setup(createDemoWindow(root, slug)));
    const app = games.get(slug);
    if (!app) return;
    if (app.frame.dataset.demo && key !== 'folder') {
      if (demoRoute(key)?.slug !== slug) return;
      window.dispatchEvent(new CustomEvent('portfolio:demo', { detail: slug }));
    }
    app.open(key, practice);
  }

  root.addEventListener('click', event => {
    if (event.defaultPrevented || event.button) return;
    const source = (event.target as Element).closest<HTMLElement>('[data-open-game],a[href]');
    if (!source || source.hasAttribute('download')) return;
    const demo = demoTarget(source);
    if (demo) {
      if (source.dataset.example && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
      event.preventDefault();
      navigation.launch({ slug: demo.slug, key: demo.url }, source);
      return;
    }
    const game = games.get(source.dataset.openGame!);
    if (!game) return;
    event.preventDefault();
    navigation.launch({ slug: source.dataset.openGame!, key: source.dataset.openFile ?? 'folder' }, source);
  });

  // The guide and the world keep separate frames so opening a recipe preserves progress.
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || !active?.frame.dataset.game || !event.source) return;
    const next = event.data?.type === 'workstation:wiki' ? 'wiki' :
      event.data?.type === 'workstation:play' ? 'play' : null;
    const current = active.loaded.get(active.frame.dataset.show!);
    if (!(current instanceof HTMLIFrameElement) || current.contentWindow !== event.source) return;
    if (next) navigation.launch({ slug: active.frame.dataset.game, key: next });
    const { game, show } = active.frame.dataset;
    const mode = event.data?.mode;
    if (game === 'tilth' && show === 'wiki' && event.data?.type === 'workstation:practice' &&
        (mode === 'cozy' || mode === 'living')) navigation.launch({ slug: game, key: 'play', practice: mode });
  });

  function toChart() {
    active?.minimize(false);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) active?.frame.querySelector('video')?.pause();
  });
  return {
    toChart,
    visible: () => !!active,
    center() {
      active?.expand(false);
      active?.center();
    },
    escape() {
      if (!active) return;
      if (active.frame.dataset.show !== 'folder') active.goBack();
      else navigation.dismiss(false);
    },
    present,
    close: () => active?.close(),
    resolve(hash: string): WindowView | undefined {
      const match = /^(project|example)-([\w-]+)(?:\/([\w-]+))?$/.exec(hash);
      if (!match) return;
      const [, prefix, slug, file] = match;
      const frame = games.get(slug)?.frame;
      if (frame?.dataset.game) {
        if (slug === 'tilth' && (file === 'practice-cozy' || file === 'practice-living'))
          return { slug, key: 'play', practice: file === 'practice-cozy' ? 'cozy' : 'living' };
        const key = file && frame.querySelector('[data-file="' + file + '"]') ? file : 'folder';
        return { slug, key };
      }
      if (!demoName(slug)) return;
      const lesson = prefix === 'project' && file && atlasView(slug, file);
      if (lesson) return lesson;
      const target = document.getElementById('project-' + slug);
      const source = target?.matches('[data-project-key]') ? root.querySelector<HTMLElement>('.directory [data-example="' + slug + '"]')
        : target?.querySelector<HTMLElement>('a[data-demo-link]');
      if (source && (prefix === 'example' || file === 'overview')) return { slug, key: 'folder' };
      const key = source ? demoTarget(source)?.url : directoryDemo('/demo/' + slug + '/');
      if (key) return { slug, key };
    },
  };
}
