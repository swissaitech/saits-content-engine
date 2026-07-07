/* @ds-bundle: {"format":3,"namespace":"LastOSSkeletonDesignSystem_ceda85","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Pill","sourcePath":"components/core/Pill.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"FileChip","sourcePath":"components/data/FileChip.jsx"},{"name":"MatchBar","sourcePath":"components/data/MatchBar.jsx"},{"name":"MetricCard","sourcePath":"components/data/MetricCard.jsx"},{"name":"Drawer","sourcePath":"components/feedback/Drawer.jsx"},{"name":"ChipSelect","sourcePath":"components/forms/ChipSelect.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Toggle","sourcePath":"components/forms/Toggle.jsx"}],"sourceHashes":{"assets/lastos-icons.js":"94c5074daf5c","components/core/Avatar.jsx":"935036193d89","components/core/Button.jsx":"747c4cdfa0d1","components/core/Icon.jsx":"30e469a1f124","components/core/Pill.jsx":"8eeb68085d02","components/data/DataTable.jsx":"a71acd2d48f3","components/data/FileChip.jsx":"3e5ce28db4e8","components/data/MatchBar.jsx":"2b7f748dea9f","components/data/MetricCard.jsx":"e73f77f5a401","components/feedback/Drawer.jsx":"1f3bb0fc07d6","components/forms/ChipSelect.jsx":"6b0becac273c","components/forms/Input.jsx":"be340a8e69fb","components/forms/Toggle.jsx":"ff68ab1eb2bd","ui_kits/skeleton_workspace/skeleton-app.jsx":"1932c8088fb3","ui_kits/skeleton_workspace/skeleton-board.jsx":"99fa153b3b6b","ui_kits/skeleton_workspace/skeleton-data.jsx":"e5924ca09b81","ui_kits/skeleton_workspace/skeleton-kit.jsx":"9ff2c4c0a909","ui_kits/skeleton_workspace/skeleton-library.jsx":"29cfccae1bdb","ui_kits/skeleton_workspace/skeleton-sources.jsx":"68275ba2927c","ui_kits/skeleton_workspace/skeleton-ui.jsx":"4b5b969aebdf","uploads/lastos-icons.js":"94c5074daf5c","uploads/skeleton-app.jsx":"1932c8088fb3","uploads/skeleton-board.jsx":"99fa153b3b6b","uploads/skeleton-data.jsx":"e5924ca09b81","uploads/skeleton-kit.jsx":"9ff2c4c0a909","uploads/skeleton-library.jsx":"29cfccae1bdb","uploads/skeleton-sources.jsx":"68275ba2927c","uploads/skeleton-ui.jsx":"4b5b969aebdf"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LastOSSkeletonDesignSystem_ceda85 = window.LastOSSkeletonDesignSystem_ceda85 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/lastos-icons.js
try { (() => {
/* ============================================================
   LastOS · Icon Library
   Modern line-icons, 24×24 grid, 2px stroke, round caps.
   API:
     LOIcons.svg('map-pin', 20)  -> <svg> string
     LOIcons.render(root?)       -> hydrate all [data-icon] in root
     LOIcons.list                -> grouped catalogue
   Inline use: <i class="lo-ic" data-icon="search"></i>
   ============================================================ */
(function (global) {
  // Each value = inner markup of a 0 0 24 24 viewBox icon.
  const P = {
    /* —— Navigation & UI —— */
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    'dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    'menu': '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'list': '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    'filter': '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    'sliders': '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    'plus': '<path d="M5 12h14M12 5v14"/>',
    'minus': '<path d="M5 12h14"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'x': '<path d="M18 6 6 18M6 6l12 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    'arrow-up-right': '<path d="M7 7h10v10M7 17 17 7"/>',
    'more': '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    'external': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'eye': '<path d="M2.1 12.3a1 1 0 0 1 0-.6 10.8 10.8 0 0 1 19.9 0 1 1 0 0 1 0 .6 10.8 10.8 0 0 1-19.9 0"/><circle cx="12" cy="12" r="3"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    /* —— Real Estate & GIS —— */
    'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'map': '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    'building': '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
    'home-plot': '<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M10 21v-6h4v6"/>',
    'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    'ruler': '<path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z"/><path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'locate': '<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/>',
    'navigation': '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    'key': '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
    /* —— Data & Insights —— */
    'pie-chart': '<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    'bar-chart': '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
    'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h5"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    'folder': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    'briefcase': '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    'tag': '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    'bookmark': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    /* —— Communication & Workflow —— */
    'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'send': '<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.02.94l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'calendar': '<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/>',
    'refresh': '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    'pencil': '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'trash': '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    /* —— Status —— */
    'check-circle': '<path d="M21.8 10A10 10 0 1 1 17 3.34"/><path d="m9 11 3 3L22 4"/>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    'help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'
  };
  const GROUPS = [{
    name: 'Navigation & UI',
    icons: ['search', 'home', 'dashboard', 'menu', 'grid', 'list', 'settings', 'bell', 'filter', 'sliders', 'plus', 'minus', 'check', 'x', 'chevron-down', 'chevron-right', 'chevron-left', 'arrow-right', 'arrow-up-right', 'more', 'external', 'eye', 'lock', 'sun', 'moon']
  }, {
    name: 'Real Estate & GIS',
    icons: ['map-pin', 'map', 'building', 'building-2', 'home-plot', 'layers', 'ruler', 'target', 'locate', 'navigation', 'globe', 'compass', 'key']
  }, {
    name: 'Data & Insights',
    icons: ['pie-chart', 'bar-chart', 'trending-up', 'database', 'file-text', 'folder', 'briefcase', 'tag', 'bookmark', 'star', 'flag', 'shield']
  }, {
    name: 'Communication & Workflow',
    icons: ['mail', 'send', 'phone', 'calendar', 'clock', 'link', 'download', 'upload', 'refresh', 'pencil', 'copy', 'trash', 'user', 'users']
  }, {
    name: 'Status',
    icons: ['check-circle', 'alert-triangle', 'info', 'x-circle', 'help']
  }];
  function svg(name, size) {
    const inner = P[name];
    if (!inner) return '';
    const s = size || 24;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }
  function render(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (el) {
      if (el.dataset.iconDone) return;
      const inner = P[el.dataset.icon];
      if (!inner) return;
      el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="100%" height="100%" aria-hidden="true">' + inner + '</svg>';
      el.dataset.iconDone = '1';
    });
  }
  global.LOIcons = {
    paths: P,
    list: GROUPS,
    svg: svg,
    render: render,
    names: Object.keys(P)
  };
  if (document.readyState !== 'loading') render();else document.addEventListener('DOMContentLoaded', function () {
    render();
  });
})(window);
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/lastos-icons.js", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
/**
 * Avatar — round monogram chip. Pass initials, or a name to derive them.
 * Ink fill, paper text — matches the sidebar user block.
 */
function Avatar({
  name,
  initials,
  size = 30
}) {
  const text = initials || (name ? name.split(' ').map(p => p[0]).join('').slice(0, 2) : '');
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: 'var(--ink)',
      color: 'var(--app-bg)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: Math.round(size * 0.37),
      fontWeight: 600,
      letterSpacing: '0.02em',
      flexShrink: 0
    }
  }, text);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
/**
 * Icon — renders a LastOS line-icon by name via the LOIcons library.
 * Requires lastos-icons.js to be loaded on the page (window.LOIcons).
 * 24×24 grid, 2px stroke, round caps; inherits `currentColor`.
 */
function Icon({
  name,
  size = 16,
  style,
  className
}) {
  const svg = typeof window !== 'undefined' && window.LOIcons ? window.LOIcons.svg(name, size) : '';
  return /*#__PURE__*/React.createElement("span", {
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: svg
    }
  });
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the LastOS action button.
 * Kinds: primary (ink fill → forest on hover), secondary (outline), ghost (text).
 * Optional leading/trailing icon by LOIcons name.
 */
function Button({
  kind = 'secondary',
  icon,
  iconRight,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    className: 'btn ' + kind
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: 14
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Pill.jsx
try { (() => {
/**
 * Pill — compact status/category badge with an optional leading dot.
 * Tones map to the categorical palette: rust (accent), green, amber, plain.
 */
function Pill({
  tone = 'plain',
  mono,
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: 'pill' + (tone && tone !== 'plain' ? ' ' + tone : ''),
    style: mono ? {
      fontFamily: 'var(--font-mono)'
    } : undefined
  }, tone && tone !== 'plain' && /*#__PURE__*/React.createElement("span", {
    className: "d"
  }), children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Pill.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
/**
 * DataTable — grid-driven table. `cols` define layout; cells render either
 * via `renderCell(row,col)` or fall back to row[col.key].
 * col: { key, label, align?, mono?, grow?, width? }
 */
function DataTable({
  cols,
  rows,
  renderCell
}) {
  const tmpl = cols.map(c => c.width ? c.width : c.grow ? c.grow + 'fr' : '1fr').join(' ');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-soft)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: tmpl,
      padding: '12px 18px',
      background: 'var(--hover)',
      fontSize: 11,
      fontFamily: 'var(--font-mono)',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--ink-faint)'
    }
  }, cols.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      textAlign: c.align || 'left'
    }
  }, c.label))), rows.map((r, ri) => /*#__PURE__*/React.createElement("div", {
    key: ri,
    style: {
      display: 'grid',
      gridTemplateColumns: tmpl,
      padding: '14px 18px',
      borderTop: '1px solid var(--border-soft)',
      alignItems: 'center',
      fontSize: 13
    }
  }, cols.map((c, ci) => /*#__PURE__*/React.createElement("div", {
    key: ci,
    style: {
      textAlign: c.align || 'left',
      color: c.mono ? 'var(--ink-mid)' : undefined,
      fontFamily: c.mono ? 'var(--font-mono)' : undefined,
      fontSize: c.mono ? 11.5 : undefined
    }
  }, renderCell ? renderCell(r, c) : r[c.key])))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/data/FileChip.jsx
try { (() => {
const EXT_COLORS = {
  PDF: 'var(--error)',
  XLSX: 'var(--green)',
  DOCX: 'var(--rust)',
  DWG: 'var(--amber)',
  IFC: 'var(--amber)'
};

/**
 * FileChip — a downloadable file row: color-coded extension tag, name,
 * optional size, download glyph. Border becomes accent on hover.
 */
function FileChip({
  name,
  kind,
  size,
  onClick
}) {
  const ext = (kind || name.split('.').pop()).toUpperCase();
  const col = EXT_COLORS[ext] || 'var(--ink-mid)';
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    title: name,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 12px',
      borderRadius: 8,
      cursor: 'pointer',
      width: '100%',
      textAlign: 'left',
      background: 'var(--surface)',
      border: '1px solid ' + (hover ? 'var(--rust)' : 'var(--border-soft)'),
      transition: 'border-color 120ms'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 9.5,
      fontWeight: 600,
      padding: '2px 5px',
      borderRadius: 4,
      border: '1px solid',
      color: col,
      borderColor: 'color-mix(in srgb,' + col + ' 36%, transparent)',
      flexShrink: 0
    }
  }, ext), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      fontSize: 12.5,
      color: 'var(--ink)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, name), size && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10.5,
      color: 'var(--ink-faint)',
      flexShrink: 0
    }
  }, size), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "download",
    size: 13,
    style: {
      color: 'var(--ink-faint)'
    }
  }));
}
Object.assign(__ds_scope, { FileChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/FileChip.jsx", error: String((e && e.message) || e) }); }

// components/data/MatchBar.jsx
try { (() => {
/**
 * MatchBar — horizontal score meter + percent. Color steps by value:
 * ≥85 green, ≥70 amber, else muted.
 */
function MatchBar({
  value,
  w = 46
}) {
  const tone = value >= 85 ? 'var(--green)' : value >= 70 ? 'var(--amber)' : 'var(--ink-soft)';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: w,
      height: 5,
      borderRadius: 999,
      background: 'var(--hover)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: value + '%',
      height: '100%',
      background: tone,
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11.5,
      fontWeight: 600,
      color: tone
    }
  }, value, "%"));
}
Object.assign(__ds_scope, { MatchBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/MatchBar.jsx", error: String((e && e.message) || e) }); }

// components/data/MetricCard.jsx
try { (() => {
/**
 * MetricCard — a single KPI: label + optional icon, big display numeral,
 * and an optional delta (green up / red down).
 */
function MetricCard({
  label,
  value,
  delta,
  deltaTone,
  icon
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
      fontSize: 12.5,
      color: 'var(--ink-mid)'
    }
  }, /*#__PURE__*/React.createElement("span", null, label), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14,
    style: {
      color: 'var(--ink-faint)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 36,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1
    }
  }, value), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11.5,
      fontWeight: 600,
      color: deltaTone === 'down' ? 'var(--error)' : 'var(--green)'
    }
  }, delta)));
}
Object.assign(__ds_scope, { MetricCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/MetricCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Drawer.jsx
try { (() => {
/**
 * Drawer — right-side slide-over panel with a dimmed backdrop.
 * Closes on Escape and backdrop click. Children mount only while open.
 */
function Drawer({
  open,
  onClose,
  children,
  width = 540
}) {
  React.useEffect(() => {
    const h = e => {
      if (e.key === 'Escape') onClose && onClose();
    };
    if (open) window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(var(--shadow-rgb), 0.34)',
      opacity: open ? 1 : 0,
      pointerEvents: open ? 'auto' : 'none',
      transition: 'opacity 200ms',
      zIndex: 900
    }
  }), /*#__PURE__*/React.createElement("aside", {
    style: {
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width,
      maxWidth: '92vw',
      background: 'var(--app-bg)',
      borderLeft: '1px solid var(--border)',
      boxShadow: '-16px 0 48px rgba(var(--shadow-rgb), 0.18)',
      transform: open ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 240ms cubic-bezier(0.4,0,0.2,1)',
      zIndex: 901
    }
  }, open && children));
}
Object.assign(__ds_scope, { Drawer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Drawer.jsx", error: String((e && e.message) || e) }); }

// components/forms/ChipSelect.jsx
try { (() => {
/**
 * ChipSelect — pill-shaped multi-select chip. When `on`, fills with the
 * accent and shows a check; otherwise shows its optional icon.
 */
function ChipSelect({
  label,
  on = false,
  onClick,
  icon
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 30,
      padding: '0 12px',
      borderRadius: 999,
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: 12.5,
      fontWeight: 500,
      transition: 'all 120ms',
      background: on ? 'var(--rust)' : 'var(--surface-low)',
      border: '1px solid ' + (on ? 'var(--rust)' : 'var(--border-soft)'),
      color: on ? 'var(--app-bg)' : 'var(--ink-mid)'
    }
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 12
  }), icon && !on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 12
  }), label);
}
Object.assign(__ds_scope, { ChipSelect });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ChipSelect.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — labelled text field. Mono uppercase label above an 8px-radius
 * box; border becomes the accent on focus. Set `textarea` for multiline.
 */
function Input({
  label,
  textarea,
  style,
  ...rest
}) {
  const base = {
    height: textarea ? 'auto' : 38,
    padding: textarea ? 12 : '0 12px',
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    color: 'var(--ink)',
    fontFamily: 'var(--font-body)',
    fontSize: textarea ? 12.5 : 13,
    lineHeight: textarea ? 1.55 : undefined,
    outline: 'none',
    resize: textarea ? 'vertical' : undefined,
    width: '100%',
    ...style
  };
  const field = textarea ? /*#__PURE__*/React.createElement("textarea", _extends({
    style: base
  }, rest)) : /*#__PURE__*/React.createElement("input", _extends({
    style: base
  }, rest));
  if (!label) return field;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10.5,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      color: 'var(--ink-faint)'
    }
  }, label), field);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Toggle.jsx
try { (() => {
/**
 * Toggle — on/off switch. Track turns green when on; knob slides right.
 * Controlled: pass `on` and an `onChange`/`onClick` handler.
 */
function Toggle({
  on = false,
  onChange,
  onClick,
  disabled
}) {
  const handle = onChange ? () => onChange(!on) : onClick;
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": on,
    disabled: disabled,
    onClick: handle,
    style: {
      width: 38,
      height: 22,
      borderRadius: 999,
      border: 0,
      padding: 0,
      position: 'relative',
      cursor: disabled ? 'default' : 'pointer',
      flexShrink: 0,
      background: on ? 'var(--green)' : 'var(--border)',
      opacity: disabled ? 0.5 : 1,
      transition: 'background 160ms'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: 3,
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
      transform: on ? 'translateX(16px)' : 'none',
      transition: 'transform 160ms'
    }
  }));
}
Object.assign(__ds_scope, { Toggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Toggle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/skeleton_workspace/skeleton-app.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — app root.
// LOCKED STRUCTURE — do not change per solution. Only swap nav LABELS + data.
// Rail 1 = collapsed main LastOS nav (los logo). Rail 2 = this workspace's
// sub-nav (same .sb style). Then topbar · content · bottombar.

// Workspace pages — rename labels per solution; keep 3 views + the views map.
const NAV = [{
  id: 'sources',
  label: 'Quellen',
  icon: 'globe',
  view: 'SourcesView'
}, {
  id: 'library',
  label: 'Bibliothek & Rahmen',
  icon: 'database',
  view: 'LibraryView'
}, {
  id: 'board',
  label: 'Board',
  icon: 'grid',
  view: 'BoardView',
  badge: '10'
}];

// Canonical LastOS main categories (don't change).
const MAIN_NAV = [{
  id: 'aktiv',
  label: 'Aktiv',
  icon: 'grid'
}, {
  id: 'agents',
  label: 'Multi-Agents',
  icon: 'users',
  active: true
}, {
  id: 'connectors',
  label: 'Connectors',
  icon: 'link'
}];

/* ---- Rail 1: collapsed main LastOS navigation ---- */
function MainRail({
  open,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "sb lo-rail" + (open ? " open" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "lo-rail-top"
  }, open ? /*#__PURE__*/React.createElement("span", {
    className: "sb-wordmark",
    role: "img",
    "aria-label": "LastOS"
  }) : /*#__PURE__*/React.createElement("img", {
    className: "sk-logo",
    src: window.__resources && window.__resources.losLogo || "los-logo.png",
    alt: "LastOS"
  }), /*#__PURE__*/React.createElement("button", {
    className: "sk-collapse",
    onClick: onToggle,
    title: open ? 'Einklappen' : 'Ausklappen',
    "aria-label": "Hauptmen\xFC ein-/ausklappen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: open ? 'chevron-left' : 'chevron-right',
    size: 15
  }))), /*#__PURE__*/React.createElement("button", {
    className: "sb-cta",
    title: "Workflow / Agent"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "plus",
    size: 13
  }), /*#__PURE__*/React.createElement("span", {
    className: "sk-lbl"
  }, "Workflow / Agent")), /*#__PURE__*/React.createElement("nav", {
    className: "sb-nav"
  }, MAIN_NAV.map(n => /*#__PURE__*/React.createElement("button", {
    key: n.id,
    className: "sb-item" + (n.active ? " active" : ""),
    title: n.label
  }, /*#__PURE__*/React.createElement(Ic, {
    name: n.icon,
    size: 17
  }), /*#__PURE__*/React.createElement("span", {
    className: "sk-lbl",
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, n.label)))), /*#__PURE__*/React.createElement("div", {
    className: "sb-user",
    title: "Account"
  }, /*#__PURE__*/React.createElement("span", {
    className: "av"
  }, "RV"), /*#__PURE__*/React.createElement("div", {
    className: "who sk-lbl"
  }, /*#__PURE__*/React.createElement("span", {
    className: "name"
  }, "Vorname Name"), /*#__PURE__*/React.createElement("span", {
    className: "role"
  }, "Organisation")), /*#__PURE__*/React.createElement(Ic, {
    name: "more",
    size: 14,
    style: {
      color: 'var(--ink-faint)'
    },
    className: "sk-lbl"
  })));
}

/* ---- Rail 2: this workspace's sub-nav (same .sb style) ---- */
function WorkspaceRail({
  active,
  onNav
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "sb sk-ws"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-ws-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-ws-kicker"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "users",
    size: 12
  }), " Multi-Agents"), /*#__PURE__*/React.createElement("div", {
    className: "sk-ws-title"
  }, "Workspace"), /*#__PURE__*/React.createElement("div", {
    className: "sk-ws-tag"
  }, "Skeleton")), /*#__PURE__*/React.createElement("button", {
    className: "sb-cta"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "plus",
    size: 13
  }), " Neuer Vorgang"), /*#__PURE__*/React.createElement("nav", {
    className: "sb-nav"
  }, NAV.map(n => /*#__PURE__*/React.createElement("button", {
    key: n.id,
    className: "sb-item" + (active === n.id ? " active" : ""),
    onClick: () => onNav(n.id),
    title: n.label
  }, /*#__PURE__*/React.createElement(Ic, {
    name: n.icon,
    size: 17
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, n.label), n.badge && /*#__PURE__*/React.createElement("span", {
    className: "sk-navbadge"
  }, n.badge)))), /*#__PURE__*/React.createElement("div", {
    className: "sk-flow-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-sb-section"
  }, "Pipeline-Flow"), /*#__PURE__*/React.createElement("div", {
    className: "sk-flow"
  }, ['Quelle', 'Rahmen', 'Eintrag', 'Aktion', 'Abschluss'].map((s, i, a) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: s
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-flow-step"
  }, s), i < a.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "sk-flow-arr"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "chevron-right",
    size: 11
  })))))));
}
function ThemeToggle({
  theme,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "theme-toggle"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tt-label"
  }, "Theme"), ['light', 'dark'].map(m => /*#__PURE__*/React.createElement("button", {
    key: m,
    className: theme === m ? 'on' : '',
    onClick: () => onChange(m)
  }, /*#__PURE__*/React.createElement(Ic, {
    name: m === 'light' ? 'sun' : 'moon',
    size: 13
  }), m === 'light' ? 'Light' : 'Dark')));
}
const VIEWS = {
  SourcesView,
  LibraryView,
  BoardView
};
function SkeletonApp() {
  const [active, setActive] = React.useState(() => localStorage.getItem('sk-nav') || 'sources');
  const [theme, setTheme] = React.useState(() => localStorage.getItem('lastos-kit-theme') || 'light');
  const [mainOpen, setMainOpen] = React.useState(() => localStorage.getItem('sk-mainopen') === '1');
  React.useEffect(() => {
    if (theme === 'dark') document.body.dataset.theme = 'dark';else delete document.body.dataset.theme;
    localStorage.setItem('lastos-kit-theme', theme);
  }, [theme]);
  React.useEffect(() => {
    localStorage.setItem('sk-nav', active);
  }, [active]);
  React.useEffect(() => {
    localStorage.setItem('sk-mainopen', mainOpen ? '1' : '0');
  }, [mainOpen]);
  const nav = NAV.find(n => n.id === active) || NAV[0];
  const View = VIEWS[nav.view];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "shell sk-shell" + (mainOpen ? " mainopen" : "")
  }, /*#__PURE__*/React.createElement(MainRail, {
    open: mainOpen,
    onToggle: () => setMainOpen(o => !o)
  }), /*#__PURE__*/React.createElement(WorkspaceRail, {
    active: active,
    onNav: setActive
  }), /*#__PURE__*/React.createElement("div", {
    className: "main"
  }, /*#__PURE__*/React.createElement("header", {
    className: "topbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "crumb"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "MULTI-AGENTS"), /*#__PURE__*/React.createElement(Ic, {
    name: "chevron-right",
    size: 13,
    style: {
      color: 'var(--ink-faint)'
    }
  }), /*#__PURE__*/React.createElement("span", null, "Workspace"), /*#__PURE__*/React.createElement(Ic, {
    name: "chevron-right",
    size: 13,
    style: {
      color: 'var(--ink-faint)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-mid)',
      fontWeight: 500
    }
  }, nav.label)), /*#__PURE__*/React.createElement("input", {
    className: "search",
    placeholder: "Eintrag, Organisation oder Ort suchen\u2026"
  }), /*#__PURE__*/React.createElement("div", {
    className: "top-right"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn has-dot",
    "aria-label": "Benachrichtigungen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "bell",
    size: 16
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    "aria-label": "Einstellungen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "settings",
    size: 16
  })))), /*#__PURE__*/React.createElement("main", {
    className: "content",
    key: active
  }, /*#__PURE__*/React.createElement(View, null)), /*#__PURE__*/React.createElement("footer", {
    className: "bottombar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "heartbeat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " 4 Quellen live \xB7 letzter Lauf vor 1 Min"), /*#__PURE__*/React.createElement("div", {
    className: "spacer",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "link"
  }, "Sync"), /*#__PURE__*/React.createElement("div", {
    className: "link"
  }, "CRM"), /*#__PURE__*/React.createElement("div", {
    className: "link"
  }, "Audit Log")))), /*#__PURE__*/React.createElement(ThemeToggle, {
    theme: theme,
    onChange: setTheme
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(SkeletonApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/skeleton_workspace/skeleton-app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/skeleton_workspace/skeleton-board.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — Page 3: Board (kanban + drawer).
// Sales/processing pipeline; drag cards between stages. The drawer carries
// record data, generated files, a prepared (editable) message, action buttons
// and mirror toggles for external connectors.

function ItemCard({
  item,
  onOpen,
  onDragStart
}) {
  const t = SK_CATS[item.cat];
  return /*#__PURE__*/React.createElement("div", {
    className: "sk-card",
    draggable: true,
    onDragStart: e => onDragStart(e, item.id),
    onClick: () => onOpen(item)
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-card-flag",
    style: {
      color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})`
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: t.icon,
    size: 13
  }), t.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13.5,
      lineHeight: 1.25
    }
  }, item.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)',
      marginTop: 4
    }
  }, item.org, " \xB7 ", item.loc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12,
      fontWeight: 600
    }
  }, fmtShort(item.value)), /*#__PURE__*/React.createElement(MatchBar, {
    value: item.match,
    w: 36
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
      paddingTop: 10,
      borderTop: '1px solid var(--border-soft)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 10.5,
      color: 'var(--ink-faint)'
    }
  }, item.id), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, item.files.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 10.5,
      color: 'var(--ink-faint)'
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "folder",
    size: 11
  }), item.files.length), /*#__PURE__*/React.createElement("span", {
    className: "sk-ava",
    style: {
      width: 22,
      height: 22,
      fontSize: 9.5
    }
  }, item.owner))));
}
function ItemDrawer({
  item,
  onClose
}) {
  const [tab, setTab] = React.useState('overview');
  const [msg, setMsg] = React.useState('');
  const [mirrors, setMirrors] = React.useState({
    planner: true,
    crm: false
  });
  React.useEffect(() => {
    if (item) {
      setTab('overview');
      setMsg(`Guten Tag ${item.contact.name},\n\nwir haben „${item.title}" (${item.org}) erfasst und möchten unser Interesse anmelden.\n\nFreundliche Grüsse`);
    }
  }, [item]);
  if (!item) return null;
  const t = SK_CATS[item.cat];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-drawer-head"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-card-flag",
    style: {
      color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})`,
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: t.icon,
    size: 13
  }), t.label), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose,
    "aria-label": "Schliessen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 23,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.15,
      margin: '8px 0 0'
    }
  }, item.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--ink-mid)',
      marginTop: 6
    }
  }, item.org, " \xB7 ", item.loc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat-l"
  }, "Wert"), fmtShort(item.value)), /*#__PURE__*/React.createElement("span", {
    className: "sk-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat-l"
  }, "Schwelle"), fmtShort(item.threshold)), /*#__PURE__*/React.createElement("span", {
    className: "sk-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat-l"
  }, "Treffer"), item.match, "%"), /*#__PURE__*/React.createElement("span", {
    className: "sk-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat-l"
  }, "Frist"), item.date))), /*#__PURE__*/React.createElement("div", {
    className: "sk-drawer-tabs"
  }, [['overview', 'Übersicht'], ['files', 'Dateien'], ['message', 'Nachricht']].map(([id, lbl]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: "sk-dtab" + (tab === id ? " on" : ""),
    onClick: () => setTab(id)
  }, lbl))), /*#__PURE__*/React.createElement("div", {
    className: "sk-drawer-body"
  }, tab === 'overview' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-contact"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-ava"
  }, item.contact.name.split(' ').map(p => p[0]).join('').slice(0, 2)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, item.contact.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, item.contact.role)), /*#__PURE__*/React.createElement("a", {
    className: "mono",
    href: `mailto:${item.contact.email}`,
    style: {
      fontSize: 11.5,
      color: 'var(--rust)'
    }
  }, item.contact.email)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label",
    style: {
      marginBottom: 8
    }
  }, "Externe Spiegelung"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-mirror"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-mirror-ic"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "grid",
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, "Task-Board"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, "Aufgabe spiegeln")), /*#__PURE__*/React.createElement(Toggle, {
    on: mirrors.planner,
    onClick: () => setMirrors(m => ({
      ...m,
      planner: !m.planner
    }))
  })), /*#__PURE__*/React.createElement("div", {
    className: "sk-mirror"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-mirror-ic"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "users",
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, "CRM"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, "Kontakt & Vorgang spiegeln")), /*#__PURE__*/React.createElement(Toggle, {
    on: mirrors.crm,
    onClick: () => setMirrors(m => ({
      ...m,
      crm: !m.crm
    }))
  }))))), tab === 'files' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label",
    style: {
      marginBottom: 4
    }
  }, "Generierte Dateien"), item.files.map((f, i) => /*#__PURE__*/React.createElement(FileChip, {
    key: i,
    name: f
  })), item.files.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--ink-faint)',
      fontSize: 13
    }
  }, "Noch keine Dateien generiert.")), tab === 'message' && /*#__PURE__*/React.createElement("div", {
    className: "sk-field"
  }, /*#__PURE__*/React.createElement("span", null, "Vorbereitete Nachricht"), /*#__PURE__*/React.createElement("textarea", {
    className: "sk-input sk-textarea",
    style: {
      minHeight: 220
    },
    value: msg,
    onChange: e => setMsg(e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sk-drawer-foot"
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "send"
  }, "Anfrage senden"), /*#__PURE__*/React.createElement(Btn, {
    icon: "calendar"
  }, "Termin vereinbaren"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    icon: "more",
    "aria-label": "Mehr"
  })));
}
function BoardView() {
  const [items, setItems] = React.useState(SK_ITEMS);
  const [drag, setDrag] = React.useState(null);
  const [over, setOver] = React.useState(null);
  const [open, setOpen] = React.useState(null);
  const onDragStart = (e, id) => {
    setDrag(id);
    e.dataTransfer.effectAllowed = 'move';
  };
  const onDrop = stageId => {
    if (drag) setItems(it => it.map(i => i.id === drag ? {
      ...i,
      stage: stageId
    } : i));
    setDrag(null);
    setOver(null);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    eyebrow: "Board",
    title: "Vorgangs-Board",
    subtitle: "Pipeline der erfassten Eintr\xE4ge. Karten zwischen Phasen ziehen; \xF6ffnen f\xFCr Daten, Dateien, Nachricht und externe Spiegelung.",
    right: /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      icon: "plus"
    }, "Neuer Eintrag")
  }), /*#__PURE__*/React.createElement("div", {
    className: "sk-board"
  }, SK_STAGES.map(st => {
    const cards = items.filter(i => i.stage === st.id);
    return /*#__PURE__*/React.createElement("div", {
      key: st.id,
      className: "sk-col" + (over === st.id ? " over" : ""),
      onDragOver: e => {
        e.preventDefault();
        setOver(st.id);
      },
      onDragLeave: () => setOver(o => o === st.id ? null : o),
      onDrop: () => onDrop(st.id)
    }, /*#__PURE__*/React.createElement("div", {
      className: "sk-col-head"
    }, /*#__PURE__*/React.createElement(Pill, {
      tone: st.tone
    }, st.name), /*#__PURE__*/React.createElement("span", {
      className: "sk-col-count"
    }, cards.length)), /*#__PURE__*/React.createElement("div", {
      className: "sk-col-body"
    }, cards.map(c => /*#__PURE__*/React.createElement(ItemCard, {
      key: c.id,
      item: c,
      onOpen: setOpen,
      onDragStart: onDragStart
    })), cards.length === 0 && /*#__PURE__*/React.createElement("div", {
      className: "sk-col-empty"
    }, "Hierher ziehen")));
  })), /*#__PURE__*/React.createElement(Drawer, {
    open: !!open,
    onClose: () => setOpen(null),
    width: 540
  }, /*#__PURE__*/React.createElement(ItemDrawer, {
    item: open,
    onClose: () => setOpen(null)
  })));
}
window.BoardView = BoardView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/skeleton_workspace/skeleton-board.jsx", error: String((e && e.message) || e) }); }

// ui_kits/skeleton_workspace/skeleton-data.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — neutral mock data layer.
// THE ONLY FILE YOU SWAP per solution. Keep the SHAPES, replace the nouns.
// One shared dataset for all three pages. Exposed on window (SK_*) so each
// babel script can read it.

/* ============ Category vocabulary (drives color coding) ============ */
// Replace labels/icons per solution; keep 4–8 keys with a tone each.
const CATS = {
  core: {
    label: 'Kategorie A',
    tone: 'green',
    icon: 'layers'
  },
  ext: {
    label: 'Kategorie B',
    tone: 'rust',
    icon: 'grid'
  },
  ops: {
    label: 'Kategorie C',
    tone: 'amber',
    icon: 'briefcase'
  },
  arch: {
    label: 'Kategorie D',
    tone: 'plain',
    icon: 'database'
  },
  flow: {
    label: 'Kategorie E',
    tone: 'green',
    icon: 'refresh'
  },
  signal: {
    label: 'Kategorie F',
    tone: 'rust',
    icon: 'star'
  }
};

/* ============ Sources / Connectors (page 1 master list) ============ */
const SOURCES = [{
  id: 'src-a',
  name: 'Quelle Alpha',
  region: 'R1',
  kind: 'Eingehender Datenstrom',
  host: 'alpha.example.com',
  on: true,
  status: 'live',
  foundToday: 7,
  total: 412,
  every: '15 Min',
  last: 'vor 4 Min'
}, {
  id: 'src-b',
  name: 'Quelle Beta',
  region: 'R1',
  kind: 'Externer Feed',
  host: 'beta.example.com',
  on: true,
  status: 'live',
  foundToday: 3,
  total: 189,
  every: '30 Min',
  last: 'vor 12 Min'
}, {
  id: 'src-c',
  name: 'Quelle Gamma',
  region: 'R2',
  kind: 'Öffentliches Register',
  host: 'gamma.example.org',
  on: true,
  status: 'live',
  foundToday: 11,
  total: 837,
  every: '1 Std',
  last: 'vor 22 Min'
}, {
  id: 'src-d',
  name: 'Quelle Delta',
  region: 'R2',
  kind: 'Sekundärer Feed',
  host: 'delta.example.org',
  on: false,
  status: 'paused',
  foundToday: 0,
  total: 256,
  every: '1 Std',
  last: 'vor 2 Tagen'
}, {
  id: 'src-x',
  name: 'Provider X',
  region: 'R3',
  kind: 'API · Webhook-Pipeline',
  host: 'api.providerx.io',
  on: true,
  status: 'live',
  foundToday: 5,
  total: 143,
  every: 'Webhook',
  last: 'vor 1 Min',
  provider: true
}];

/* ============ Records per source (the DB behind each source) ============ */
function doc(name, kind, size) {
  return {
    name,
    kind,
    size
  };
}
function rec(id, title, org, loc, cat, value, date, m1, m2, contact, match, docs) {
  return {
    id,
    title,
    org,
    loc,
    cat,
    value,
    date,
    m1,
    m2,
    contact,
    match,
    docs
  };
}
const RECORDS = {
  'src-a': [rec('A-7781', 'Datensatz Eichmatt', 'Organisation Zug', 'Standort R1-01', 'core', 18_400_000, '2026-07-14', 'Attribut X', 'Attribut Y', {
    name: 'Markus Brunner',
    role: 'Ansprechpartner',
    email: 'm.brunner@example.com',
    phone: '+41 41 728 21 00'
  }, 92, [doc('Dokument_A.pdf', 'PDF', '2.4 MB'), doc('Tabelle_A.xlsx', 'XLSX', '88 KB'), doc('Plan_A.dwg', 'DWG', '5.1 MB')]), rec('A-7769', 'Datensatz Horgen', 'Organisation Horgen', 'Standort R1-02', 'arch', 6_200_000, '2026-06-30', 'Attribut X', 'Attribut Y', {
    name: 'Sandra Keller',
    role: 'Ansprechpartner',
    email: 's.keller@example.com',
    phone: '+41 44 728 11 00'
  }, 78, [doc('Dokument_B.pdf', 'PDF', '1.8 MB'), doc('Anhang_B.pdf', 'PDF', '12.0 MB')]), rec('A-7742', 'Datensatz Seefeld', 'Organisation Zürich', 'Standort R1-03', 'flow', 24_800_000, '2026-08-05', 'Attribut X', 'Attribut Y', {
    name: 'Thomas Vogt',
    role: 'Ansprechpartner',
    email: 't.vogt@example.com',
    phone: '+41 44 412 11 11'
  }, 88, [doc('Dokument_C.pdf', 'PDF', '3.2 MB'), doc('Studie_C.pdf', 'PDF', '7.7 MB'), doc('Tabelle_C.xlsx', 'XLSX', '120 KB')]), rec('A-7728', 'Datensatz Affoltern', 'Organisation Affoltern', 'Standort R1-04', 'ops', 9_100_000, '2026-07-02', 'Attribut X', 'Attribut Y', {
    name: 'Peter Lang',
    role: 'Ansprechpartner',
    email: 'p.lang@example.com',
    phone: '+41 44 762 56 00'
  }, 64, [doc('Dokument_D.pdf', 'PDF', '2.0 MB'), doc('Plan_D.pdf', 'PDF', '4.3 MB')])],
  'src-b': [rec('B-114', 'Datensatz Buchholz', 'Organisation Uster', 'Standort R1-05', 'core', 32_000_000, '2026-09-12', 'Attribut X', 'Attribut Y', {
    name: 'Regula Frei',
    role: 'Ansprechpartner',
    email: 'kontakt@example.com',
    phone: '+41 44 944 70 00'
  }, 95, [doc('Programm_E.pdf', 'PDF', '4.9 MB'), doc('Plan_E.pdf', 'PDF', '6.2 MB'), doc('Formular_E.docx', 'DOCX', '42 KB')]), rec('B-098', 'Datensatz Wetzikon', 'Organisation Wetzikon', 'Standort R1-06', 'arch', 14_500_000, '2026-07-28', 'Attribut X', 'Attribut Y', {
    name: 'Beat Hofmann',
    role: 'Ansprechpartner',
    email: 'b.hofmann@example.com',
    phone: '+41 44 931 32 00'
  }, 71, [doc('Auftrag_F.pdf', 'PDF', '3.1 MB'), doc('Konzept_F.pdf', 'PDF', '1.4 MB')])],
  'src-c': [rec('C-441208', 'Datensatz Konstanz', 'Organisation Konstanz', 'Standort R2-01', 'core', 21_300_000, '2026-07-19', 'Attribut X', 'Attribut Y', {
    name: 'Julia Hartmann',
    role: 'Ansprechpartner',
    email: 'j.hartmann@example.com',
    phone: '+49 7531 900 0'
  }, 90, [doc('Unterlagen_G.pdf', 'PDF', '5.4 MB'), doc('Bogen_G.docx', 'DOCX', '96 KB'), doc('Tabelle_G.xlsx', 'XLSX', '140 KB')]), rec('C-440916', 'Datensatz Ravensburg', 'Organisation Ravensburg', 'Standort R2-02', 'flow', 58_000_000, '2026-08-22', 'Attribut X', 'Attribut Y', {
    name: 'Frank Berger',
    role: 'Ansprechpartner',
    email: 'f.berger@example.com',
    phone: '+49 751 85 0'
  }, 83, [doc('Wettbewerb_H.pdf', 'PDF', '6.8 MB'), doc('Matrix_H.xlsx', 'XLSX', '110 KB')]), rec('C-440755', 'Datensatz Freiburg', 'Organisation Freiburg', 'Standort R2-03', 'ext', 41_000_000, '2026-09-04', 'Attribut X', 'Attribut Y', {
    name: 'Anna Schuster',
    role: 'Ansprechpartner',
    email: 'a.schuster@example.com',
    phone: '+49 761 201 0'
  }, 76, [doc('Auslobung_I.pdf', 'PDF', '7.1 MB'), doc('Rahmen_I.pdf', 'PDF', '9.2 MB')])],
  'src-d': [rec('D-3318', 'Datensatz Lörrach (pausiert)', 'Organisation Lörrach', 'Standort R2-04', 'arch', 19_000_000, '2026-07-30', 'Attribut X', 'Attribut Y', {
    name: 'Klaus Wagner',
    role: 'Ansprechpartner',
    email: 'k.wagner@example.com',
    phone: '+49 7621 415 0'
  }, 69, [doc('Auslobung_J.pdf', 'PDF', '4.2 MB')])],
  'src-x': [rec('X-0291', 'Pipeline-Eintrag Nord', 'Provider X · Mandant 1', 'Standort R3-01', 'ops', 34_000_000, '2026-08-15', 'Attribut X', 'Attribut Y', {
    name: 'Sven Olsen',
    role: 'Ansprechpartner',
    email: 's.olsen@example.com',
    phone: '+49 40 300 0'
  }, 81, [doc('Briefing_K.pdf', 'PDF', '2.9 MB'), doc('Modell_K.ifc', 'IFC', '45 MB'), doc('Tabelle_K.xlsx', 'XLSX', '130 KB')]), rec('X-0287', 'Pipeline-Eintrag Süd', 'Provider X · Mandant 2', 'Standort R3-02', 'signal', 76_000_000, '2026-09-20', 'Attribut X', 'Attribut Y', {
    name: 'Petra Klein',
    role: 'Ansprechpartner',
    email: 'p.klein@example.com',
    phone: '+49 40 60606 0'
  }, 74, [doc('Steckbrief_L.pdf', 'PDF', '1.6 MB'), doc('Modell_L.ifc', 'IFC', '38 MB')])]
};

/* ============ Library — reference entries (page 2) ============ */
const LIBRARY = [{
  id: 'REF-01',
  name: 'Referenz Eins',
  cat: 'core',
  year: 2023,
  loc: 'Standort 1',
  value: 22_000_000,
  role: 'Rolle · Stufe 1–5',
  award: 'Auszeichnung'
}, {
  id: 'REF-02',
  name: 'Referenz Zwei',
  cat: 'flow',
  year: 2022,
  loc: 'Standort 2',
  value: 28_500_000,
  role: 'Rolle · Stufe 1–9'
}, {
  id: 'REF-03',
  name: 'Referenz Drei',
  cat: 'ext',
  year: 2024,
  loc: 'Standort 1',
  value: 41_000_000,
  role: 'Rolle · Stufe 2–5',
  award: 'Auszeichnung'
}, {
  id: 'REF-04',
  name: 'Referenz Vier',
  cat: 'arch',
  year: 2021,
  loc: 'Standort 3',
  value: 16_800_000,
  role: 'Rolle · Stufe 1–5'
}, {
  id: 'REF-05',
  name: 'Referenz Fünf',
  cat: 'signal',
  year: 2023,
  loc: 'Standort 1',
  value: 12_400_000,
  role: 'Rolle · Stufe 2–5'
}, {
  id: 'REF-06',
  name: 'Referenz Sechs',
  cat: 'arch',
  year: 2020,
  loc: 'Standort 4',
  value: 19_200_000,
  role: 'Rolle · Stufe 2–5'
}, {
  id: 'REF-07',
  name: 'Referenz Sieben',
  cat: 'core',
  year: 2024,
  loc: 'Standort 1',
  value: 8_900_000,
  role: 'Rolle · Stufe 2–5'
}, {
  id: 'REF-08',
  name: 'Referenz Acht',
  cat: 'ops',
  year: 2021,
  loc: 'Standort 1',
  value: 33_000_000,
  role: 'Rolle · Stufe 1–5'
}, {
  id: 'REF-09',
  name: 'Referenz Neun',
  cat: 'ext',
  year: 2023,
  loc: 'Standort 3',
  value: 52_000_000,
  role: 'Rolle · Stufe 2–8',
  award: 'Auszeichnung'
}, {
  id: 'REF-10',
  name: 'Referenz Zehn',
  cat: 'core',
  year: 2020,
  loc: 'Standort 4',
  value: 17_500_000,
  role: 'Rolle · Stufe 1–5',
  award: 'Auszeichnung'
}, {
  id: 'REF-11',
  name: 'Referenz Elf',
  cat: 'flow',
  year: 2022,
  loc: 'Standort 1',
  value: 36_000_000,
  role: 'Rolle · Stufe 1–9'
}, {
  id: 'REF-12',
  name: 'Referenz Zwölf',
  cat: 'arch',
  year: 2024,
  loc: 'Standort 1',
  value: 44_000_000,
  role: 'Rolle · Stufe 2–5'
}];

/* ============ Frame — selection profile (page 2 config) ============ */
const ALL_CAT_KEYS = Object.keys(CATS);
const DEFAULT_FRAME = {
  valMin: 8_000_000,
  valMax: 60_000_000,
  cats: ['core', 'ext', 'flow', 'arch'],
  regions: ['R1', 'R2', 'R3'],
  stageMin: 1,
  stageMax: 5,
  minThreshold: 400_000,
  maxDistance: 120,
  refRequired: true
};
const ALL_REGIONS = ['R1', 'R2', 'R3', 'R4', 'R5'];

/* ============ Templates (auto-filled documents, page 2) ============ */
const TEMPLATES = [{
  id: 'tpl-1',
  name: 'Vorlage A',
  file: 'Vorlage_A.xlsx',
  icon: 'file-text',
  desc: 'Standard-Vorlage, automatisch aus dem Datensatz befüllt.',
  auto: 14,
  fields: [['Titel', 'record.title'], ['Organisation', 'record.org'], ['Wert', 'record.value'], ['Frist', 'record.date'], ['Attribut X', 'record.m1']]
}, {
  id: 'tpl-2',
  name: 'Vorlage B',
  file: 'Vorlage_B.xlsx',
  icon: 'pie-chart',
  desc: 'Kalkulations-Vorlage mit abgeleiteten Feldern.',
  auto: 22,
  fields: [['Basiswert', 'record.value'], ['Stufen', 'record.m2'], ['Ansatz', 'profile.rate']]
}, {
  id: 'tpl-3',
  name: 'Vorlage C',
  file: 'Vorlage_C.xlsx',
  icon: 'trending-up',
  desc: 'Berechnungs-Vorlage nach Regelwerk.',
  auto: 9,
  fields: [['Basis', 'record.value'], ['Faktor', 'manuell'], ['Zone', 'manuell']]
}, {
  id: 'tpl-4',
  name: 'Vorlage D',
  file: 'Vorlage_D.docx',
  icon: 'folder',
  desc: 'Dossier-Vorlage mit passender Referenz-Auswahl.',
  auto: 6,
  fields: [['Kategorie', 'record.cat'], ['Referenzen', 'library.match'], ['Team', 'profile.team']]
}];

/* ============ Board stages + items (page 3 kanban) ============ */
const STAGES = [{
  id: 'inbox',
  name: 'Eingang',
  tone: 'amber'
}, {
  id: 'qual',
  name: 'Qualifiziert',
  tone: 'rust'
}, {
  id: 'progress',
  name: 'In Arbeit',
  tone: 'rust'
}, {
  id: 'sched',
  name: 'Geplant',
  tone: 'green'
}, {
  id: 'proposed',
  name: 'Vorgelegt',
  tone: 'green'
}, {
  id: 'done',
  name: 'Abgeschlossen',
  tone: 'green'
}];
function genFiles(which) {
  const map = {
    a: 'Vorlage_A.xlsx',
    b: 'Vorlage_B.xlsx',
    c: 'Vorlage_C.xlsx',
    d: 'Vorlage_D.docx'
  };
  return which.map(w => map[w]);
}
const ITEMS = [{
  id: 'I-2041',
  stage: 'inbox',
  srcId: 'B-114',
  title: 'Datensatz Buchholz',
  org: 'Organisation Uster',
  loc: 'Standort R1-05',
  cat: 'core',
  value: 32_000_000,
  threshold: 2_100_000,
  date: '2026-09-12',
  match: 95,
  owner: 'AB',
  source: 'Quelle Beta',
  files: genFiles(['a', 'b', 'd']),
  contact: {
    name: 'Regula Frei',
    role: 'Ansprechpartner',
    email: 'kontakt@example.com'
  }
}, {
  id: 'I-2040',
  stage: 'inbox',
  srcId: 'C-441208',
  title: 'Datensatz Konstanz',
  org: 'Organisation Konstanz',
  loc: 'Standort R2-01',
  cat: 'core',
  value: 21_300_000,
  threshold: 1_870_000,
  date: '2026-07-19',
  match: 90,
  owner: 'MK',
  source: 'Quelle Gamma',
  files: genFiles(['a', 'b']),
  contact: {
    name: 'Julia Hartmann',
    role: 'Ansprechpartner',
    email: 'j.hartmann@example.com'
  }
}, {
  id: 'I-2039',
  stage: 'inbox',
  srcId: 'A-7781',
  title: 'Datensatz Eichmatt',
  org: 'Organisation Zug',
  loc: 'Standort R1-01',
  cat: 'core',
  value: 18_400_000,
  threshold: 1_240_000,
  date: '2026-07-14',
  match: 92,
  owner: 'AB',
  source: 'Quelle Alpha',
  files: genFiles(['a', 'b', 'c', 'd']),
  contact: {
    name: 'Markus Brunner',
    role: 'Ansprechpartner',
    email: 'm.brunner@example.com'
  }
}, {
  id: 'I-2035',
  stage: 'qual',
  srcId: 'A-7742',
  title: 'Datensatz Seefeld',
  org: 'Organisation Zürich',
  loc: 'Standort R1-03',
  cat: 'flow',
  value: 24_800_000,
  threshold: 1_690_000,
  date: '2026-08-05',
  match: 88,
  owner: 'MK',
  source: 'Quelle Alpha',
  files: genFiles(['a', 'b', 'd']),
  contact: {
    name: 'Thomas Vogt',
    role: 'Ansprechpartner',
    email: 't.vogt@example.com'
  }
}, {
  id: 'I-2034',
  stage: 'qual',
  srcId: 'C-440916',
  title: 'Datensatz Ravensburg',
  org: 'Organisation Ravensburg',
  loc: 'Standort R2-02',
  cat: 'flow',
  value: 58_000_000,
  threshold: 4_200_000,
  date: '2026-08-22',
  match: 83,
  owner: 'AB',
  source: 'Quelle Gamma',
  files: genFiles(['a', 'b']),
  contact: {
    name: 'Frank Berger',
    role: 'Ansprechpartner',
    email: 'f.berger@example.com'
  }
}, {
  id: 'I-2030',
  stage: 'progress',
  srcId: 'X-0291',
  title: 'Pipeline-Eintrag Nord',
  org: 'Provider X · Mandant 1',
  loc: 'Standort R3-01',
  cat: 'ops',
  value: 34_000_000,
  threshold: 2_240_000,
  date: '2026-08-15',
  match: 81,
  owner: 'MK',
  source: 'Provider X',
  files: genFiles(['a', 'b', 'c', 'd']),
  contact: {
    name: 'Sven Olsen',
    role: 'Ansprechpartner',
    email: 's.olsen@example.com'
  },
  sentAt: 'vor 2 Tagen'
}, {
  id: 'I-2028',
  stage: 'progress',
  srcId: 'B-098',
  title: 'Datensatz Wetzikon',
  org: 'Organisation Wetzikon',
  loc: 'Standort R1-06',
  cat: 'arch',
  value: 14_500_000,
  threshold: 980_000,
  date: '2026-07-28',
  match: 71,
  owner: 'AB',
  source: 'Quelle Beta',
  files: genFiles(['a', 'd']),
  contact: {
    name: 'Beat Hofmann',
    role: 'Ansprechpartner',
    email: 'b.hofmann@example.com'
  },
  sentAt: 'vor 5 Tagen'
}, {
  id: 'I-2022',
  stage: 'sched',
  srcId: 'C-440755',
  title: 'Datensatz Freiburg',
  org: 'Organisation Freiburg',
  loc: 'Standort R2-03',
  cat: 'ext',
  value: 41_000_000,
  threshold: 3_050_000,
  date: '2026-09-04',
  match: 76,
  owner: 'MK',
  source: 'Quelle Gamma',
  files: genFiles(['a', 'b', 'c', 'd']),
  contact: {
    name: 'Anna Schuster',
    role: 'Ansprechpartner',
    email: 'a.schuster@example.com'
  },
  meetAt: '24. Juni · 14:00'
}, {
  id: 'I-2015',
  stage: 'proposed',
  srcId: 'A-7769',
  title: 'Datensatz Horgen',
  org: 'Organisation Horgen',
  loc: 'Standort R1-02',
  cat: 'arch',
  value: 6_200_000,
  threshold: 410_000,
  date: '2026-06-30',
  match: 78,
  owner: 'AB',
  source: 'Quelle Alpha',
  files: genFiles(['a', 'b', 'c']),
  contact: {
    name: 'Sandra Keller',
    role: 'Ansprechpartner',
    email: 's.keller@example.com'
  }
}, {
  id: 'I-2008',
  stage: 'done',
  srcId: 'REF-NEW',
  title: 'Datensatz Köniz',
  org: 'Organisation Köniz',
  loc: 'Standort R1-07',
  cat: 'signal',
  value: 11_800_000,
  threshold: 920_000,
  date: '—',
  match: 86,
  owner: 'MK',
  source: 'Quelle Alpha',
  files: genFiles(['a', 'b', 'c', 'd']),
  contact: {
    name: 'Urs Moser',
    role: 'Ansprechpartner',
    email: 'u.moser@example.com'
  }
}];
Object.assign(window, {
  SK_CATS: CATS,
  SK_SOURCES: SOURCES,
  SK_RECORDS: RECORDS,
  SK_LIBRARY: LIBRARY,
  SK_DEFAULT_FRAME: DEFAULT_FRAME,
  SK_ALL_CAT_KEYS: ALL_CAT_KEYS,
  SK_ALL_REGIONS: ALL_REGIONS,
  SK_TEMPLATES: TEMPLATES,
  SK_STAGES: STAGES,
  SK_ITEMS: ITEMS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/skeleton_workspace/skeleton-data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/skeleton_workspace/skeleton-kit.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// LastOS · Skeleton Brand Kit — shared composition primitives.
// Neutral copy of the LastOS agent kit: every page is built from THESE blocks
// so each new "solution" inherits the exact same style. Loaded after lastos-icons.js.

/* ---------- icon bridge (uses LOIcons) ---------- */
function Ic({
  name,
  size = 16,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: window.LOIcons ? LOIcons.svg(name, size) : ''
    }
  });
}

/* ---------- primitives shared by every view ---------- */
function Pill({
  tone,
  mono,
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "pill" + (tone ? " " + tone : ""),
    style: mono ? {
      fontFamily: 'var(--font-mono)'
    } : null
  }, tone && tone !== 'plain' && /*#__PURE__*/React.createElement("span", {
    className: "d"
  }), children);
}
function PageHeader({
  eyebrow,
  title,
  subtitle,
  right
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 20,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, eyebrow && /*#__PURE__*/React.createElement("div", {
    className: "page-eyebrow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "d"
  }), eyebrow), /*#__PURE__*/React.createElement("h1", {
    className: "page-title",
    style: {
      marginTop: eyebrow ? 6 : 0
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    className: "page-subtitle",
    style: {
      maxWidth: 620
    }
  }, subtitle)), right && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexShrink: 0,
      paddingTop: 4
    }
  }, right));
}
function Btn({
  kind = 'secondary',
  icon,
  iconRight,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    className: "btn " + kind
  }, rest), icon && /*#__PURE__*/React.createElement(Ic, {
    name: icon,
    size: 14
  }), children, iconRight && /*#__PURE__*/React.createElement(Ic, {
    name: iconRight,
    size: 14
  }));
}
function MetricCard({
  label,
  value,
  delta,
  deltaTone,
  icon
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
      fontSize: 12.5,
      color: 'var(--ink-mid)'
    }
  }, /*#__PURE__*/React.createElement("span", null, label), icon && /*#__PURE__*/React.createElement(Ic, {
    name: icon,
    size: 14,
    style: {
      color: 'var(--ink-faint)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 36,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1
    }
  }, value), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11.5,
      fontWeight: 600,
      color: deltaTone === 'down' ? 'var(--error)' : 'var(--green)'
    }
  }, delta)));
}

// Generic, grid-driven data table. cols: [{key,label,align,mono,grow,width}]
function DataTable({
  cols,
  rows,
  renderCell
}) {
  const tmpl = cols.map(c => c.width ? c.width : c.grow ? `${c.grow}fr` : '1fr').join(' ');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-soft)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: tmpl,
      padding: '12px 18px',
      background: 'var(--hover)',
      fontSize: 11,
      fontFamily: 'var(--font-mono)',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--ink-faint)'
    }
  }, cols.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      textAlign: c.align || 'left'
    }
  }, c.label))), rows.map((r, ri) => /*#__PURE__*/React.createElement("div", {
    key: ri,
    className: "dt-row",
    style: {
      display: 'grid',
      gridTemplateColumns: tmpl,
      padding: '14px 18px',
      borderTop: '1px solid var(--border-soft)',
      alignItems: 'center',
      fontSize: 13
    }
  }, cols.map((c, ci) => /*#__PURE__*/React.createElement("div", {
    key: ci,
    className: c.mono ? 'mono' : '',
    style: {
      textAlign: c.align || 'left',
      color: c.mono ? 'var(--ink-mid)' : null
    }
  }, renderCell ? renderCell(r, c) : r[c.key])))));
}
function SectionTitle({
  children,
  note
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      margin: '4px 0 16px'
    }
  }, children, note && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-faint)',
      fontWeight: 400,
      fontFamily: 'var(--font-body)',
      fontSize: 14
    }
  }, " ", note));
}
function ActionBar({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "action-bar"
  }, children);
}

/* ---------- status vocabulary ---------- */
const AGENT_STATUS = {
  running: {
    dot: 'var(--amber)',
    label: 'Läuft',
    tone: 'amber'
  },
  review: {
    dot: 'var(--rust)',
    label: 'Review',
    tone: 'rust'
  },
  idle: {
    dot: 'var(--ink-ghost)',
    label: 'Bereit',
    tone: 'plain'
  },
  ok: {
    dot: 'var(--green)',
    label: 'Aktiv',
    tone: 'green'
  }
};
Object.assign(window, {
  Ic,
  Pill,
  PageHeader,
  Btn,
  MetricCard,
  DataTable,
  SectionTitle,
  ActionBar,
  AGENT_STATUS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/skeleton_workspace/skeleton-kit.jsx", error: String((e && e.message) || e) }); }

// ui_kits/skeleton_workspace/skeleton-library.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — Page 2: Library & Frame.
// The Frame (value range, category multi-select, regions, criteria) defines
// which incoming records qualify. Reference library + auto-filled templates
// with field-mapping that drives generated files.

function TemplatePreview({
  tpl,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "sk-modal-backdrop",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-modal",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-xls-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-xls-fileic"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "file-text",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14
    }
  }, tpl.file), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, tpl.auto, " Felder automatisch bef\xFCllt")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose,
    "aria-label": "Schliessen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "x",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sk-xls-scroll"
  }, /*#__PURE__*/React.createElement("table", {
    className: "sk-xls"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    className: "sk-xls-corner"
  }), /*#__PURE__*/React.createElement("th", null, "A"), /*#__PURE__*/React.createElement("th", null, "B"))), /*#__PURE__*/React.createElement("tbody", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "1"), /*#__PURE__*/React.createElement("td", {
    className: "sk-xls-title",
    colSpan: 2
  }, tpl.name)), tpl.fields.map(([k, src], i) => /*#__PURE__*/React.createElement("tr", {
    key: i
  }, /*#__PURE__*/React.createElement("th", null, i + 2), /*#__PURE__*/React.createElement("td", {
    className: "sk-xls-key"
  }, k), /*#__PURE__*/React.createElement("td", {
    className: "sk-xls-val"
  }, src === 'manuell' ? /*#__PURE__*/React.createElement("span", {
    className: "sk-xls-cnote"
  }, "\u2014 manuell \u2014") : /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      color: 'var(--rust)'
    }
  }, '{' + src + '}'))))))), /*#__PURE__*/React.createElement("div", {
    className: "sk-xls-tabs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-xls-tab on"
  }, "Blatt 1"), /*#__PURE__*/React.createElement("span", {
    className: "sk-xls-tab"
  }, "Anhang"))));
}
function FramePanel({
  frame,
  setFrame
}) {
  const toggleCat = k => setFrame(f => ({
    ...f,
    cats: f.cats.includes(k) ? f.cats.filter(x => x !== k) : [...f.cats, k]
  }));
  const toggleReg = k => setFrame(f => ({
    ...f,
    regions: f.regions.includes(k) ? f.regions.filter(x => x !== k) : [...f.regions, k]
  }));
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "sliders",
    size: 18,
    style: {
      color: 'var(--rust)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      fontWeight: 700
    }
  }, "Rahmen")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--ink-mid)',
      lineHeight: 1.5
    }
  }, "Filter & Struktur f\xFCr eingehende Datens\xE4tze. Treffer werden automatisch als \u201ENeuer Eintrag\" angelegt."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-field"
  }, /*#__PURE__*/React.createElement("span", null, "Wertspanne"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12.5,
      fontWeight: 600
    }
  }, fmtShort(frame.valMin)), /*#__PURE__*/React.createElement("input", {
    className: "sk-range",
    type: "range",
    min: 1_000_000,
    max: 80_000_000,
    step: 1_000_000,
    value: frame.valMax,
    onChange: e => setFrame(f => ({
      ...f,
      valMax: +e.target.value
    }))
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12.5,
      fontWeight: 600
    }
  }, fmtShort(frame.valMax)))), /*#__PURE__*/React.createElement("div", {
    className: "sk-field"
  }, /*#__PURE__*/React.createElement("span", null, "Kategorien"), /*#__PURE__*/React.createElement("div", {
    className: "sk-chips"
  }, SK_ALL_CAT_KEYS.map(k => /*#__PURE__*/React.createElement(ChipSelect, {
    key: k,
    label: SK_CATS[k].label,
    icon: SK_CATS[k].icon,
    on: frame.cats.includes(k),
    onClick: () => toggleCat(k)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "sk-field"
  }, /*#__PURE__*/React.createElement("span", null, "Regionen"), /*#__PURE__*/React.createElement("div", {
    className: "sk-chips"
  }, SK_ALL_REGIONS.map(k => /*#__PURE__*/React.createElement(ChipSelect, {
    key: k,
    label: k,
    on: frame.regions.includes(k),
    onClick: () => toggleReg(k)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 14px',
      background: 'var(--surface-low)',
      border: '1px solid var(--border-soft)',
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, "Referenz erforderlich"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, "Nur Treffer mit passender Referenz")), /*#__PURE__*/React.createElement(Toggle, {
    on: frame.refRequired,
    onClick: () => setFrame(f => ({
      ...f,
      refRequired: !f.refRequired
    }))
  }))));
}
function LibraryView() {
  const [frame, setFrame] = React.useState(SK_DEFAULT_FRAME);
  const [q, setQ] = React.useState('');
  const [preview, setPreview] = React.useState(null);
  const refs = SK_LIBRARY.filter(r => r.name.toLowerCase().includes(q.toLowerCase()) || r.loc.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    eyebrow: "Wissen & Bibliothek",
    title: "Bibliothek & Rahmen",
    subtitle: "Der Rahmen entscheidet, welche eingehenden Datens\xE4tze zu Eintr\xE4gen werden. Referenzen und Vorlagen treiben die generierten Dateien."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '380px 1fr',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(FramePanel, {
    frame: frame,
    setFrame: setFrame
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    note: `· ${refs.length}`
  }, "Referenz-Bibliothek"), /*#__PURE__*/React.createElement("div", {
    className: "sk-inline-search"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "search",
    size: 14,
    style: {
      color: 'var(--ink-faint)'
    }
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Referenz suchen\u2026"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-soft)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-pf-head",
    style: {
      gridTemplateColumns: '26px 1fr 120px 90px 110px'
    }
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null, "Referenz"), /*#__PURE__*/React.createElement("span", null, "Kategorie"), /*#__PURE__*/React.createElement("span", null, "Jahr"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right'
    }
  }, "Wert")), refs.map(r => {
    const t = SK_CATS[r.cat];
    return /*#__PURE__*/React.createElement("div", {
      key: r.id,
      className: "sk-pf-row",
      style: {
        gridTemplateColumns: '26px 1fr 120px 90px 110px',
        borderTop: '1px solid var(--border-soft)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "sk-pf-ic",
      style: {
        background: `color-mix(in srgb, var(--${t.tone === 'plain' ? 'ink-soft' : t.tone}) 14%, transparent)`,
        color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})`
      }
    }, /*#__PURE__*/React.createElement(Ic, {
      name: t.icon,
      size: 14
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        fontSize: 13
      }
    }, r.name), r.award && /*#__PURE__*/React.createElement("span", {
      className: "sk-pf-award"
    }, /*#__PURE__*/React.createElement(Ic, {
      name: "star",
      size: 11
    }), r.award)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11.5,
        color: 'var(--ink-faint)',
        marginTop: 2
      }
    }, r.role, " \xB7 ", r.loc)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CatBadge, {
      cat: r.cat
    })), /*#__PURE__*/React.createElement("span", {
      className: "mono",
      style: {
        fontSize: 12.5,
        color: 'var(--ink-mid)'
      }
    }, r.year), /*#__PURE__*/React.createElement("span", {
      className: "mono",
      style: {
        fontSize: 12.5,
        fontWeight: 600,
        textAlign: 'right'
      }
    }, fmtShort(r.value)));
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionTitle, {
    note: "\xB7 automatisch bef\xFCllt"
  }, "Vorlagen"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 14
    }
  }, SK_TEMPLATES.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    className: "card",
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-tpl-ic"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: t.icon,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14
    }
  }, t.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--ink-mid)',
      marginTop: 3,
      lineHeight: 1.45
    }
  }, t.desc)), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 10.5,
      color: 'var(--green)',
      background: 'var(--green-tint)',
      padding: '2px 8px',
      borderRadius: 999,
      whiteSpace: 'nowrap'
    }
  }, t.auto, " auto")), /*#__PURE__*/React.createElement("button", {
    className: "sk-doc-chip",
    onClick: () => setPreview(t)
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-file-ext",
    style: {
      color: 'var(--green)',
      borderColor: 'color-mix(in srgb, var(--green) 36%, transparent)'
    }
  }, t.file.split('.').pop().toUpperCase()), /*#__PURE__*/React.createElement("span", {
    className: "sk-file-name"
  }, t.file), /*#__PURE__*/React.createElement("span", {
    className: "sk-tpl-open"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "external",
    size: 12
  }), "Vorschau")))))))), preview && /*#__PURE__*/React.createElement(TemplatePreview, {
    tpl: preview,
    onClose: () => setPreview(null)
  }));
}
window.LibraryView = LibraryView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/skeleton_workspace/skeleton-library.jsx", error: String((e && e.message) || e) }); }

// ui_kits/skeleton_workspace/skeleton-sources.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — Page 1: Sources (master/detail).
// Master list of connectors with on/off toggles; selecting one lists the
// records from its DB. Each row expands to all fields + contact + documents.

function SourceRow({
  s,
  active,
  onSelect,
  onToggle
}) {
  const st = SK_CATS; // unused, kept for parity
  return /*#__PURE__*/React.createElement("div", {
    className: "sk-srow" + (active ? " active" : ""),
    onClick: () => onSelect(s.id)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-src-ic",
    style: {
      background: s.provider ? 'var(--amber-tint)' : 'var(--rust-tint)',
      color: s.provider ? 'var(--amber)' : 'var(--rust)'
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: s.provider ? 'link' : 'globe',
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 13.5
    }
  }, s.name), /*#__PURE__*/React.createElement(RegionBadge, {
    region: s.region
  })), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      fontSize: 11,
      color: 'var(--ink-faint)',
      marginTop: 3
    }
  }, s.host, " \xB7 ", s.kind))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, s.total), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--ink-faint)'
    }
  }, "Eintr\xE4ge")), s.on ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11,
      color: 'var(--green)',
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-live-dot"
  }), "live") : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--ink-faint)'
    }
  }, "pausiert"), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement(Toggle, {
    on: s.on,
    onClick: () => onToggle(s.id)
  }))));
}
function RecordRow({
  r,
  open,
  onToggle
}) {
  const tmpl = '120px 1fr 150px 120px 96px 64px';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-rec",
    style: {
      gridTemplateColumns: tmpl
    },
    onClick: onToggle
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 11.5,
      color: 'var(--ink-mid)'
    }
  }, r.id), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, r.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)',
      marginTop: 2
    }
  }, r.org, " \xB7 ", r.loc)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CatBadge, {
    cat: r.cat
  })), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12.5,
      fontWeight: 600
    }
  }, fmtShort(r.value)), /*#__PURE__*/React.createElement(MatchBar, {
    value: r.match
  }), /*#__PURE__*/React.createElement("span", {
    className: "sk-chev",
    style: {
      justifySelf: 'end',
      transform: open ? 'rotate(90deg)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "chevron-right",
    size: 16
  }))), open && /*#__PURE__*/React.createElement("div", {
    className: "sk-rec-detail"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16,
      marginTop: 14
    }
  }, [['Frist', r.date], ['Attribut X', r.m1], ['Attribut Y', r.m2], ['Wert', fmtVal(r.value)]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label"
  }, k), /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-val"
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr',
      gap: 18,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label",
    style: {
      marginBottom: 8
    }
  }, "Dokumente"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, r.docs.map((d, i) => /*#__PURE__*/React.createElement(FileChip, {
    key: i,
    name: d.name,
    kind: d.kind,
    size: d.size
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label",
    style: {
      marginBottom: 8
    }
  }, "Kontakt (erkannt)"), /*#__PURE__*/React.createElement("div", {
    className: "sk-contact"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-ava"
  }, r.contact.name.split(' ').map(p => p[0]).join('').slice(0, 2)), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, r.contact.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, r.contact.role), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      fontSize: 11.5,
      color: 'var(--rust)',
      marginTop: 3
    }
  }, r.contact.email))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus"
  }, "Als Eintrag anlegen"), /*#__PURE__*/React.createElement(Btn, {
    icon: "external"
  }, "\xD6ffnen"))))));
}
function SourcesView() {
  const [sources, setSources] = React.useState(SK_SOURCES);
  const [active, setActive] = React.useState(SK_SOURCES[0].id);
  const [openRec, setOpenRec] = React.useState(null);
  const toggle = id => setSources(ss => ss.map(s => s.id === id ? {
    ...s,
    on: !s.on
  } : s));
  const src = sources.find(s => s.id === active);
  const recs = SK_RECORDS[active] || [];
  const liveCount = sources.filter(s => s.on).length;
  const todayCount = sources.reduce((a, s) => a + (s.on ? s.foundToday : 0), 0);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    eyebrow: "Quellen",
    title: "Quellen & Datenstr\xF6me",
    subtitle: "Verbundene Quellen mit Ein/Aus-Schalter. W\xE4hle eine Quelle, um ihre Eintr\xE4ge zu sehen \u2014 jede Zeile l\xE4sst sich aufklappen.",
    right: /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      icon: "plus"
    }, "Quelle hinzuf\xFCgen")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 14,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Quellen live",
    value: liveCount + '/' + sources.length,
    icon: "globe"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Neu heute",
    value: todayCount,
    delta: "+heute",
    icon: "trending-up"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Eintr\xE4ge gesamt",
    value: sources.reduce((a, s) => a + s.total, 0).toLocaleString('de-CH'),
    icon: "database"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "\xD8 Trefferquote",
    value: "84%",
    icon: "target"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '380px 1fr',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, null, "Quellen"), sources.map(s => /*#__PURE__*/React.createElement(SourceRow, {
    key: s.id,
    s: s,
    active: s.id === active,
    onSelect: setActive,
    onToggle: toggle
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionTitle, {
    note: `· ${recs.length} Einträge`
  }, src ? src.name : '—'), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-soft)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '120px 1fr 150px 120px 96px 64px',
      padding: '12px 18px',
      background: 'var(--hover)',
      fontSize: 11,
      fontFamily: 'var(--font-mono)',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--ink-faint)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "ID"), /*#__PURE__*/React.createElement("span", null, "Datensatz"), /*#__PURE__*/React.createElement("span", null, "Kategorie"), /*#__PURE__*/React.createElement("span", null, "Wert"), /*#__PURE__*/React.createElement("span", null, "Treffer"), /*#__PURE__*/React.createElement("span", null)), recs.map(r => /*#__PURE__*/React.createElement(RecordRow, {
    key: r.id,
    r: r,
    open: openRec === r.id,
    onToggle: () => setOpenRec(openRec === r.id ? null : r.id)
  })), recs.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 40,
      textAlign: 'center',
      color: 'var(--ink-faint)',
      fontSize: 13
    }
  }, "Keine Eintr\xE4ge \u2014 Quelle pausiert.")))));
}
window.SourcesView = SourcesView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/skeleton_workspace/skeleton-sources.jsx", error: String((e && e.message) || e) }); }

// ui_kits/skeleton_workspace/skeleton-ui.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — shared helpers used by all three pages.

const fmtVal = n => '€ ' + n.toLocaleString('de-CH').replace(/'/g, '\u2009');
const fmtShort = n => n >= 1e6 ? '€ ' + (n / 1e6).toFixed(1).replace('.0', '') + ' Mio' : '€ ' + Math.round(n / 1e3) + 'k';
function CatBadge({
  cat
}) {
  const t = SK_CATS[cat] || SK_CATS.arch;
  return /*#__PURE__*/React.createElement(Pill, {
    tone: t.tone
  }, t.label);
}
function RegionBadge({
  region
}) {
  const c = {
    R1: 'var(--rust)',
    R2: 'var(--amber)',
    R3: 'var(--green)'
  }[region] || 'var(--ink-mid)';
  return /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 10.5,
      fontWeight: 600,
      color: c,
      background: 'color-mix(in srgb, ' + c + ' 12%, transparent)',
      padding: '2px 7px',
      borderRadius: 5,
      letterSpacing: '0.04em'
    }
  }, region);
}
function MatchBar({
  value,
  w = 46
}) {
  const tone = value >= 85 ? 'var(--green)' : value >= 70 ? 'var(--amber)' : 'var(--ink-soft)';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: w,
      height: 5,
      borderRadius: 999,
      background: 'var(--hover)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: value + '%',
      height: '100%',
      background: tone,
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      color: tone
    }
  }, value, "%"));
}
function Toggle({
  on,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: "sk-toggle" + (on ? " on" : ""),
    onClick: onClick,
    role: "switch",
    "aria-checked": on
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-knob"
  }));
}
function ChipSelect({
  label,
  on,
  onClick,
  icon
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: "sk-chip" + (on ? " on" : ""),
    onClick: onClick
  }, on && /*#__PURE__*/React.createElement(Ic, {
    name: "check",
    size: 12
  }), icon && !on && /*#__PURE__*/React.createElement(Ic, {
    name: icon,
    size: 12
  }), label);
}
function FileChip({
  name,
  kind,
  size,
  onClick
}) {
  const ext = (kind || name.split('.').pop()).toUpperCase();
  const col = {
    PDF: 'var(--error)',
    XLSX: 'var(--green)',
    DOCX: 'var(--rust)',
    DWG: 'var(--amber)',
    IFC: 'var(--amber)'
  }[ext] || 'var(--ink-mid)';
  return /*#__PURE__*/React.createElement("button", {
    className: "sk-file",
    onClick: onClick,
    title: name
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-file-ext",
    style: {
      color: col,
      borderColor: 'color-mix(in srgb,' + col + ' 36%, transparent)'
    }
  }, ext), /*#__PURE__*/React.createElement("span", {
    className: "sk-file-name"
  }, name), size && /*#__PURE__*/React.createElement("span", {
    className: "sk-file-size mono"
  }, size), /*#__PURE__*/React.createElement(Ic, {
    name: "download",
    size: 13,
    style: {
      color: 'var(--ink-faint)'
    }
  }));
}
function Drawer({
  open,
  onClose,
  children,
  width = 540
}) {
  React.useEffect(() => {
    const h = e => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sk-backdrop" + (open ? " show" : ""),
    onClick: onClose
  }), /*#__PURE__*/React.createElement("aside", {
    className: "sk-drawer" + (open ? " show" : ""),
    style: {
      width
    }
  }, open && children));
}
Object.assign(window, {
  fmtVal,
  fmtShort,
  CatBadge,
  RegionBadge,
  MatchBar,
  Toggle,
  ChipSelect,
  FileChip,
  Drawer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/skeleton_workspace/skeleton-ui.jsx", error: String((e && e.message) || e) }); }

// uploads/lastos-icons.js
try { (() => {
/* ============================================================
   LastOS · Icon Library
   Modern line-icons, 24×24 grid, 2px stroke, round caps.
   API:
     LOIcons.svg('map-pin', 20)  -> <svg> string
     LOIcons.render(root?)       -> hydrate all [data-icon] in root
     LOIcons.list                -> grouped catalogue
   Inline use: <i class="lo-ic" data-icon="search"></i>
   ============================================================ */
(function (global) {
  // Each value = inner markup of a 0 0 24 24 viewBox icon.
  const P = {
    /* —— Navigation & UI —— */
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    'dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    'menu': '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'list': '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    'filter': '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    'sliders': '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    'plus': '<path d="M5 12h14M12 5v14"/>',
    'minus': '<path d="M5 12h14"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'x': '<path d="M18 6 6 18M6 6l12 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    'arrow-up-right': '<path d="M7 7h10v10M7 17 17 7"/>',
    'more': '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    'external': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'eye': '<path d="M2.1 12.3a1 1 0 0 1 0-.6 10.8 10.8 0 0 1 19.9 0 1 1 0 0 1 0 .6 10.8 10.8 0 0 1-19.9 0"/><circle cx="12" cy="12" r="3"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    /* —— Real Estate & GIS —— */
    'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'map': '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    'building': '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
    'home-plot': '<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M10 21v-6h4v6"/>',
    'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    'ruler': '<path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z"/><path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'locate': '<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/>',
    'navigation': '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    'key': '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
    /* —— Data & Insights —— */
    'pie-chart': '<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    'bar-chart': '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
    'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h5"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    'folder': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    'briefcase': '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    'tag': '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    'bookmark': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    /* —— Communication & Workflow —— */
    'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'send': '<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.02.94l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'calendar': '<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/>',
    'refresh': '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    'pencil': '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'trash': '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    /* —— Status —— */
    'check-circle': '<path d="M21.8 10A10 10 0 1 1 17 3.34"/><path d="m9 11 3 3L22 4"/>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    'help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'
  };
  const GROUPS = [{
    name: 'Navigation & UI',
    icons: ['search', 'home', 'dashboard', 'menu', 'grid', 'list', 'settings', 'bell', 'filter', 'sliders', 'plus', 'minus', 'check', 'x', 'chevron-down', 'chevron-right', 'chevron-left', 'arrow-right', 'arrow-up-right', 'more', 'external', 'eye', 'lock', 'sun', 'moon']
  }, {
    name: 'Real Estate & GIS',
    icons: ['map-pin', 'map', 'building', 'building-2', 'home-plot', 'layers', 'ruler', 'target', 'locate', 'navigation', 'globe', 'compass', 'key']
  }, {
    name: 'Data & Insights',
    icons: ['pie-chart', 'bar-chart', 'trending-up', 'database', 'file-text', 'folder', 'briefcase', 'tag', 'bookmark', 'star', 'flag', 'shield']
  }, {
    name: 'Communication & Workflow',
    icons: ['mail', 'send', 'phone', 'calendar', 'clock', 'link', 'download', 'upload', 'refresh', 'pencil', 'copy', 'trash', 'user', 'users']
  }, {
    name: 'Status',
    icons: ['check-circle', 'alert-triangle', 'info', 'x-circle', 'help']
  }];
  function svg(name, size) {
    const inner = P[name];
    if (!inner) return '';
    const s = size || 24;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }
  function render(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (el) {
      if (el.dataset.iconDone) return;
      const inner = P[el.dataset.icon];
      if (!inner) return;
      el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="100%" height="100%" aria-hidden="true">' + inner + '</svg>';
      el.dataset.iconDone = '1';
    });
  }
  global.LOIcons = {
    paths: P,
    list: GROUPS,
    svg: svg,
    render: render,
    names: Object.keys(P)
  };
  if (document.readyState !== 'loading') render();else document.addEventListener('DOMContentLoaded', function () {
    render();
  });
})(window);
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/lastos-icons.js", error: String((e && e.message) || e) }); }

// uploads/skeleton-app.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — app root.
// LOCKED STRUCTURE — do not change per solution. Only swap nav LABELS + data.
// Rail 1 = collapsed main LastOS nav (los logo). Rail 2 = this workspace's
// sub-nav (same .sb style). Then topbar · content · bottombar.

// Workspace pages — rename labels per solution; keep 3 views + the views map.
const NAV = [{
  id: 'sources',
  label: 'Quellen',
  icon: 'globe',
  view: 'SourcesView'
}, {
  id: 'library',
  label: 'Bibliothek & Rahmen',
  icon: 'database',
  view: 'LibraryView'
}, {
  id: 'board',
  label: 'Board',
  icon: 'grid',
  view: 'BoardView',
  badge: '10'
}];

// Canonical LastOS main categories (don't change).
const MAIN_NAV = [{
  id: 'aktiv',
  label: 'Aktiv',
  icon: 'grid'
}, {
  id: 'agents',
  label: 'Multi-Agents',
  icon: 'users',
  active: true
}, {
  id: 'connectors',
  label: 'Connectors',
  icon: 'link'
}];

/* ---- Rail 1: collapsed main LastOS navigation ---- */
function MainRail({
  open,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "sb lo-rail" + (open ? " open" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "lo-rail-top"
  }, open ? /*#__PURE__*/React.createElement("span", {
    className: "sb-wordmark",
    role: "img",
    "aria-label": "LastOS"
  }) : /*#__PURE__*/React.createElement("img", {
    className: "sk-logo",
    src: window.__resources && window.__resources.losLogo || "los-logo.png",
    alt: "LastOS"
  }), /*#__PURE__*/React.createElement("button", {
    className: "sk-collapse",
    onClick: onToggle,
    title: open ? 'Einklappen' : 'Ausklappen',
    "aria-label": "Hauptmen\xFC ein-/ausklappen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: open ? 'chevron-left' : 'chevron-right',
    size: 15
  }))), /*#__PURE__*/React.createElement("button", {
    className: "sb-cta",
    title: "Workflow / Agent"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "plus",
    size: 13
  }), /*#__PURE__*/React.createElement("span", {
    className: "sk-lbl"
  }, "Workflow / Agent")), /*#__PURE__*/React.createElement("nav", {
    className: "sb-nav"
  }, MAIN_NAV.map(n => /*#__PURE__*/React.createElement("button", {
    key: n.id,
    className: "sb-item" + (n.active ? " active" : ""),
    title: n.label
  }, /*#__PURE__*/React.createElement(Ic, {
    name: n.icon,
    size: 17
  }), /*#__PURE__*/React.createElement("span", {
    className: "sk-lbl",
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, n.label)))), /*#__PURE__*/React.createElement("div", {
    className: "sb-user",
    title: "Account"
  }, /*#__PURE__*/React.createElement("span", {
    className: "av"
  }, "RV"), /*#__PURE__*/React.createElement("div", {
    className: "who sk-lbl"
  }, /*#__PURE__*/React.createElement("span", {
    className: "name"
  }, "Vorname Name"), /*#__PURE__*/React.createElement("span", {
    className: "role"
  }, "Organisation")), /*#__PURE__*/React.createElement(Ic, {
    name: "more",
    size: 14,
    style: {
      color: 'var(--ink-faint)'
    },
    className: "sk-lbl"
  })));
}

/* ---- Rail 2: this workspace's sub-nav (same .sb style) ---- */
function WorkspaceRail({
  active,
  onNav
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "sb sk-ws"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-ws-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-ws-kicker"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "users",
    size: 12
  }), " Multi-Agents"), /*#__PURE__*/React.createElement("div", {
    className: "sk-ws-title"
  }, "Workspace"), /*#__PURE__*/React.createElement("div", {
    className: "sk-ws-tag"
  }, "Skeleton")), /*#__PURE__*/React.createElement("button", {
    className: "sb-cta"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "plus",
    size: 13
  }), " Neuer Vorgang"), /*#__PURE__*/React.createElement("nav", {
    className: "sb-nav"
  }, NAV.map(n => /*#__PURE__*/React.createElement("button", {
    key: n.id,
    className: "sb-item" + (active === n.id ? " active" : ""),
    onClick: () => onNav(n.id),
    title: n.label
  }, /*#__PURE__*/React.createElement(Ic, {
    name: n.icon,
    size: 17
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, n.label), n.badge && /*#__PURE__*/React.createElement("span", {
    className: "sk-navbadge"
  }, n.badge)))), /*#__PURE__*/React.createElement("div", {
    className: "sk-flow-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-sb-section"
  }, "Pipeline-Flow"), /*#__PURE__*/React.createElement("div", {
    className: "sk-flow"
  }, ['Quelle', 'Rahmen', 'Eintrag', 'Aktion', 'Abschluss'].map((s, i, a) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: s
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-flow-step"
  }, s), i < a.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "sk-flow-arr"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "chevron-right",
    size: 11
  })))))));
}
function ThemeToggle({
  theme,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "theme-toggle"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tt-label"
  }, "Theme"), ['light', 'dark'].map(m => /*#__PURE__*/React.createElement("button", {
    key: m,
    className: theme === m ? 'on' : '',
    onClick: () => onChange(m)
  }, /*#__PURE__*/React.createElement(Ic, {
    name: m === 'light' ? 'sun' : 'moon',
    size: 13
  }), m === 'light' ? 'Light' : 'Dark')));
}
const VIEWS = {
  SourcesView,
  LibraryView,
  BoardView
};
function SkeletonApp() {
  const [active, setActive] = React.useState(() => localStorage.getItem('sk-nav') || 'sources');
  const [theme, setTheme] = React.useState(() => localStorage.getItem('lastos-kit-theme') || 'light');
  const [mainOpen, setMainOpen] = React.useState(() => localStorage.getItem('sk-mainopen') === '1');
  React.useEffect(() => {
    if (theme === 'dark') document.body.dataset.theme = 'dark';else delete document.body.dataset.theme;
    localStorage.setItem('lastos-kit-theme', theme);
  }, [theme]);
  React.useEffect(() => {
    localStorage.setItem('sk-nav', active);
  }, [active]);
  React.useEffect(() => {
    localStorage.setItem('sk-mainopen', mainOpen ? '1' : '0');
  }, [mainOpen]);
  const nav = NAV.find(n => n.id === active) || NAV[0];
  const View = VIEWS[nav.view];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "shell sk-shell" + (mainOpen ? " mainopen" : "")
  }, /*#__PURE__*/React.createElement(MainRail, {
    open: mainOpen,
    onToggle: () => setMainOpen(o => !o)
  }), /*#__PURE__*/React.createElement(WorkspaceRail, {
    active: active,
    onNav: setActive
  }), /*#__PURE__*/React.createElement("div", {
    className: "main"
  }, /*#__PURE__*/React.createElement("header", {
    className: "topbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "crumb"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "MULTI-AGENTS"), /*#__PURE__*/React.createElement(Ic, {
    name: "chevron-right",
    size: 13,
    style: {
      color: 'var(--ink-faint)'
    }
  }), /*#__PURE__*/React.createElement("span", null, "Workspace"), /*#__PURE__*/React.createElement(Ic, {
    name: "chevron-right",
    size: 13,
    style: {
      color: 'var(--ink-faint)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-mid)',
      fontWeight: 500
    }
  }, nav.label)), /*#__PURE__*/React.createElement("input", {
    className: "search",
    placeholder: "Eintrag, Organisation oder Ort suchen\u2026"
  }), /*#__PURE__*/React.createElement("div", {
    className: "top-right"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn has-dot",
    "aria-label": "Benachrichtigungen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "bell",
    size: 16
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    "aria-label": "Einstellungen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "settings",
    size: 16
  })))), /*#__PURE__*/React.createElement("main", {
    className: "content",
    key: active
  }, /*#__PURE__*/React.createElement(View, null)), /*#__PURE__*/React.createElement("footer", {
    className: "bottombar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "heartbeat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " 4 Quellen live \xB7 letzter Lauf vor 1 Min"), /*#__PURE__*/React.createElement("div", {
    className: "spacer",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "link"
  }, "Sync"), /*#__PURE__*/React.createElement("div", {
    className: "link"
  }, "CRM"), /*#__PURE__*/React.createElement("div", {
    className: "link"
  }, "Audit Log")))), /*#__PURE__*/React.createElement(ThemeToggle, {
    theme: theme,
    onChange: setTheme
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(SkeletonApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/skeleton-app.jsx", error: String((e && e.message) || e) }); }

// uploads/skeleton-board.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — Page 3: Board (kanban + drawer).
// Sales/processing pipeline; drag cards between stages. The drawer carries
// record data, generated files, a prepared (editable) message, action buttons
// and mirror toggles for external connectors.

function ItemCard({
  item,
  onOpen,
  onDragStart
}) {
  const t = SK_CATS[item.cat];
  return /*#__PURE__*/React.createElement("div", {
    className: "sk-card",
    draggable: true,
    onDragStart: e => onDragStart(e, item.id),
    onClick: () => onOpen(item)
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-card-flag",
    style: {
      color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})`
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: t.icon,
    size: 13
  }), t.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13.5,
      lineHeight: 1.25
    }
  }, item.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)',
      marginTop: 4
    }
  }, item.org, " \xB7 ", item.loc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12,
      fontWeight: 600
    }
  }, fmtShort(item.value)), /*#__PURE__*/React.createElement(MatchBar, {
    value: item.match,
    w: 36
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
      paddingTop: 10,
      borderTop: '1px solid var(--border-soft)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 10.5,
      color: 'var(--ink-faint)'
    }
  }, item.id), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, item.files.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 10.5,
      color: 'var(--ink-faint)'
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "folder",
    size: 11
  }), item.files.length), /*#__PURE__*/React.createElement("span", {
    className: "sk-ava",
    style: {
      width: 22,
      height: 22,
      fontSize: 9.5
    }
  }, item.owner))));
}
function ItemDrawer({
  item,
  onClose
}) {
  const [tab, setTab] = React.useState('overview');
  const [msg, setMsg] = React.useState('');
  const [mirrors, setMirrors] = React.useState({
    planner: true,
    crm: false
  });
  React.useEffect(() => {
    if (item) {
      setTab('overview');
      setMsg(`Guten Tag ${item.contact.name},\n\nwir haben „${item.title}" (${item.org}) erfasst und möchten unser Interesse anmelden.\n\nFreundliche Grüsse`);
    }
  }, [item]);
  if (!item) return null;
  const t = SK_CATS[item.cat];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-drawer-head"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-card-flag",
    style: {
      color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})`,
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: t.icon,
    size: 13
  }), t.label), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose,
    "aria-label": "Schliessen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 23,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.15,
      margin: '8px 0 0'
    }
  }, item.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--ink-mid)',
      marginTop: 6
    }
  }, item.org, " \xB7 ", item.loc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat-l"
  }, "Wert"), fmtShort(item.value)), /*#__PURE__*/React.createElement("span", {
    className: "sk-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat-l"
  }, "Schwelle"), fmtShort(item.threshold)), /*#__PURE__*/React.createElement("span", {
    className: "sk-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat-l"
  }, "Treffer"), item.match, "%"), /*#__PURE__*/React.createElement("span", {
    className: "sk-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-stat-l"
  }, "Frist"), item.date))), /*#__PURE__*/React.createElement("div", {
    className: "sk-drawer-tabs"
  }, [['overview', 'Übersicht'], ['files', 'Dateien'], ['message', 'Nachricht']].map(([id, lbl]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: "sk-dtab" + (tab === id ? " on" : ""),
    onClick: () => setTab(id)
  }, lbl))), /*#__PURE__*/React.createElement("div", {
    className: "sk-drawer-body"
  }, tab === 'overview' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-contact"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-ava"
  }, item.contact.name.split(' ').map(p => p[0]).join('').slice(0, 2)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, item.contact.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, item.contact.role)), /*#__PURE__*/React.createElement("a", {
    className: "mono",
    href: `mailto:${item.contact.email}`,
    style: {
      fontSize: 11.5,
      color: 'var(--rust)'
    }
  }, item.contact.email)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label",
    style: {
      marginBottom: 8
    }
  }, "Externe Spiegelung"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-mirror"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-mirror-ic"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "grid",
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, "Task-Board"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, "Aufgabe spiegeln")), /*#__PURE__*/React.createElement(Toggle, {
    on: mirrors.planner,
    onClick: () => setMirrors(m => ({
      ...m,
      planner: !m.planner
    }))
  })), /*#__PURE__*/React.createElement("div", {
    className: "sk-mirror"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-mirror-ic"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "users",
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, "CRM"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, "Kontakt & Vorgang spiegeln")), /*#__PURE__*/React.createElement(Toggle, {
    on: mirrors.crm,
    onClick: () => setMirrors(m => ({
      ...m,
      crm: !m.crm
    }))
  }))))), tab === 'files' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label",
    style: {
      marginBottom: 4
    }
  }, "Generierte Dateien"), item.files.map((f, i) => /*#__PURE__*/React.createElement(FileChip, {
    key: i,
    name: f
  })), item.files.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--ink-faint)',
      fontSize: 13
    }
  }, "Noch keine Dateien generiert.")), tab === 'message' && /*#__PURE__*/React.createElement("div", {
    className: "sk-field"
  }, /*#__PURE__*/React.createElement("span", null, "Vorbereitete Nachricht"), /*#__PURE__*/React.createElement("textarea", {
    className: "sk-input sk-textarea",
    style: {
      minHeight: 220
    },
    value: msg,
    onChange: e => setMsg(e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sk-drawer-foot"
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "send"
  }, "Anfrage senden"), /*#__PURE__*/React.createElement(Btn, {
    icon: "calendar"
  }, "Termin vereinbaren"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    icon: "more",
    "aria-label": "Mehr"
  })));
}
function BoardView() {
  const [items, setItems] = React.useState(SK_ITEMS);
  const [drag, setDrag] = React.useState(null);
  const [over, setOver] = React.useState(null);
  const [open, setOpen] = React.useState(null);
  const onDragStart = (e, id) => {
    setDrag(id);
    e.dataTransfer.effectAllowed = 'move';
  };
  const onDrop = stageId => {
    if (drag) setItems(it => it.map(i => i.id === drag ? {
      ...i,
      stage: stageId
    } : i));
    setDrag(null);
    setOver(null);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    eyebrow: "Board",
    title: "Vorgangs-Board",
    subtitle: "Pipeline der erfassten Eintr\xE4ge. Karten zwischen Phasen ziehen; \xF6ffnen f\xFCr Daten, Dateien, Nachricht und externe Spiegelung.",
    right: /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      icon: "plus"
    }, "Neuer Eintrag")
  }), /*#__PURE__*/React.createElement("div", {
    className: "sk-board"
  }, SK_STAGES.map(st => {
    const cards = items.filter(i => i.stage === st.id);
    return /*#__PURE__*/React.createElement("div", {
      key: st.id,
      className: "sk-col" + (over === st.id ? " over" : ""),
      onDragOver: e => {
        e.preventDefault();
        setOver(st.id);
      },
      onDragLeave: () => setOver(o => o === st.id ? null : o),
      onDrop: () => onDrop(st.id)
    }, /*#__PURE__*/React.createElement("div", {
      className: "sk-col-head"
    }, /*#__PURE__*/React.createElement(Pill, {
      tone: st.tone
    }, st.name), /*#__PURE__*/React.createElement("span", {
      className: "sk-col-count"
    }, cards.length)), /*#__PURE__*/React.createElement("div", {
      className: "sk-col-body"
    }, cards.map(c => /*#__PURE__*/React.createElement(ItemCard, {
      key: c.id,
      item: c,
      onOpen: setOpen,
      onDragStart: onDragStart
    })), cards.length === 0 && /*#__PURE__*/React.createElement("div", {
      className: "sk-col-empty"
    }, "Hierher ziehen")));
  })), /*#__PURE__*/React.createElement(Drawer, {
    open: !!open,
    onClose: () => setOpen(null),
    width: 540
  }, /*#__PURE__*/React.createElement(ItemDrawer, {
    item: open,
    onClose: () => setOpen(null)
  })));
}
window.BoardView = BoardView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/skeleton-board.jsx", error: String((e && e.message) || e) }); }

// uploads/skeleton-data.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — neutral mock data layer.
// THE ONLY FILE YOU SWAP per solution. Keep the SHAPES, replace the nouns.
// One shared dataset for all three pages. Exposed on window (SK_*) so each
// babel script can read it.

/* ============ Category vocabulary (drives color coding) ============ */
// Replace labels/icons per solution; keep 4–8 keys with a tone each.
const CATS = {
  core: {
    label: 'Kategorie A',
    tone: 'green',
    icon: 'layers'
  },
  ext: {
    label: 'Kategorie B',
    tone: 'rust',
    icon: 'grid'
  },
  ops: {
    label: 'Kategorie C',
    tone: 'amber',
    icon: 'briefcase'
  },
  arch: {
    label: 'Kategorie D',
    tone: 'plain',
    icon: 'database'
  },
  flow: {
    label: 'Kategorie E',
    tone: 'green',
    icon: 'refresh'
  },
  signal: {
    label: 'Kategorie F',
    tone: 'rust',
    icon: 'star'
  }
};

/* ============ Sources / Connectors (page 1 master list) ============ */
const SOURCES = [{
  id: 'src-a',
  name: 'Quelle Alpha',
  region: 'R1',
  kind: 'Eingehender Datenstrom',
  host: 'alpha.example.com',
  on: true,
  status: 'live',
  foundToday: 7,
  total: 412,
  every: '15 Min',
  last: 'vor 4 Min'
}, {
  id: 'src-b',
  name: 'Quelle Beta',
  region: 'R1',
  kind: 'Externer Feed',
  host: 'beta.example.com',
  on: true,
  status: 'live',
  foundToday: 3,
  total: 189,
  every: '30 Min',
  last: 'vor 12 Min'
}, {
  id: 'src-c',
  name: 'Quelle Gamma',
  region: 'R2',
  kind: 'Öffentliches Register',
  host: 'gamma.example.org',
  on: true,
  status: 'live',
  foundToday: 11,
  total: 837,
  every: '1 Std',
  last: 'vor 22 Min'
}, {
  id: 'src-d',
  name: 'Quelle Delta',
  region: 'R2',
  kind: 'Sekundärer Feed',
  host: 'delta.example.org',
  on: false,
  status: 'paused',
  foundToday: 0,
  total: 256,
  every: '1 Std',
  last: 'vor 2 Tagen'
}, {
  id: 'src-x',
  name: 'Provider X',
  region: 'R3',
  kind: 'API · Webhook-Pipeline',
  host: 'api.providerx.io',
  on: true,
  status: 'live',
  foundToday: 5,
  total: 143,
  every: 'Webhook',
  last: 'vor 1 Min',
  provider: true
}];

/* ============ Records per source (the DB behind each source) ============ */
function doc(name, kind, size) {
  return {
    name,
    kind,
    size
  };
}
function rec(id, title, org, loc, cat, value, date, m1, m2, contact, match, docs) {
  return {
    id,
    title,
    org,
    loc,
    cat,
    value,
    date,
    m1,
    m2,
    contact,
    match,
    docs
  };
}
const RECORDS = {
  'src-a': [rec('A-7781', 'Datensatz Eichmatt', 'Organisation Zug', 'Standort R1-01', 'core', 18_400_000, '2026-07-14', 'Attribut X', 'Attribut Y', {
    name: 'Markus Brunner',
    role: 'Ansprechpartner',
    email: 'm.brunner@example.com',
    phone: '+41 41 728 21 00'
  }, 92, [doc('Dokument_A.pdf', 'PDF', '2.4 MB'), doc('Tabelle_A.xlsx', 'XLSX', '88 KB'), doc('Plan_A.dwg', 'DWG', '5.1 MB')]), rec('A-7769', 'Datensatz Horgen', 'Organisation Horgen', 'Standort R1-02', 'arch', 6_200_000, '2026-06-30', 'Attribut X', 'Attribut Y', {
    name: 'Sandra Keller',
    role: 'Ansprechpartner',
    email: 's.keller@example.com',
    phone: '+41 44 728 11 00'
  }, 78, [doc('Dokument_B.pdf', 'PDF', '1.8 MB'), doc('Anhang_B.pdf', 'PDF', '12.0 MB')]), rec('A-7742', 'Datensatz Seefeld', 'Organisation Zürich', 'Standort R1-03', 'flow', 24_800_000, '2026-08-05', 'Attribut X', 'Attribut Y', {
    name: 'Thomas Vogt',
    role: 'Ansprechpartner',
    email: 't.vogt@example.com',
    phone: '+41 44 412 11 11'
  }, 88, [doc('Dokument_C.pdf', 'PDF', '3.2 MB'), doc('Studie_C.pdf', 'PDF', '7.7 MB'), doc('Tabelle_C.xlsx', 'XLSX', '120 KB')]), rec('A-7728', 'Datensatz Affoltern', 'Organisation Affoltern', 'Standort R1-04', 'ops', 9_100_000, '2026-07-02', 'Attribut X', 'Attribut Y', {
    name: 'Peter Lang',
    role: 'Ansprechpartner',
    email: 'p.lang@example.com',
    phone: '+41 44 762 56 00'
  }, 64, [doc('Dokument_D.pdf', 'PDF', '2.0 MB'), doc('Plan_D.pdf', 'PDF', '4.3 MB')])],
  'src-b': [rec('B-114', 'Datensatz Buchholz', 'Organisation Uster', 'Standort R1-05', 'core', 32_000_000, '2026-09-12', 'Attribut X', 'Attribut Y', {
    name: 'Regula Frei',
    role: 'Ansprechpartner',
    email: 'kontakt@example.com',
    phone: '+41 44 944 70 00'
  }, 95, [doc('Programm_E.pdf', 'PDF', '4.9 MB'), doc('Plan_E.pdf', 'PDF', '6.2 MB'), doc('Formular_E.docx', 'DOCX', '42 KB')]), rec('B-098', 'Datensatz Wetzikon', 'Organisation Wetzikon', 'Standort R1-06', 'arch', 14_500_000, '2026-07-28', 'Attribut X', 'Attribut Y', {
    name: 'Beat Hofmann',
    role: 'Ansprechpartner',
    email: 'b.hofmann@example.com',
    phone: '+41 44 931 32 00'
  }, 71, [doc('Auftrag_F.pdf', 'PDF', '3.1 MB'), doc('Konzept_F.pdf', 'PDF', '1.4 MB')])],
  'src-c': [rec('C-441208', 'Datensatz Konstanz', 'Organisation Konstanz', 'Standort R2-01', 'core', 21_300_000, '2026-07-19', 'Attribut X', 'Attribut Y', {
    name: 'Julia Hartmann',
    role: 'Ansprechpartner',
    email: 'j.hartmann@example.com',
    phone: '+49 7531 900 0'
  }, 90, [doc('Unterlagen_G.pdf', 'PDF', '5.4 MB'), doc('Bogen_G.docx', 'DOCX', '96 KB'), doc('Tabelle_G.xlsx', 'XLSX', '140 KB')]), rec('C-440916', 'Datensatz Ravensburg', 'Organisation Ravensburg', 'Standort R2-02', 'flow', 58_000_000, '2026-08-22', 'Attribut X', 'Attribut Y', {
    name: 'Frank Berger',
    role: 'Ansprechpartner',
    email: 'f.berger@example.com',
    phone: '+49 751 85 0'
  }, 83, [doc('Wettbewerb_H.pdf', 'PDF', '6.8 MB'), doc('Matrix_H.xlsx', 'XLSX', '110 KB')]), rec('C-440755', 'Datensatz Freiburg', 'Organisation Freiburg', 'Standort R2-03', 'ext', 41_000_000, '2026-09-04', 'Attribut X', 'Attribut Y', {
    name: 'Anna Schuster',
    role: 'Ansprechpartner',
    email: 'a.schuster@example.com',
    phone: '+49 761 201 0'
  }, 76, [doc('Auslobung_I.pdf', 'PDF', '7.1 MB'), doc('Rahmen_I.pdf', 'PDF', '9.2 MB')])],
  'src-d': [rec('D-3318', 'Datensatz Lörrach (pausiert)', 'Organisation Lörrach', 'Standort R2-04', 'arch', 19_000_000, '2026-07-30', 'Attribut X', 'Attribut Y', {
    name: 'Klaus Wagner',
    role: 'Ansprechpartner',
    email: 'k.wagner@example.com',
    phone: '+49 7621 415 0'
  }, 69, [doc('Auslobung_J.pdf', 'PDF', '4.2 MB')])],
  'src-x': [rec('X-0291', 'Pipeline-Eintrag Nord', 'Provider X · Mandant 1', 'Standort R3-01', 'ops', 34_000_000, '2026-08-15', 'Attribut X', 'Attribut Y', {
    name: 'Sven Olsen',
    role: 'Ansprechpartner',
    email: 's.olsen@example.com',
    phone: '+49 40 300 0'
  }, 81, [doc('Briefing_K.pdf', 'PDF', '2.9 MB'), doc('Modell_K.ifc', 'IFC', '45 MB'), doc('Tabelle_K.xlsx', 'XLSX', '130 KB')]), rec('X-0287', 'Pipeline-Eintrag Süd', 'Provider X · Mandant 2', 'Standort R3-02', 'signal', 76_000_000, '2026-09-20', 'Attribut X', 'Attribut Y', {
    name: 'Petra Klein',
    role: 'Ansprechpartner',
    email: 'p.klein@example.com',
    phone: '+49 40 60606 0'
  }, 74, [doc('Steckbrief_L.pdf', 'PDF', '1.6 MB'), doc('Modell_L.ifc', 'IFC', '38 MB')])]
};

/* ============ Library — reference entries (page 2) ============ */
const LIBRARY = [{
  id: 'REF-01',
  name: 'Referenz Eins',
  cat: 'core',
  year: 2023,
  loc: 'Standort 1',
  value: 22_000_000,
  role: 'Rolle · Stufe 1–5',
  award: 'Auszeichnung'
}, {
  id: 'REF-02',
  name: 'Referenz Zwei',
  cat: 'flow',
  year: 2022,
  loc: 'Standort 2',
  value: 28_500_000,
  role: 'Rolle · Stufe 1–9'
}, {
  id: 'REF-03',
  name: 'Referenz Drei',
  cat: 'ext',
  year: 2024,
  loc: 'Standort 1',
  value: 41_000_000,
  role: 'Rolle · Stufe 2–5',
  award: 'Auszeichnung'
}, {
  id: 'REF-04',
  name: 'Referenz Vier',
  cat: 'arch',
  year: 2021,
  loc: 'Standort 3',
  value: 16_800_000,
  role: 'Rolle · Stufe 1–5'
}, {
  id: 'REF-05',
  name: 'Referenz Fünf',
  cat: 'signal',
  year: 2023,
  loc: 'Standort 1',
  value: 12_400_000,
  role: 'Rolle · Stufe 2–5'
}, {
  id: 'REF-06',
  name: 'Referenz Sechs',
  cat: 'arch',
  year: 2020,
  loc: 'Standort 4',
  value: 19_200_000,
  role: 'Rolle · Stufe 2–5'
}, {
  id: 'REF-07',
  name: 'Referenz Sieben',
  cat: 'core',
  year: 2024,
  loc: 'Standort 1',
  value: 8_900_000,
  role: 'Rolle · Stufe 2–5'
}, {
  id: 'REF-08',
  name: 'Referenz Acht',
  cat: 'ops',
  year: 2021,
  loc: 'Standort 1',
  value: 33_000_000,
  role: 'Rolle · Stufe 1–5'
}, {
  id: 'REF-09',
  name: 'Referenz Neun',
  cat: 'ext',
  year: 2023,
  loc: 'Standort 3',
  value: 52_000_000,
  role: 'Rolle · Stufe 2–8',
  award: 'Auszeichnung'
}, {
  id: 'REF-10',
  name: 'Referenz Zehn',
  cat: 'core',
  year: 2020,
  loc: 'Standort 4',
  value: 17_500_000,
  role: 'Rolle · Stufe 1–5',
  award: 'Auszeichnung'
}, {
  id: 'REF-11',
  name: 'Referenz Elf',
  cat: 'flow',
  year: 2022,
  loc: 'Standort 1',
  value: 36_000_000,
  role: 'Rolle · Stufe 1–9'
}, {
  id: 'REF-12',
  name: 'Referenz Zwölf',
  cat: 'arch',
  year: 2024,
  loc: 'Standort 1',
  value: 44_000_000,
  role: 'Rolle · Stufe 2–5'
}];

/* ============ Frame — selection profile (page 2 config) ============ */
const ALL_CAT_KEYS = Object.keys(CATS);
const DEFAULT_FRAME = {
  valMin: 8_000_000,
  valMax: 60_000_000,
  cats: ['core', 'ext', 'flow', 'arch'],
  regions: ['R1', 'R2', 'R3'],
  stageMin: 1,
  stageMax: 5,
  minThreshold: 400_000,
  maxDistance: 120,
  refRequired: true
};
const ALL_REGIONS = ['R1', 'R2', 'R3', 'R4', 'R5'];

/* ============ Templates (auto-filled documents, page 2) ============ */
const TEMPLATES = [{
  id: 'tpl-1',
  name: 'Vorlage A',
  file: 'Vorlage_A.xlsx',
  icon: 'file-text',
  desc: 'Standard-Vorlage, automatisch aus dem Datensatz befüllt.',
  auto: 14,
  fields: [['Titel', 'record.title'], ['Organisation', 'record.org'], ['Wert', 'record.value'], ['Frist', 'record.date'], ['Attribut X', 'record.m1']]
}, {
  id: 'tpl-2',
  name: 'Vorlage B',
  file: 'Vorlage_B.xlsx',
  icon: 'pie-chart',
  desc: 'Kalkulations-Vorlage mit abgeleiteten Feldern.',
  auto: 22,
  fields: [['Basiswert', 'record.value'], ['Stufen', 'record.m2'], ['Ansatz', 'profile.rate']]
}, {
  id: 'tpl-3',
  name: 'Vorlage C',
  file: 'Vorlage_C.xlsx',
  icon: 'trending-up',
  desc: 'Berechnungs-Vorlage nach Regelwerk.',
  auto: 9,
  fields: [['Basis', 'record.value'], ['Faktor', 'manuell'], ['Zone', 'manuell']]
}, {
  id: 'tpl-4',
  name: 'Vorlage D',
  file: 'Vorlage_D.docx',
  icon: 'folder',
  desc: 'Dossier-Vorlage mit passender Referenz-Auswahl.',
  auto: 6,
  fields: [['Kategorie', 'record.cat'], ['Referenzen', 'library.match'], ['Team', 'profile.team']]
}];

/* ============ Board stages + items (page 3 kanban) ============ */
const STAGES = [{
  id: 'inbox',
  name: 'Eingang',
  tone: 'amber'
}, {
  id: 'qual',
  name: 'Qualifiziert',
  tone: 'rust'
}, {
  id: 'progress',
  name: 'In Arbeit',
  tone: 'rust'
}, {
  id: 'sched',
  name: 'Geplant',
  tone: 'green'
}, {
  id: 'proposed',
  name: 'Vorgelegt',
  tone: 'green'
}, {
  id: 'done',
  name: 'Abgeschlossen',
  tone: 'green'
}];
function genFiles(which) {
  const map = {
    a: 'Vorlage_A.xlsx',
    b: 'Vorlage_B.xlsx',
    c: 'Vorlage_C.xlsx',
    d: 'Vorlage_D.docx'
  };
  return which.map(w => map[w]);
}
const ITEMS = [{
  id: 'I-2041',
  stage: 'inbox',
  srcId: 'B-114',
  title: 'Datensatz Buchholz',
  org: 'Organisation Uster',
  loc: 'Standort R1-05',
  cat: 'core',
  value: 32_000_000,
  threshold: 2_100_000,
  date: '2026-09-12',
  match: 95,
  owner: 'AB',
  source: 'Quelle Beta',
  files: genFiles(['a', 'b', 'd']),
  contact: {
    name: 'Regula Frei',
    role: 'Ansprechpartner',
    email: 'kontakt@example.com'
  }
}, {
  id: 'I-2040',
  stage: 'inbox',
  srcId: 'C-441208',
  title: 'Datensatz Konstanz',
  org: 'Organisation Konstanz',
  loc: 'Standort R2-01',
  cat: 'core',
  value: 21_300_000,
  threshold: 1_870_000,
  date: '2026-07-19',
  match: 90,
  owner: 'MK',
  source: 'Quelle Gamma',
  files: genFiles(['a', 'b']),
  contact: {
    name: 'Julia Hartmann',
    role: 'Ansprechpartner',
    email: 'j.hartmann@example.com'
  }
}, {
  id: 'I-2039',
  stage: 'inbox',
  srcId: 'A-7781',
  title: 'Datensatz Eichmatt',
  org: 'Organisation Zug',
  loc: 'Standort R1-01',
  cat: 'core',
  value: 18_400_000,
  threshold: 1_240_000,
  date: '2026-07-14',
  match: 92,
  owner: 'AB',
  source: 'Quelle Alpha',
  files: genFiles(['a', 'b', 'c', 'd']),
  contact: {
    name: 'Markus Brunner',
    role: 'Ansprechpartner',
    email: 'm.brunner@example.com'
  }
}, {
  id: 'I-2035',
  stage: 'qual',
  srcId: 'A-7742',
  title: 'Datensatz Seefeld',
  org: 'Organisation Zürich',
  loc: 'Standort R1-03',
  cat: 'flow',
  value: 24_800_000,
  threshold: 1_690_000,
  date: '2026-08-05',
  match: 88,
  owner: 'MK',
  source: 'Quelle Alpha',
  files: genFiles(['a', 'b', 'd']),
  contact: {
    name: 'Thomas Vogt',
    role: 'Ansprechpartner',
    email: 't.vogt@example.com'
  }
}, {
  id: 'I-2034',
  stage: 'qual',
  srcId: 'C-440916',
  title: 'Datensatz Ravensburg',
  org: 'Organisation Ravensburg',
  loc: 'Standort R2-02',
  cat: 'flow',
  value: 58_000_000,
  threshold: 4_200_000,
  date: '2026-08-22',
  match: 83,
  owner: 'AB',
  source: 'Quelle Gamma',
  files: genFiles(['a', 'b']),
  contact: {
    name: 'Frank Berger',
    role: 'Ansprechpartner',
    email: 'f.berger@example.com'
  }
}, {
  id: 'I-2030',
  stage: 'progress',
  srcId: 'X-0291',
  title: 'Pipeline-Eintrag Nord',
  org: 'Provider X · Mandant 1',
  loc: 'Standort R3-01',
  cat: 'ops',
  value: 34_000_000,
  threshold: 2_240_000,
  date: '2026-08-15',
  match: 81,
  owner: 'MK',
  source: 'Provider X',
  files: genFiles(['a', 'b', 'c', 'd']),
  contact: {
    name: 'Sven Olsen',
    role: 'Ansprechpartner',
    email: 's.olsen@example.com'
  },
  sentAt: 'vor 2 Tagen'
}, {
  id: 'I-2028',
  stage: 'progress',
  srcId: 'B-098',
  title: 'Datensatz Wetzikon',
  org: 'Organisation Wetzikon',
  loc: 'Standort R1-06',
  cat: 'arch',
  value: 14_500_000,
  threshold: 980_000,
  date: '2026-07-28',
  match: 71,
  owner: 'AB',
  source: 'Quelle Beta',
  files: genFiles(['a', 'd']),
  contact: {
    name: 'Beat Hofmann',
    role: 'Ansprechpartner',
    email: 'b.hofmann@example.com'
  },
  sentAt: 'vor 5 Tagen'
}, {
  id: 'I-2022',
  stage: 'sched',
  srcId: 'C-440755',
  title: 'Datensatz Freiburg',
  org: 'Organisation Freiburg',
  loc: 'Standort R2-03',
  cat: 'ext',
  value: 41_000_000,
  threshold: 3_050_000,
  date: '2026-09-04',
  match: 76,
  owner: 'MK',
  source: 'Quelle Gamma',
  files: genFiles(['a', 'b', 'c', 'd']),
  contact: {
    name: 'Anna Schuster',
    role: 'Ansprechpartner',
    email: 'a.schuster@example.com'
  },
  meetAt: '24. Juni · 14:00'
}, {
  id: 'I-2015',
  stage: 'proposed',
  srcId: 'A-7769',
  title: 'Datensatz Horgen',
  org: 'Organisation Horgen',
  loc: 'Standort R1-02',
  cat: 'arch',
  value: 6_200_000,
  threshold: 410_000,
  date: '2026-06-30',
  match: 78,
  owner: 'AB',
  source: 'Quelle Alpha',
  files: genFiles(['a', 'b', 'c']),
  contact: {
    name: 'Sandra Keller',
    role: 'Ansprechpartner',
    email: 's.keller@example.com'
  }
}, {
  id: 'I-2008',
  stage: 'done',
  srcId: 'REF-NEW',
  title: 'Datensatz Köniz',
  org: 'Organisation Köniz',
  loc: 'Standort R1-07',
  cat: 'signal',
  value: 11_800_000,
  threshold: 920_000,
  date: '—',
  match: 86,
  owner: 'MK',
  source: 'Quelle Alpha',
  files: genFiles(['a', 'b', 'c', 'd']),
  contact: {
    name: 'Urs Moser',
    role: 'Ansprechpartner',
    email: 'u.moser@example.com'
  }
}];
Object.assign(window, {
  SK_CATS: CATS,
  SK_SOURCES: SOURCES,
  SK_RECORDS: RECORDS,
  SK_LIBRARY: LIBRARY,
  SK_DEFAULT_FRAME: DEFAULT_FRAME,
  SK_ALL_CAT_KEYS: ALL_CAT_KEYS,
  SK_ALL_REGIONS: ALL_REGIONS,
  SK_TEMPLATES: TEMPLATES,
  SK_STAGES: STAGES,
  SK_ITEMS: ITEMS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/skeleton-data.jsx", error: String((e && e.message) || e) }); }

// uploads/skeleton-kit.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// LastOS · Skeleton Brand Kit — shared composition primitives.
// Neutral copy of the LastOS agent kit: every page is built from THESE blocks
// so each new "solution" inherits the exact same style. Loaded after lastos-icons.js.

/* ---------- icon bridge (uses LOIcons) ---------- */
function Ic({
  name,
  size = 16,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: window.LOIcons ? LOIcons.svg(name, size) : ''
    }
  });
}

/* ---------- primitives shared by every view ---------- */
function Pill({
  tone,
  mono,
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "pill" + (tone ? " " + tone : ""),
    style: mono ? {
      fontFamily: 'var(--font-mono)'
    } : null
  }, tone && tone !== 'plain' && /*#__PURE__*/React.createElement("span", {
    className: "d"
  }), children);
}
function PageHeader({
  eyebrow,
  title,
  subtitle,
  right
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 20,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, eyebrow && /*#__PURE__*/React.createElement("div", {
    className: "page-eyebrow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "d"
  }), eyebrow), /*#__PURE__*/React.createElement("h1", {
    className: "page-title",
    style: {
      marginTop: eyebrow ? 6 : 0
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    className: "page-subtitle",
    style: {
      maxWidth: 620
    }
  }, subtitle)), right && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexShrink: 0,
      paddingTop: 4
    }
  }, right));
}
function Btn({
  kind = 'secondary',
  icon,
  iconRight,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    className: "btn " + kind
  }, rest), icon && /*#__PURE__*/React.createElement(Ic, {
    name: icon,
    size: 14
  }), children, iconRight && /*#__PURE__*/React.createElement(Ic, {
    name: iconRight,
    size: 14
  }));
}
function MetricCard({
  label,
  value,
  delta,
  deltaTone,
  icon
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
      fontSize: 12.5,
      color: 'var(--ink-mid)'
    }
  }, /*#__PURE__*/React.createElement("span", null, label), icon && /*#__PURE__*/React.createElement(Ic, {
    name: icon,
    size: 14,
    style: {
      color: 'var(--ink-faint)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 36,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1
    }
  }, value), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11.5,
      fontWeight: 600,
      color: deltaTone === 'down' ? 'var(--error)' : 'var(--green)'
    }
  }, delta)));
}

// Generic, grid-driven data table. cols: [{key,label,align,mono,grow,width}]
function DataTable({
  cols,
  rows,
  renderCell
}) {
  const tmpl = cols.map(c => c.width ? c.width : c.grow ? `${c.grow}fr` : '1fr').join(' ');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-soft)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: tmpl,
      padding: '12px 18px',
      background: 'var(--hover)',
      fontSize: 11,
      fontFamily: 'var(--font-mono)',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--ink-faint)'
    }
  }, cols.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      textAlign: c.align || 'left'
    }
  }, c.label))), rows.map((r, ri) => /*#__PURE__*/React.createElement("div", {
    key: ri,
    className: "dt-row",
    style: {
      display: 'grid',
      gridTemplateColumns: tmpl,
      padding: '14px 18px',
      borderTop: '1px solid var(--border-soft)',
      alignItems: 'center',
      fontSize: 13
    }
  }, cols.map((c, ci) => /*#__PURE__*/React.createElement("div", {
    key: ci,
    className: c.mono ? 'mono' : '',
    style: {
      textAlign: c.align || 'left',
      color: c.mono ? 'var(--ink-mid)' : null
    }
  }, renderCell ? renderCell(r, c) : r[c.key])))));
}
function SectionTitle({
  children,
  note
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      margin: '4px 0 16px'
    }
  }, children, note && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-faint)',
      fontWeight: 400,
      fontFamily: 'var(--font-body)',
      fontSize: 14
    }
  }, " ", note));
}
function ActionBar({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "action-bar"
  }, children);
}

/* ---------- status vocabulary ---------- */
const AGENT_STATUS = {
  running: {
    dot: 'var(--amber)',
    label: 'Läuft',
    tone: 'amber'
  },
  review: {
    dot: 'var(--rust)',
    label: 'Review',
    tone: 'rust'
  },
  idle: {
    dot: 'var(--ink-ghost)',
    label: 'Bereit',
    tone: 'plain'
  },
  ok: {
    dot: 'var(--green)',
    label: 'Aktiv',
    tone: 'green'
  }
};
Object.assign(window, {
  Ic,
  Pill,
  PageHeader,
  Btn,
  MetricCard,
  DataTable,
  SectionTitle,
  ActionBar,
  AGENT_STATUS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/skeleton-kit.jsx", error: String((e && e.message) || e) }); }

// uploads/skeleton-library.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — Page 2: Library & Frame.
// The Frame (value range, category multi-select, regions, criteria) defines
// which incoming records qualify. Reference library + auto-filled templates
// with field-mapping that drives generated files.

function TemplatePreview({
  tpl,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "sk-modal-backdrop",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-modal",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-xls-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-xls-fileic"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "file-text",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14
    }
  }, tpl.file), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, tpl.auto, " Felder automatisch bef\xFCllt")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose,
    "aria-label": "Schliessen"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "x",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sk-xls-scroll"
  }, /*#__PURE__*/React.createElement("table", {
    className: "sk-xls"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    className: "sk-xls-corner"
  }), /*#__PURE__*/React.createElement("th", null, "A"), /*#__PURE__*/React.createElement("th", null, "B"))), /*#__PURE__*/React.createElement("tbody", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "1"), /*#__PURE__*/React.createElement("td", {
    className: "sk-xls-title",
    colSpan: 2
  }, tpl.name)), tpl.fields.map(([k, src], i) => /*#__PURE__*/React.createElement("tr", {
    key: i
  }, /*#__PURE__*/React.createElement("th", null, i + 2), /*#__PURE__*/React.createElement("td", {
    className: "sk-xls-key"
  }, k), /*#__PURE__*/React.createElement("td", {
    className: "sk-xls-val"
  }, src === 'manuell' ? /*#__PURE__*/React.createElement("span", {
    className: "sk-xls-cnote"
  }, "\u2014 manuell \u2014") : /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      color: 'var(--rust)'
    }
  }, '{' + src + '}'))))))), /*#__PURE__*/React.createElement("div", {
    className: "sk-xls-tabs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-xls-tab on"
  }, "Blatt 1"), /*#__PURE__*/React.createElement("span", {
    className: "sk-xls-tab"
  }, "Anhang"))));
}
function FramePanel({
  frame,
  setFrame
}) {
  const toggleCat = k => setFrame(f => ({
    ...f,
    cats: f.cats.includes(k) ? f.cats.filter(x => x !== k) : [...f.cats, k]
  }));
  const toggleReg = k => setFrame(f => ({
    ...f,
    regions: f.regions.includes(k) ? f.regions.filter(x => x !== k) : [...f.regions, k]
  }));
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "sliders",
    size: 18,
    style: {
      color: 'var(--rust)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      fontWeight: 700
    }
  }, "Rahmen")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--ink-mid)',
      lineHeight: 1.5
    }
  }, "Filter & Struktur f\xFCr eingehende Datens\xE4tze. Treffer werden automatisch als \u201ENeuer Eintrag\" angelegt."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-field"
  }, /*#__PURE__*/React.createElement("span", null, "Wertspanne"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12.5,
      fontWeight: 600
    }
  }, fmtShort(frame.valMin)), /*#__PURE__*/React.createElement("input", {
    className: "sk-range",
    type: "range",
    min: 1_000_000,
    max: 80_000_000,
    step: 1_000_000,
    value: frame.valMax,
    onChange: e => setFrame(f => ({
      ...f,
      valMax: +e.target.value
    }))
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12.5,
      fontWeight: 600
    }
  }, fmtShort(frame.valMax)))), /*#__PURE__*/React.createElement("div", {
    className: "sk-field"
  }, /*#__PURE__*/React.createElement("span", null, "Kategorien"), /*#__PURE__*/React.createElement("div", {
    className: "sk-chips"
  }, SK_ALL_CAT_KEYS.map(k => /*#__PURE__*/React.createElement(ChipSelect, {
    key: k,
    label: SK_CATS[k].label,
    icon: SK_CATS[k].icon,
    on: frame.cats.includes(k),
    onClick: () => toggleCat(k)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "sk-field"
  }, /*#__PURE__*/React.createElement("span", null, "Regionen"), /*#__PURE__*/React.createElement("div", {
    className: "sk-chips"
  }, SK_ALL_REGIONS.map(k => /*#__PURE__*/React.createElement(ChipSelect, {
    key: k,
    label: k,
    on: frame.regions.includes(k),
    onClick: () => toggleReg(k)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 14px',
      background: 'var(--surface-low)',
      border: '1px solid var(--border-soft)',
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, "Referenz erforderlich"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, "Nur Treffer mit passender Referenz")), /*#__PURE__*/React.createElement(Toggle, {
    on: frame.refRequired,
    onClick: () => setFrame(f => ({
      ...f,
      refRequired: !f.refRequired
    }))
  }))));
}
function LibraryView() {
  const [frame, setFrame] = React.useState(SK_DEFAULT_FRAME);
  const [q, setQ] = React.useState('');
  const [preview, setPreview] = React.useState(null);
  const refs = SK_LIBRARY.filter(r => r.name.toLowerCase().includes(q.toLowerCase()) || r.loc.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    eyebrow: "Wissen & Bibliothek",
    title: "Bibliothek & Rahmen",
    subtitle: "Der Rahmen entscheidet, welche eingehenden Datens\xE4tze zu Eintr\xE4gen werden. Referenzen und Vorlagen treiben die generierten Dateien."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '380px 1fr',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(FramePanel, {
    frame: frame,
    setFrame: setFrame
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    note: `· ${refs.length}`
  }, "Referenz-Bibliothek"), /*#__PURE__*/React.createElement("div", {
    className: "sk-inline-search"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "search",
    size: 14,
    style: {
      color: 'var(--ink-faint)'
    }
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Referenz suchen\u2026"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-soft)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-pf-head",
    style: {
      gridTemplateColumns: '26px 1fr 120px 90px 110px'
    }
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null, "Referenz"), /*#__PURE__*/React.createElement("span", null, "Kategorie"), /*#__PURE__*/React.createElement("span", null, "Jahr"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right'
    }
  }, "Wert")), refs.map(r => {
    const t = SK_CATS[r.cat];
    return /*#__PURE__*/React.createElement("div", {
      key: r.id,
      className: "sk-pf-row",
      style: {
        gridTemplateColumns: '26px 1fr 120px 90px 110px',
        borderTop: '1px solid var(--border-soft)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "sk-pf-ic",
      style: {
        background: `color-mix(in srgb, var(--${t.tone === 'plain' ? 'ink-soft' : t.tone}) 14%, transparent)`,
        color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})`
      }
    }, /*#__PURE__*/React.createElement(Ic, {
      name: t.icon,
      size: 14
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        fontSize: 13
      }
    }, r.name), r.award && /*#__PURE__*/React.createElement("span", {
      className: "sk-pf-award"
    }, /*#__PURE__*/React.createElement(Ic, {
      name: "star",
      size: 11
    }), r.award)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11.5,
        color: 'var(--ink-faint)',
        marginTop: 2
      }
    }, r.role, " \xB7 ", r.loc)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CatBadge, {
      cat: r.cat
    })), /*#__PURE__*/React.createElement("span", {
      className: "mono",
      style: {
        fontSize: 12.5,
        color: 'var(--ink-mid)'
      }
    }, r.year), /*#__PURE__*/React.createElement("span", {
      className: "mono",
      style: {
        fontSize: 12.5,
        fontWeight: 600,
        textAlign: 'right'
      }
    }, fmtShort(r.value)));
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionTitle, {
    note: "\xB7 automatisch bef\xFCllt"
  }, "Vorlagen"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 14
    }
  }, SK_TEMPLATES.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    className: "card",
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-tpl-ic"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: t.icon,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14
    }
  }, t.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--ink-mid)',
      marginTop: 3,
      lineHeight: 1.45
    }
  }, t.desc)), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 10.5,
      color: 'var(--green)',
      background: 'var(--green-tint)',
      padding: '2px 8px',
      borderRadius: 999,
      whiteSpace: 'nowrap'
    }
  }, t.auto, " auto")), /*#__PURE__*/React.createElement("button", {
    className: "sk-doc-chip",
    onClick: () => setPreview(t)
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-file-ext",
    style: {
      color: 'var(--green)',
      borderColor: 'color-mix(in srgb, var(--green) 36%, transparent)'
    }
  }, t.file.split('.').pop().toUpperCase()), /*#__PURE__*/React.createElement("span", {
    className: "sk-file-name"
  }, t.file), /*#__PURE__*/React.createElement("span", {
    className: "sk-tpl-open"
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "external",
    size: 12
  }), "Vorschau")))))))), preview && /*#__PURE__*/React.createElement(TemplatePreview, {
    tpl: preview,
    onClose: () => setPreview(null)
  }));
}
window.LibraryView = LibraryView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/skeleton-library.jsx", error: String((e && e.message) || e) }); }

// uploads/skeleton-sources.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — Page 1: Sources (master/detail).
// Master list of connectors with on/off toggles; selecting one lists the
// records from its DB. Each row expands to all fields + contact + documents.

function SourceRow({
  s,
  active,
  onSelect,
  onToggle
}) {
  const st = SK_CATS; // unused, kept for parity
  return /*#__PURE__*/React.createElement("div", {
    className: "sk-srow" + (active ? " active" : ""),
    onClick: () => onSelect(s.id)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-src-ic",
    style: {
      background: s.provider ? 'var(--amber-tint)' : 'var(--rust-tint)',
      color: s.provider ? 'var(--amber)' : 'var(--rust)'
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: s.provider ? 'link' : 'globe',
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 13.5
    }
  }, s.name), /*#__PURE__*/React.createElement(RegionBadge, {
    region: s.region
  })), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      fontSize: 11,
      color: 'var(--ink-faint)',
      marginTop: 3
    }
  }, s.host, " \xB7 ", s.kind))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, s.total), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--ink-faint)'
    }
  }, "Eintr\xE4ge")), s.on ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11,
      color: 'var(--green)',
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-live-dot"
  }), "live") : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--ink-faint)'
    }
  }, "pausiert"), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement(Toggle, {
    on: s.on,
    onClick: () => onToggle(s.id)
  }))));
}
function RecordRow({
  r,
  open,
  onToggle
}) {
  const tmpl = '120px 1fr 150px 120px 96px 64px';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-rec",
    style: {
      gridTemplateColumns: tmpl
    },
    onClick: onToggle
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 11.5,
      color: 'var(--ink-mid)'
    }
  }, r.id), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, r.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)',
      marginTop: 2
    }
  }, r.org, " \xB7 ", r.loc)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CatBadge, {
    cat: r.cat
  })), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12.5,
      fontWeight: 600
    }
  }, fmtShort(r.value)), /*#__PURE__*/React.createElement(MatchBar, {
    value: r.match
  }), /*#__PURE__*/React.createElement("span", {
    className: "sk-chev",
    style: {
      justifySelf: 'end',
      transform: open ? 'rotate(90deg)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "chevron-right",
    size: 16
  }))), open && /*#__PURE__*/React.createElement("div", {
    className: "sk-rec-detail"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16,
      marginTop: 14
    }
  }, [['Frist', r.date], ['Attribut X', r.m1], ['Attribut Y', r.m2], ['Wert', fmtVal(r.value)]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label"
  }, k), /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-val"
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr',
      gap: 18,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label",
    style: {
      marginBottom: 8
    }
  }, "Dokumente"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, r.docs.map((d, i) => /*#__PURE__*/React.createElement(FileChip, {
    key: i,
    name: d.name,
    kind: d.kind,
    size: d.size
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "sk-kv-label",
    style: {
      marginBottom: 8
    }
  }, "Kontakt (erkannt)"), /*#__PURE__*/React.createElement("div", {
    className: "sk-contact"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-ava"
  }, r.contact.name.split(' ').map(p => p[0]).join('').slice(0, 2)), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, r.contact.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, r.contact.role), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      fontSize: 11.5,
      color: 'var(--rust)',
      marginTop: 3
    }
  }, r.contact.email))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus"
  }, "Als Eintrag anlegen"), /*#__PURE__*/React.createElement(Btn, {
    icon: "external"
  }, "\xD6ffnen"))))));
}
function SourcesView() {
  const [sources, setSources] = React.useState(SK_SOURCES);
  const [active, setActive] = React.useState(SK_SOURCES[0].id);
  const [openRec, setOpenRec] = React.useState(null);
  const toggle = id => setSources(ss => ss.map(s => s.id === id ? {
    ...s,
    on: !s.on
  } : s));
  const src = sources.find(s => s.id === active);
  const recs = SK_RECORDS[active] || [];
  const liveCount = sources.filter(s => s.on).length;
  const todayCount = sources.reduce((a, s) => a + (s.on ? s.foundToday : 0), 0);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    eyebrow: "Quellen",
    title: "Quellen & Datenstr\xF6me",
    subtitle: "Verbundene Quellen mit Ein/Aus-Schalter. W\xE4hle eine Quelle, um ihre Eintr\xE4ge zu sehen \u2014 jede Zeile l\xE4sst sich aufklappen.",
    right: /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      icon: "plus"
    }, "Quelle hinzuf\xFCgen")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 14,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Quellen live",
    value: liveCount + '/' + sources.length,
    icon: "globe"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Neu heute",
    value: todayCount,
    delta: "+heute",
    icon: "trending-up"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Eintr\xE4ge gesamt",
    value: sources.reduce((a, s) => a + s.total, 0).toLocaleString('de-CH'),
    icon: "database"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "\xD8 Trefferquote",
    value: "84%",
    icon: "target"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '380px 1fr',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, null, "Quellen"), sources.map(s => /*#__PURE__*/React.createElement(SourceRow, {
    key: s.id,
    s: s,
    active: s.id === active,
    onSelect: setActive,
    onToggle: toggle
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionTitle, {
    note: `· ${recs.length} Einträge`
  }, src ? src.name : '—'), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-soft)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '120px 1fr 150px 120px 96px 64px',
      padding: '12px 18px',
      background: 'var(--hover)',
      fontSize: 11,
      fontFamily: 'var(--font-mono)',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--ink-faint)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "ID"), /*#__PURE__*/React.createElement("span", null, "Datensatz"), /*#__PURE__*/React.createElement("span", null, "Kategorie"), /*#__PURE__*/React.createElement("span", null, "Wert"), /*#__PURE__*/React.createElement("span", null, "Treffer"), /*#__PURE__*/React.createElement("span", null)), recs.map(r => /*#__PURE__*/React.createElement(RecordRow, {
    key: r.id,
    r: r,
    open: openRec === r.id,
    onToggle: () => setOpenRec(openRec === r.id ? null : r.id)
  })), recs.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 40,
      textAlign: 'center',
      color: 'var(--ink-faint)',
      fontSize: 13
    }
  }, "Keine Eintr\xE4ge \u2014 Quelle pausiert.")))));
}
window.SourcesView = SourcesView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/skeleton-sources.jsx", error: String((e && e.message) || e) }); }

// uploads/skeleton-ui.jsx
try { (() => {
// LastOS · Skeleton Brand Kit — shared helpers used by all three pages.

const fmtVal = n => '€ ' + n.toLocaleString('de-CH').replace(/'/g, '\u2009');
const fmtShort = n => n >= 1e6 ? '€ ' + (n / 1e6).toFixed(1).replace('.0', '') + ' Mio' : '€ ' + Math.round(n / 1e3) + 'k';
function CatBadge({
  cat
}) {
  const t = SK_CATS[cat] || SK_CATS.arch;
  return /*#__PURE__*/React.createElement(Pill, {
    tone: t.tone
  }, t.label);
}
function RegionBadge({
  region
}) {
  const c = {
    R1: 'var(--rust)',
    R2: 'var(--amber)',
    R3: 'var(--green)'
  }[region] || 'var(--ink-mid)';
  return /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 10.5,
      fontWeight: 600,
      color: c,
      background: 'color-mix(in srgb, ' + c + ' 12%, transparent)',
      padding: '2px 7px',
      borderRadius: 5,
      letterSpacing: '0.04em'
    }
  }, region);
}
function MatchBar({
  value,
  w = 46
}) {
  const tone = value >= 85 ? 'var(--green)' : value >= 70 ? 'var(--amber)' : 'var(--ink-soft)';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: w,
      height: 5,
      borderRadius: 999,
      background: 'var(--hover)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: value + '%',
      height: '100%',
      background: tone,
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      color: tone
    }
  }, value, "%"));
}
function Toggle({
  on,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: "sk-toggle" + (on ? " on" : ""),
    onClick: onClick,
    role: "switch",
    "aria-checked": on
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-knob"
  }));
}
function ChipSelect({
  label,
  on,
  onClick,
  icon
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: "sk-chip" + (on ? " on" : ""),
    onClick: onClick
  }, on && /*#__PURE__*/React.createElement(Ic, {
    name: "check",
    size: 12
  }), icon && !on && /*#__PURE__*/React.createElement(Ic, {
    name: icon,
    size: 12
  }), label);
}
function FileChip({
  name,
  kind,
  size,
  onClick
}) {
  const ext = (kind || name.split('.').pop()).toUpperCase();
  const col = {
    PDF: 'var(--error)',
    XLSX: 'var(--green)',
    DOCX: 'var(--rust)',
    DWG: 'var(--amber)',
    IFC: 'var(--amber)'
  }[ext] || 'var(--ink-mid)';
  return /*#__PURE__*/React.createElement("button", {
    className: "sk-file",
    onClick: onClick,
    title: name
  }, /*#__PURE__*/React.createElement("span", {
    className: "sk-file-ext",
    style: {
      color: col,
      borderColor: 'color-mix(in srgb,' + col + ' 36%, transparent)'
    }
  }, ext), /*#__PURE__*/React.createElement("span", {
    className: "sk-file-name"
  }, name), size && /*#__PURE__*/React.createElement("span", {
    className: "sk-file-size mono"
  }, size), /*#__PURE__*/React.createElement(Ic, {
    name: "download",
    size: 13,
    style: {
      color: 'var(--ink-faint)'
    }
  }));
}
function Drawer({
  open,
  onClose,
  children,
  width = 540
}) {
  React.useEffect(() => {
    const h = e => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sk-backdrop" + (open ? " show" : ""),
    onClick: onClose
  }), /*#__PURE__*/React.createElement("aside", {
    className: "sk-drawer" + (open ? " show" : ""),
    style: {
      width
    }
  }, open && children));
}
Object.assign(window, {
  fmtVal,
  fmtShort,
  CatBadge,
  RegionBadge,
  MatchBar,
  Toggle,
  ChipSelect,
  FileChip,
  Drawer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/skeleton-ui.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.FileChip = __ds_scope.FileChip;

__ds_ns.MatchBar = __ds_scope.MatchBar;

__ds_ns.MetricCard = __ds_scope.MetricCard;

__ds_ns.Drawer = __ds_scope.Drawer;

__ds_ns.ChipSelect = __ds_scope.ChipSelect;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Toggle = __ds_scope.Toggle;

})();
