/**
 * Casual client-side deterrents (right-click, DevTools/Save/View-Source hotkeys, drag, print).
 * Note: Cannot stop pre-opened DevTools, view-source:, curl, or browser extensions over HTTPS.
 */
let installed = false;

function isEditableTarget(target) {
  if (!(target instanceof Element)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export function installSiteGuard() {
  if (installed || typeof window === 'undefined' || typeof document === 'undefined') return;
  installed = true;

  document.addEventListener('contextmenu', (e) => {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener('dragstart', (e) => {
    const tag = e.target instanceof Element ? e.target.tagName : '';
    if (tag === 'IMG' || tag === 'SVG' || !isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  for (const evt of ['copy', 'cut']) {
    document.addEventListener(evt, (e) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    const ctrl = e.ctrlKey || e.metaKey;

    if (e.key === 'F12') {
      e.preventDefault();
      return;
    }
    if (ctrl && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 'k')) {
      e.preventDefault();
      return;
    }
    if (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u')) {
      e.preventDefault();
      return;
    }
    if (ctrl && !e.shiftKey && (key === 'u' || key === 's' || key === 'p')) {
      e.preventDefault();
      return;
    }
    if (ctrl && !e.shiftKey && (key === 'c' || key === 'a') && !isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });
}

installSiteGuard();
