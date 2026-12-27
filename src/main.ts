import './style.css';
import { styles } from './data/styles';
import type { VisualStyle } from './types';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('Missing #app root');

let activeId: string = styles[0]?.id ?? '';
let query = '';

function getFiltered(): VisualStyle[] {
  const q = query.trim().toLowerCase();
  if (!q) return styles;
  return styles.filter((s) => {
    const hay = [s.name, s.description, ...s.tags].join(' ').toLowerCase();
    return hay.includes(q);
  });
}

function getActive(list: VisualStyle[]): VisualStyle | undefined {
  return list.find((s) => s.id === activeId) ?? list[0];
}

function assetUrl(path: string): string {
  return (import.meta.env.BASE_URL || './') + path.replace(/^\//, '');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function render(): void {
  const root = app as HTMLDivElement;
  const filtered = getFiltered();
  const active = getActive(filtered);
  if (active) activeId = active.id;

  const listMarkup = filtered.length
    ? filtered
        .map((style, index) => {
          const isActive = style.id === active?.id;
          return `
            <li>
              <button
                type="button"
                class="style-item${isActive ? ' is-active' : ''}"
                data-id="${escapeHtml(style.id)}"
                aria-pressed="${isActive ? 'true' : 'false'}"
                aria-label="Show ${escapeHtml(style.name)} preview"
              >
                <span class="style-item__index">${String(index + 1).padStart(2, '0')}</span>
                <span class="style-item__name">${escapeHtml(style.name)}</span>
                <span class="style-item__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M6 12h12M13 7l5 5-5 5"/>
                  </svg>
                </span>
              </button>
            </li>`;
        })
        .join('')
    : `<li class="empty">No styles match "<span>${escapeHtml(query)}</span>". Try another search.</li>`;

  const previewMarkup = active
    ? `
      <div class="preview-media">
        <div class="preview-media__frame">
          <img
            id="preview-image"
            class="preview-media__img is-loading"
            src="${escapeHtml(assetUrl(active.image))}"
            alt="${escapeHtml(active.name)} animation style preview"
            width="540"
            height="720"
          />
        </div>
        <p class="preview-media__caption">
          <span class="preview-media__dot" aria-hidden="true"></span>
          <span>Preview / ${escapeHtml(active.name)}</span>
        </p>
      </div>
      <div class="preview-meta">
        <p class="preview-meta__label">About this animation style</p>
        <h2 class="preview-meta__title">${escapeHtml(active.name)}</h2>
        <p class="preview-meta__desc">${escapeHtml(active.description)}</p>
        <ul class="tags" aria-label="Tags">
          ${active.tags.map((t) => `<li class="tag">${escapeHtml(t)}</li>`).join('')}
        </ul>
        ${
          active.recipe
            ? `<details class="recipe">
                <summary class="recipe__summary">Prompt / build recipe</summary>
                <pre class="recipe__body">${escapeHtml(active.recipe)}</pre>
              </details>`
            : ''
        }
        ${
          active.exampleUrl
            ? `<a class="preview-meta__link" href="${escapeHtml(active.exampleUrl)}" target="_blank" rel="noopener noreferrer">View example <span aria-hidden="true">↗</span></a>`
            : `<p class="preview-meta__hint">Know another animation style? <a href="https://github.com/chirag1718/Visual-Style" target="_blank" rel="noopener noreferrer">Add it on GitHub</a>.</p>`
        }
      </div>`
    : `
      <div class="preview-empty">
        <p class="preview-empty__title">Nothing to show</p>
        <p class="preview-empty__desc">Clear the search to see all animation styles.</p>
      </div>`;

  root.innerHTML = `
    <div class="page">
      <header class="site-header">
        <a class="brand" href="#" aria-label="Visual Styles home">
          <span class="brand__mark" aria-hidden="true">VS</span>
          <span class="brand__name">Visual Styles</span>
        </a>
        <p class="site-header__tag">animation styles for reels &amp; shorts</p>
        <a class="gh-link" href="https://github.com/chirag1718/Visual-Style" target="_blank" rel="noopener noreferrer" aria-label="View on GitHub">
          <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
          </svg>
          <span class="gh-link__text">GitHub</span>
        </a>
      </header>

      <main class="layout">
        <section class="list-pane" aria-labelledby="styles-heading">
          <div class="list-pane__head">
            <p class="eyebrow">
              <span class="eyebrow__line" aria-hidden="true"></span>
              <span class="eyebrow__text">The directory</span>
            </p>
            <h1 id="styles-heading" class="page-title">Find your <span class="page-title__serif">animation style.</span></h1>
            <p class="page-lead">An open-source directory of visual animation styles for reels &amp; shorts — game worlds, explainers, minimal graphics, 3D, and more, all buildable with code. Pick a look, grab the recipe, make it yours.</p>
          </div>

          <div class="toolbar">
            <label class="search" for="style-search">
              <span class="search__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>
                </svg>
              </span>
              <input
                id="style-search"
                class="search__input"
                type="search"
                placeholder="Search styles or tags…"
                value="${escapeHtml(query)}"
                autocomplete="off"
                spellcheck="false"
              />
              <kbd class="search__kbd" aria-hidden="true">/</kbd>
            </label>
            <p class="count" aria-live="polite">
              <span class="count__num">${filtered.length}</span>
              <span class="count__label">${filtered.length === 1 ? 'style' : 'styles'}</span>
            </p>
          </div>

          <div class="list-wrap">
            <div class="list-header" aria-hidden="true">
              <span class="list-header__num">No.</span>
              <span class="list-header__name">Style</span>
            </div>
            <ul class="style-list" id="style-list">
              ${listMarkup}
            </ul>
          </div>

          <p class="contribute">
            <span class="contribute__mark" aria-hidden="true">+</span>
            <span>Missing a style? <a class="contribute__link" href="https://github.com/chirag1718/Visual-Style" target="_blank" rel="noopener noreferrer">Add yours on GitHub</a>.</span>
          </p>
        </section>

        <section class="preview-pane" aria-labelledby="preview-heading">
          <div class="preview-pane__head">
            <p class="eyebrow">
              <span class="eyebrow__line" aria-hidden="true"></span>
              <span class="eyebrow__text" id="preview-heading">Preview</span>
            </p>
            <p class="preview-pane__index">${active ? String(filtered.findIndex((s) => s.id === active.id) + 1).padStart(2, '0') : '—'} / ${String(filtered.length).padStart(2, '0')}</p>
          </div>
          <div class="preview-card" id="preview-card">
            ${previewMarkup}
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <p class="site-footer__left">
          <span class="site-footer__brand">Visual Styles</span>
          <span class="site-footer__sep" aria-hidden="true">/</span>
          <span class="site-footer__note">An open-source animation style directory</span>
        </p>
        <a class="credit" href="https://github.com/chirag1718" target="_blank" rel="noopener noreferrer">
          <img class="credit__avatar" src="${escapeHtml(assetUrl('/images/chirag-avatar.png'))}" alt="Chirag" width="36" height="36" loading="lazy" />
          <span class="credit__text">Developed by <strong>Chirag</strong> <span aria-hidden="true">↗</span></span>
        </a>
      </footer>

      <nav class="mobile-nav" aria-label="Browse styles">
        <button type="button" class="mobile-nav__btn" data-step="-1" aria-label="Previous style">
          <span aria-hidden="true">←</span> <span>Prev</span>
        </button>
        <span class="mobile-nav__count" aria-live="polite">${active ? String(filtered.findIndex((s) => s.id === active.id) + 1).padStart(2, '0') : '—'} / ${String(filtered.length).padStart(2, '0')}</span>
        <button type="button" class="mobile-nav__btn" data-step="1" aria-label="Next style">
          <span>Next</span> <span aria-hidden="true">→</span>
        </button>
      </nav>
    </div>
  `;

  wireEvents();
}

function wireEvents(): void {
  const search = document.querySelector<HTMLInputElement>('#style-search');
  if (search) {
    search.addEventListener('input', (e) => {
      query = (e.target as HTMLInputElement).value;
      const cursor = (e.target as HTMLInputElement).selectionStart ?? query.length;
      render();
      const next = document.querySelector<HTMLInputElement>('#style-search');
      if (next) {
        next.focus();
        next.setSelectionRange(cursor, cursor);
      }
    });
  }

  document.querySelectorAll<HTMLButtonElement>('.style-item[data-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (!id || id === activeId) return;
      activeId = id;
      render();
      // On small screens, bring the preview into view after selection.
      if (window.matchMedia('(max-width: 980px)').matches) {
        document.querySelector('.preview-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        // keep focus on the newly active item for keyboard flow
        const activeBtn = document.querySelector<HTMLButtonElement>(`.style-item[data-id="${CSS.escape(id)}"]`);
        activeBtn?.focus();
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.mobile-nav__btn[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stepStyle(Number(btn.dataset.step));
      if (window.matchMedia('(max-width: 980px)').matches) {
        document.querySelector('.preview-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const img = document.querySelector<HTMLImageElement>('#preview-image');
  if (img) {
    const markLoaded = () => img.classList.remove('is-loading');
    if (img.complete) markLoaded();
    else img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', () => {
      img.classList.remove('is-loading');
      img.alt = 'Preview image could not be loaded';
    }, { once: true });
  }
}

function stepStyle(step: number): void {
  const filtered = getFiltered();
  if (filtered.length === 0) return;
  const currentIndex = filtered.findIndex((s) => s.id === activeId);
  const nextIndex = (currentIndex + step + filtered.length) % filtered.length;
  const next = filtered[nextIndex];
  if (!next || next.id === activeId) return;
  activeId = next.id;
  render();
}

// Keyboard shortcuts: "/" focuses search, ArrowUp/Down/Left/Right moves selection.
document.addEventListener('keydown', (e) => {
  const target = e.target as HTMLElement | null;
  const tag = target?.tagName?.toLowerCase();
  const typing = tag === 'input' || tag === 'textarea' || target?.isContentEditable;

  if (e.key === '/' && !typing) {
    e.preventDefault();
    document.querySelector<HTMLInputElement>('#style-search')?.focus();
    return;
  }

  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !typing) {
    e.preventDefault();
    stepStyle(e.key === 'ArrowRight' ? 1 : -1);
    return;
  }

  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !typing) {
    const filtered = getFiltered();
    if (filtered.length === 0) return;
    const currentIndex = filtered.findIndex((s) => s.id === activeId);
    const delta = e.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = Math.min(Math.max(currentIndex + delta, 0), filtered.length - 1);
    const next = filtered[nextIndex];
    if (next && next.id !== activeId) {
      e.preventDefault();
      activeId = next.id;
      render();
      const activeBtn = document.querySelector<HTMLButtonElement>(`.style-item[data-id="${CSS.escape(next.id)}"]`);
      activeBtn?.focus();
    }
  }
});

render();
