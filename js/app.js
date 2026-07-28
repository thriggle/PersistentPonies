import { store } from './state.js';
import { races } from './data.js';
import { firstNames, lastNames, tags } from './nameData.js';
import * as UI from './ui.js';

let currentTheme = 'dark';

function init() {
  UI.initDropdowns();
  
  // Apply initial race default talent if talents are empty
  if (store.state.talents.length === 0 && races[store.state.race]) {
    store.addTalent({ name: races[store.state.race].defaultTalent, dice: 'd4', notes: '' });
  }

  // Bind UI to State
  store.subscribe((state) => {
    const maxStamina = store.getMaxStamina();
    UI.renderIdentity(state);
    UI.renderStats(state, maxStamina);
    UI.renderCutieMark(state, store);
    UI.renderBits(state);
    UI.renderSimpleList(UI.DOM.quirksList, state.quirks, 'quirks', store);
    UI.renderSimpleList(UI.DOM.inventoryList, state.inventory, 'inventory', store);
    UI.renderTalents(state.talents, store);
    UI.renderHistory(state.levelingHistory, store);
  });

  // Bind Events
  bindEvents();

  // Initial render
  store.notify();
}

function bindEvents() {
  // Theme
  UI.DOM.themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    UI.applyTheme(currentTheme);
  });

  // Export / Import
  UI.DOM.btnExport.addEventListener('click', () => {
    const json = store.exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${store.state.name || 'character'}_tails_sheet.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  UI.DOM.btnImport.addEventListener('click', () => {
    UI.DOM.fileImport.click();
  });

  UI.DOM.fileImport.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const success = store.importData(ev.target.result);
      if (!success) alert("Failed to import character data.");
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset
  });

  // Name Generation
  UI.DOM.btnGenerateName.addEventListener('click', () => {
    const selectedTag = UI.DOM.nameTagSelect.value;
    let targetTag = selectedTag;
    
    if (selectedTag === 'random_tag') {
      targetTag = tags[Math.floor(Math.random() * tags.length)];
    }
    
    let possibleFirsts = firstNames;
    let possibleLasts = lastNames;
    
    if (targetTag !== 'any') {
      possibleFirsts = firstNames.filter(n => n.tags.includes(targetTag));
      possibleLasts = lastNames.filter(n => n.tags.includes(targetTag));
    }
    
    if (possibleFirsts.length === 0) possibleFirsts = firstNames;
    if (possibleLasts.length === 0) possibleLasts = lastNames;
    
    const first = possibleFirsts[Math.floor(Math.random() * possibleFirsts.length)].word;
    const last = possibleLasts[Math.floor(Math.random() * possibleLasts.length)].word;
    
    store.update({ name: `${first} ${last}` });
  });

  // Identity
  UI.DOM.charName.addEventListener('change', (e) => store.update({ name: e.target.value }));
  UI.DOM.charRace.addEventListener('change', (e) => {
    const newRace = e.target.value;
    store.update({ race: newRace });
    // Note: In a fully strict system we might remove the old default talent and add the new one,
    // but for flexibility we let the user manage it manually after initial creation.
  });
  UI.DOM.charElement.addEventListener('change', (e) => store.update({ element: e.target.value }));
  UI.DOM.charLevel.addEventListener('change', (e) => store.update({ level: parseInt(e.target.value, 10) || 1 }));

  // Stats
  UI.DOM.traitBody.addEventListener('change', (e) => store.updateTrait('body', e.target.value));
  UI.DOM.traitMind.addEventListener('change', (e) => store.updateTrait('mind', e.target.value));
  UI.DOM.traitCharm.addEventListener('change', (e) => store.updateTrait('charm', e.target.value));
  UI.DOM.staminaCurrent.addEventListener('change', (e) => store.updateStamina(parseInt(e.target.value, 10) || 0));

  // Add buttons
  UI.DOM.btnAddTalent.addEventListener('click', () => {
    store.addTalent({ name: '', dice: 'd4', notes: '' });
  });

  UI.DOM.btnAddHistory.addEventListener('click', () => {
    store.addLevelHistory({ level: store.state.level + 1, changes: '' });
  });

  UI.DOM.btnAddQuirk.addEventListener('click', () => store.addArrayItem('quirks'));
  UI.DOM.btnAddInventory.addEventListener('click', () => store.addArrayItem('inventory'));

  // Bits
  UI.DOM.charBits.addEventListener('change', (e) => store.update({ bits: parseInt(e.target.value, 10) || 0 }));

  // Cutie Mark
  UI.DOM.cutieMarkDesc.addEventListener('change', (e) => store.updateCutieMark({ description: e.target.value }));
  UI.DOM.cutieMarkSvg.addEventListener('input', (e) => store.updateCutieMark({ svg: e.target.value }));
  
  UI.DOM.cmTabBtns.forEach(btn => {
    btn.addEventListener('click', () => store.updateCutieMark({ mode: btn.dataset.tab }));
  });
  
  UI.DOM.btnAddCMLayer.addEventListener('click', () => {
    // Default to star
    store.addCutieMarkLayer({
      stencil: 'star',
      colors: ['#ff66b2', '#ffffff'],
      x: 50,
      y: 50,
      scale: 1,
      rotation: 0
    });
  });
}

// Boot
document.addEventListener('DOMContentLoaded', init);
