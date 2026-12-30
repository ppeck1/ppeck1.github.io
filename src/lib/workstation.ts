import { parentKey, returnToParent, sameView, windowHash, windowStart, type WindowStep, type WindowView } from './window-history';
import { positionable } from './window-position';
import { mountDesktopWindows } from './game-windows';
import { mountWallpapers } from './wallpapers';
import { mountStartup } from './startup';
import { restoreDemos, snapshotDemos } from '../components/worklist/demo';

function setupWorkstation() {
  const root = document.querySelector<HTMLElement>('#workstation')!;
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const frame = get('.ws-window');
  const desktop = get('.ws-desktop');
  const windows = mountDesktopWindows(root, { launch, syncDemo, up, dismiss });
  const scroller = get('.ws-scroll');
  const launcher = get('#ws-launcher');
  const start = get('#ws-start');
  const shortcut = get('.ws-icons a');
  const startup = mountStartup(shortcut);
  const backgrounds = mountWallpapers(root);
  const maximize = get('#ws-max');
  const task = get('#ws-task');
  const theme = get('#ws-theme');
  const footer = get('#ws-context');
  const clock = get('#ws-clock');
  const home = root.dataset.page === 'home';
  const views = new Map([
    ['summary', 'Chart preview'],
    ['history', 'Work history'],
    ['projects', 'Projects'],
    ['notes', 'Field notes'],
    ['documents', 'Résumé preview'],
    ['contact', 'Contact'],
  ]);
  const tabs = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-tab]'));
  const panels = Array.from(scroller.querySelectorAll<HTMLElement>('[data-panel]'));
  const dateTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: 'numeric',
    minute: '2-digit',
  });
  const updateClock = () => (clock.textContent = dateTime.format(new Date()) + ' ET');
  updateClock();
  setInterval(updateClock, 15000);

  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    theme.title = dark ? 'Use light theme' : 'Use dark theme';
    theme.setAttribute('aria-label', theme.title);
    backgrounds.paint(dark);
  }
  theme.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('emr-theme', next);
    } catch {}
    syncTheme();
  });

  function showMenu(show: boolean) {
    launcher.hidden = !show;
    start.setAttribute('aria-expanded', String(show));
  }
  start.addEventListener('click', () => showMenu(launcher.hidden));
  start.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      showMenu(true);
      launcher.querySelector<HTMLElement>('a')?.focus();
    }
  });
  launcher.addEventListener('keydown', (event) => {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    const items = Array.from(launcher.querySelectorAll<HTMLElement>('button,a'))
      .filter(item => item.getClientRects().length);
    const i = items.indexOf(document.activeElement as HTMLElement);
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? items.length - 1
          : (i + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length;
    event.preventDefault();
    items[next].focus();
  });
  function outsideMenu(e: Event) {
    if (e.target instanceof Node && !launcher.contains(e.target) && !start.contains(e.target))
      showMenu(false);
  }
  document.addEventListener('pointerdown', outsideMenu);
  document.addEventListener('focusin', outsideMenu);
  launcher.addEventListener('click', () => showMenu(false));
  get('#dock-restart').addEventListener('click', () => {
    showMenu(false);
    if (!home) return location.assign('/#startup');
    if (!frame.hidden || windows.visible()) goChart('desktop');
    startup.open();
  });

  function minimize(hidden: boolean) {
    root.classList.toggle('is-min', hidden);
    frame.hidden = hidden;
    task.setAttribute('aria-expanded', String(!hidden));
    task.title = hidden ? (page.resume ? 'Restore chart' : 'Open chart') : 'Minimize chart';
  }
  get('#ws-min').addEventListener('click', () => hideChart(false));
  get('#ws-close').addEventListener('click', () => hideChart(true));
  task.addEventListener('click', () => {
    if (windows.visible()) {
      if (!frame.hidden) return dismiss(false);
      return goChart(page.resume?.base ?? 'summary', page.resume?.sheet);
    }
    if (!frame.hidden) return hideChart(false);
    if (!page.resume) return shortcut.click();
    goChart(page.resume.base, page.resume.sheet);
  });

  function expand(full: boolean) {
    root.classList.toggle('is-max', full);
    maximize.title = full ? 'Restore window size' : 'Maximize window';
    maximize.setAttribute('aria-label', maximize.title);
    try {
      sessionStorage.setItem('ws-maximized', full ? 'yes' : 'no');
    } catch {}
  }
  const toggleSize = () => expand(!root.classList.contains('is-max'));
  maximize.addEventListener('click', toggleSize);
  const centerChart = positionable(frame, () => root.classList.contains('is-max'), toggleSize);
  get('#ws-center').addEventListener('click', () => {
    if (windows.visible()) return windows.center();
    if (frame.hidden) return;
    expand(false);
    centerChart();
  });
  try {
    expand(sessionStorage.getItem('ws-maximized') === 'yes');
  } catch {
    expand(false);
  }
  new ResizeObserver(syncTheme).observe(desktop);

  let resumePage = 1,
    worklist = 'Selected work';
  function status() {
    if (home)
      footer.textContent =
        root.dataset.view === 'projects'
          ? worklist
          : root.dataset.view === 'documents'
            ? 'Page ' + resumePage + ' of 2'
            : 'Professional record';
  }
  window.addEventListener('resume:page', (event) => {
    resumePage = (event as CustomEvent).detail.page;
    status();
  });
  window.addEventListener('chart:project', (event) => {
    worklist = (event as CustomEvent).detail.status;
    status();
  });

  type Sheet = {
    top: number;
    link?: string | null;
    query?: string;
    expanded?: string[];
    demos?: ReturnType<typeof snapshotDemos>;
    docPage?: number;
  };
  type Page = {
    base: string;
    trail: WindowStep[];
    sheet?: Sheet;
    resume?: { base: string; sheet?: Sheet };
    desktop?: { parentKey?: string; distance: number };
  };
  let page: Page;
  let lastURL = '';
  let returningDesktop: Page | undefined;
  const openers = new Map<string, HTMLElement>();
  let focusOnReturn: HTMLElement | undefined;
  const current = () => page.trail[page.trail.length - 1];

  function snapshot(source?: Element): Sheet {
    const panel = home ? scroller.querySelector<HTMLElement>('[data-panel]:not([hidden])') : scroller;
    const link = source?.closest('a') ?? (document.activeElement?.closest('a'));
    const sheet: Sheet = { top: scroller.scrollTop };
    if (link && panel?.contains(link)) sheet.link = link.getAttribute('href');
    if (home && root.dataset.view === 'projects') {
      sheet.query = panel?.querySelector<HTMLInputElement>('input[type=search]')?.value;
      sheet.expanded = Array.from(panel?.querySelectorAll('details[open][id]') ?? [], item => item.id);
    }
    if (home && root.dataset.view === 'documents') sheet.docPage = resumePage;
    return sheet;
  }

  function save(source?: Element, leaving = false) {
    if (!frame.hidden && !current()) page.sheet = snapshot(source);
    if (leaving && home && page.sheet) page.sheet.demos = snapshotDemos();
    history.replaceState({ ...history.state, workstation: page }, '');
  }

  function write(next: Page, hash: string, replace = false) {
    const url = location.pathname + location.search + (hash ? '#' + hash : '');
    if (replace) history.replaceState({ workstation: next }, '', url);
    else history.pushState({ workstation: next }, '', url);
    page = next;
    lastURL = location.href;
  }

  function appHash(app: WindowView) {
    if (app.key === 'folder' && document.getElementById('window-' + app.slug)?.dataset.demo &&
        windows.resolve('project-' + app.slug)?.key !== 'folder') return 'project-' + app.slug + '/overview';
    return windowHash(app);
  }

  function launch(app: WindowView, source?: HTMLElement) {
    if (sameView(current(), app)) return;
    if (source && !source.closest('.game-window')) openers.set(app.slug, source);
    save(source);
    const step = { ...app, parentKey: parentKey() };
    write({ ...page, trail: [...page.trail, step] }, appHash(app));
    windows.present(app);
  }

  // The iframe already owns the history step. Only update the shareable URL and
  // saved lesson here, retaining the parent key used by the window's Close button.
  function syncDemo(app: WindowView) {
    const step = current();
    if (step?.slug !== app.slug || step.key === app.key) return;
    step.key = app.key;
    write(page, appHash(app), true);
  }

  // The folder arrow moves up a level. Only traverse when that is the actual predecessor.
  function up(app: WindowView) {
    const prior = page.trail[page.trail.length - 2];
    if (prior && sameView(prior, app)) return returnToParent(current(), 1, () => launch(app));
    launch(app);
  }

  function dismiss(close: boolean, toDirectory = false) {
    if (!current()) return;
    const start = toDirectory ? 0 : windowStart(page.trail);
    const step = page.trail[start];
    const remaining = page.trail.slice(0, start);
    focusOnReturn = openers.get(step.slug);
    if (close) windows.close();
    else windows.toChart();
    returnToParent(step, page.trail.length - start, () => {
      const next = { ...page, trail: remaining };
      write(next, remaining.length ? appHash(remaining[remaining.length - 1]) : page.base, true);
      render();
    });
  }

  function goChart(hash: string, sheet?: Sheet, replace = false) {
    if (!home && hash === 'summary') return location.assign('/#summary');
    if (!replace) save();
    const replacing = replace || (!current() && page.base === hash);
    // Count chart steps only for a visit that actually started at this desktop.
    // A direct chart link has no known in-site parent.
    let desktop = page.desktop;
    if (hash === 'desktop' || current()) desktop = undefined;
    else if (!replacing && page.base === 'desktop') desktop = { parentKey: parentKey(), distance: 1 };
    else if (!replacing && desktop) desktop = { ...desktop, distance: desktop.distance + 1 };
    write({ base: hash, trail: [], sheet, desktop }, hash, replacing);
    render();
  }

  function hideChart(close: boolean) {
    if (close && !home) return location.replace('/#desktop');
    const resume = close ? undefined : { base: page.base, sheet: snapshot() };
    if (close) {
      window.dispatchEvent(new Event('chart:close'));
      expand(false);
      centerChart();
    }
    const next: Page = { base: 'desktop', trail: [], resume };
    const replace = () => {
      returningDesktop = undefined;
      write(next, 'desktop', true);
      render();
      if (!close) task.focus();
    };
    if (!page.desktop || current()) return replace();
    returningDesktop = next;
    returnToParent(page.desktop, page.desktop.distance, replace);
  }

  function readPage(hash: string): Page {
    const saved = history.state?.workstation as Page | undefined;
    if (saved) return saved;
    const app = windows.resolve(hash);
    if (app) {
      const game = document.getElementById('window-' + app.slug)?.hasAttribute('data-game');
      return { base: home ? (game ? 'desktop' : 'projects') : '', trail: [{ ...app, direct: true }] };
    }
    return { base: home && (!hash || hash === 'startup') ? 'desktop' : hash, trail: [] };
  }

  function render(initial = false) {
    const { base, sheet } = page;
    const app = current();
    const landing = base === 'desktop';
    if (!app) windows.toChart();
    minimize(landing);
    if (home && !landing) {
      const view = base === 'diagnosis' || /^(project|example|group)-/.test(base) ? 'projects'
        : base === 'meds' || base === 'labs' ? 'history'
        : views.has(base) ? base : 'summary';
      root.dataset.view = view;
      get('#ws-title').textContent = views.get(view)!;
      for (const panel of panels) panel.hidden = panel.id !== view;
      for (const tab of tabs) {
        if (tab.dataset.tab === view) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
      }
      status();
      scroller.scrollTop = 0;
      window.dispatchEvent(new CustomEvent('chart:navigate', { detail: { view, hash: base, sheet } }));
      if (sheet?.docPage && sheet.docPage !== resumePage)
        scroller.querySelector<HTMLButtonElement>('[data-next]')?.click();
      if (sheet?.demos) restoreDemos(sheet.demos);
    }
    if (sheet && !landing) scroller.scrollTop = sheet.top;
    if (app) {
      windows.present(app);
    } else if (!initial || sheet) {
      const link = sheet?.link && Array.from(scroller.querySelectorAll('a')).find(a =>
        a.getAttribute('href') === sheet.link && a.getClientRects().length);
      const target = focusOnReturn?.getClientRects().length && !focusOnReturn.closest('.ws-tasks') ? focusOnReturn :
        landing ? (page.resume ? task : shortcut) : link || scroller;
      if (home || sheet || landing) target.focus({ preventScroll: true });
    }
    focusOnReturn = undefined;
  }

  function navigate(initial = false) {
    // Older exercise links still lead straight to the two full clinical demos.
    const hash = location.hash.slice(1).replace(/^example-(smartphrase-builder|preflight-review)$/, 'project-$1');
    if (hash && location.hash !== '#' + hash) history.replaceState(history.state, '', '#' + hash);
    const previous = page?.trail.at(-1);
    page = readPage(hash);
    if (returningDesktop) {
      if (page.base === 'desktop' && !current()) {
        page = returningDesktop;
        history.replaceState({ workstation: page }, '');
      }
      returningDesktop = undefined;
    }
    if (previous && !current()) focusOnReturn = openers.get(previous.slug);
    if (home) startup.enter(hash, initial);
    lastURL = location.href;
    render(initial);
  }

  // Browser Back may restore a same-hash app entry. Render it once even when
  // the browser also sends hashchange. Leave native article anchors alone.
  window.addEventListener('popstate', () => navigate());
  window.addEventListener('hashchange', () => {
    if (location.href !== lastURL) navigate();
  });

  root.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a');
    if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return;
    if (link.classList.contains('ws-skip')) {
      event.preventDefault();
      if (current()) windows.toChart();
      if (frame.hidden) goChart(page.resume?.base ?? 'summary', page.resume?.sheet);
      else if (current()) goChart(page.base, page.sheet, true);
      scroller.focus();
      return;
    }
    if (link.pathname !== location.pathname) {
      save(link, true);
      rememberReturn(link);
      return;
    }
    if (!home || !link.hash) return;
    event.preventDefault();
    if (current() && link.closest('.case-nav') && root.dataset.view === 'projects')
      return dismiss(false, true);
    const hash = link.hash.slice(1);
    const app = windows.resolve(hash);
    if (app) launch(app, link);
    else goChart(hash);
  });

  get('.ws-tabs').addEventListener('keydown', (event) => {
    const i = tabs.indexOf(event.target as HTMLAnchorElement);
    if (i < 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const k =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tabs.length - 1
          : (i + (event.key === 'ArrowLeft' ? -1 : 1) + tabs.length) % tabs.length;
    // The summary hides the tab strip, so leave activation to Enter.
    tabs[k].focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (!launcher.hidden) {
      showMenu(false);
      start.focus();
    } else if (windows.visible()) windows.escape();
    else if (!frame.hidden && root.classList.contains('is-max')) expand(false);
  });

  // A named return link always reaches its named destination. Use the saved
  // chart entry only if it actually matches, never an arbitrary history.back().
  function rememberReturn(link: HTMLAnchorElement) {
    if (!home) return;
    const back = { path: link.pathname, base: page.base, app: current()?.slug, key: parentKey(),
      directory: root.dataset.view === 'projects' && !frame.hidden ? page.trail[0]?.parentKey : undefined };
    try { sessionStorage.setItem('ws-return', JSON.stringify(back)); } catch {}
  }
  function wireReturn() {
    const back = root.querySelector<HTMLAnchorElement>('.back-link');
    if (!back || !document.referrer) return;
    const from = new URL(document.referrer);
    if (from.origin !== location.origin || from.pathname !== '/') return;
    try {
      const ref = JSON.parse(sessionStorage.getItem('ws-return') ?? 'null');
      if (ref?.path !== location.pathname) return;
      // No key means the browser cannot identify the originating entry.
      // Follow the real href in that case, including after section jumps.
      function pointTo(link: HTMLAnchorElement, key?: string) {
        if (!key || !parentKey()) return;
        link.addEventListener('click', event => {
          if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          returnToParent({ parentKey: key }, 1, () => location.assign(link.href));
        });
      }
      if (ref.app && typeof ref.app === 'string' && /^[\w-]+$/.test(ref.app)) {
        const link = document.createElement('a');
        link.href = '/#project-' + ref.app;
        link.className = 'back-link';
        link.style.marginInlineStart = '1rem';
        link.textContent = document.getElementById('window-' + ref.app) ? 'Back to game' : 'Back to demo';
        back.after(link);
        pointTo(link, ref.key);
        if (back.hash === '#projects') pointTo(back, ref.directory);
      } else if (back.hash === '#' + ref.base || (back.hash === '#projects' && ref.base === 'group-archive')) {
        pointTo(back, ref.key);
      }
    } catch { /* Native named destinations are always available. */ }
  }

  // A desktop click behind an app should resume the chart. Compact and
  // maximized apps make the covered chart inert until they are dismissed.
  function foregroundChart() {
    if (!windows.visible() || frame.inert) return;
    windows.toChart();
    write({ ...page, trail: [] }, page.base, true);
  }
  frame.addEventListener('pointerdown', foregroundChart, true);
  frame.addEventListener('focusin', foregroundChart);

  document.documentElement.classList.add('ws-ready');
  if (!home) wireReturn();
  navigate(true);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) navigate();
    else if (page.sheet && !frame.hidden) scroller.scrollTop = page.sheet.top;
  });
}
setupWorkstation();
