import { selectedProjectRows } from './project-publication.mjs';

// Reorder the existing cards so their links and keyboard targets stay mounted.
// The URL makes the choice shareable; it is not inferred or stored privately.
export function mountProjectAudience(root) {
  const grid = root.querySelector('[data-selected-projects]');
  const buttons = [...root.querySelectorAll('[data-project-audience]')];
  const status = root.querySelector('[data-project-audience-status]');
  const cards = [...grid.children].map((node) => ({
    node, key: node.dataset.projectKey, group: 'selected',
    priority: Number(node.dataset.priority),
    audiencePriority: JSON.parse(node.dataset.audiencePriority || '{}'),
  }));
  const nodes = new Map(cards.map((card) => [card.key, card.node]));
  function apply(audience, writeURL = false) {
    const selected = audience === 'learning' ? 'learning' : 'clinical';
    const ordered = selectedProjectRows(cards, selected);
    const next = ordered.map((card) => nodes.get(card.key));
    if (next.some((node, index) => grid.children[index] !== node)) {
      const held = grid.contains(document.activeElement) ? document.activeElement : null;
      grid.append(...next);
      if (held?.isConnected) held.focus({ preventScroll: true });
    }
    for (const button of buttons) {
      const pressed = String(button.dataset.projectAudience === selected);
      if (button.getAttribute('aria-pressed') !== pressed) button.setAttribute('aria-pressed', pressed);
    }
    root.dataset.audience = selected;
    const label = selected === 'learning' ? 'learning design' : 'clinical roles';
    const announcement = `Selected work ordered for ${label}.`;
    if (status.textContent !== announcement) status.textContent = announcement;
    if (writeURL) {
      const url = new URL(window.location.href);
      if (selected === 'clinical') url.searchParams.delete('audience');
      else url.searchParams.set('audience', selected);
      if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
    }
  }
  for (const button of buttons) button.addEventListener('click', () => apply(button.dataset.projectAudience, true));
  const followURL = () => apply(new URL(window.location.href).searchParams.get('audience'));
  window.addEventListener('popstate', followURL);
  followURL();
}
