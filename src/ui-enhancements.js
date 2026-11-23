"use strict";
// Dodatkowy interfejs bez modyfikowania logiki pobierania danych.
(() => {
  const tabs = [...document.querySelectorAll('.view-tab')];
  const panels = [...document.querySelectorAll('.view-panel')];
  const valid = new Set(tabs.map(t => t.dataset.view));
  function selectView(view, focus = false) {
    if (!valid.has(view)) view = 'overview';
    for (const tab of tabs) {
      const active = tab.dataset.view === view;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    }
    for (const panel of panels) panel.hidden = panel.id !== `view-${view}`;
    // Zapamiętaj aktywną zakładkę w adresie, bez przewijania do kotwicy.
    history.replaceState(null, '', `${location.pathname}${location.search}#${view}`);
  }
  const hash = location.hash.slice(1);
  const anchorMap = {'map-title':'map','regions-title':'ranking','region-compare-title':'compare',
    'compare-title':'compare','community-title':'insights','table-title':'data'};
  selectView(valid.has(hash) ? hash : (anchorMap[hash] || 'overview'));
  for (let i = 0; i < tabs.length; i++) {
    const tab = tabs[i];
    tab.addEventListener('click', () => selectView(tab.dataset.view));
    tab.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length-1 :
        (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      selectView(tabs[next].dataset.view, true);
    });
  }
  // Wyszukiwarka działa na wierszach tworzonych przez oryginalny app.js.
  const chart = document.getElementById('region-chart');
  const search = document.getElementById('region-search');
  function applySearch() {
    const query = search.value.trim().toLocaleLowerCase('pl');
    const rows = [...chart.querySelectorAll('.region-row')];
    let visible = 0;
    for (const row of rows) {
      const match = row.querySelector('.region-name')?.textContent.toLocaleLowerCase('pl').includes(query);
      row.hidden = !match;
      if (match) visible++;
    }
    search.setAttribute('aria-label', `Znajdź województwo, wyniki: ${visible}`);
  }
  search.addEventListener('input', applySearch);
  new MutationObserver(applySearch).observe(chart, {childList:true});
})();
