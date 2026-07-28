import { diceTypes, elementsOfHarmony, races, talents } from './data.js';
import { tags } from './nameData.js';
import { stencils } from './stencils.js';

// DOM Elements
const DOM = {
  themeToggle: document.getElementById('theme-toggle'),
  btnImport: document.getElementById('btn-import'),
  btnExport: document.getElementById('btn-export'),
  fileImport: document.getElementById('file-import'),
  
  charName: document.getElementById('char-name'),
  nameTagSelect: document.getElementById('name-tag-select'),
  btnGenerateName: document.getElementById('btn-generate-name'),
  charRace: document.getElementById('char-race'),
  charElement: document.getElementById('char-element'),
  charLevel: document.getElementById('char-level'),
  
  traitBody: document.getElementById('trait-body'),
  traitMind: document.getElementById('trait-mind'),
  traitCharm: document.getElementById('trait-charm'),
  
  staminaCurrent: document.getElementById('stamina-current'),
  staminaMax: document.getElementById('stamina-max'),
  
  talentsList: document.getElementById('talents-list'),
  btnAddTalent: document.getElementById('btn-add-talent'),
  
  historyList: document.getElementById('history-list'),
  btnAddHistory: document.getElementById('btn-add-history'),
  
  quirksList: document.getElementById('quirks-list'),
  btnAddQuirk: document.getElementById('btn-add-quirk'),
  
  inventoryList: document.getElementById('inventory-list'),
  btnAddInventory: document.getElementById('btn-add-inventory'),
  
  charBits: document.getElementById('char-bits'),
  
  cutieMarkDesc: document.getElementById('cutie-mark-desc'),
  cutieMarkSvg: document.getElementById('cutie-mark-svg'),
  svgPreview: document.getElementById('svg-preview'),
  talentsDatalist: document.getElementById('talents-datalist'),
  
  // Cutie Mark Editor
  cmTabBtns: document.querySelectorAll('.cm-tab-btn'),
  cmTabContents: document.querySelectorAll('.cm-tab-content'),
  btnAddCMLayer: document.getElementById('btn-add-cm-layer'),
  cmLayersList: document.getElementById('cm-layers-list'),
  tplCMLayer: document.getElementById('tpl-cm-layer')
};

function populateSelect(selectElement, options, selectedValue) {
  selectElement.innerHTML = '';
  options.forEach(opt => {
    const el = document.createElement('option');
    el.value = opt.label || opt;
    el.textContent = opt.label || opt;
    if (el.value === selectedValue) {
      el.selected = true;
    }
    selectElement.appendChild(el);
  });
}

export function initDropdowns() {
  populateSelect(DOM.charRace, Object.keys(races), 'Earth Pony');
  populateSelect(DOM.charElement, elementsOfHarmony, 'Magic');
  
  populateSelect(DOM.traitBody, diceTypes, 'd4');
  populateSelect(DOM.traitMind, diceTypes, 'd4');
  populateSelect(DOM.traitCharm, diceTypes, 'd6');
  
  DOM.talentsDatalist.innerHTML = '';
  talents.forEach(t => {
    const el = document.createElement('option');
    el.value = t.name;
    DOM.talentsDatalist.appendChild(el);
  });
  
  // Populate name tags
  tags.forEach(tag => {
    const el = document.createElement('option');
    el.value = tag;
    el.textContent = tag.charAt(0).toUpperCase() + tag.slice(1);
    DOM.nameTagSelect.appendChild(el);
  });
}

export function renderIdentity(state) {
  if (DOM.charName.value !== state.name) DOM.charName.value = state.name;
  if (DOM.charRace.value !== state.race) DOM.charRace.value = state.race;
  if (DOM.charElement.value !== state.element) DOM.charElement.value = state.element;
  if (DOM.charLevel.value !== String(state.level)) DOM.charLevel.value = state.level;
}

export function renderStats(state, maxStamina) {
  if (DOM.traitBody.value !== state.traits.body) DOM.traitBody.value = state.traits.body;
  if (DOM.traitMind.value !== state.traits.mind) DOM.traitMind.value = state.traits.mind;
  if (DOM.traitCharm.value !== state.traits.charm) DOM.traitCharm.value = state.traits.charm;
  
  if (DOM.staminaCurrent.value !== String(state.stamina.current)) DOM.staminaCurrent.value = state.stamina.current;
  DOM.staminaMax.textContent = maxStamina;
}

export function renderCutieMark(state, store) {
  if (DOM.cutieMarkDesc.value !== state.cutieMark.description) {
    DOM.cutieMarkDesc.value = state.cutieMark.description;
  }
  if (DOM.cutieMarkSvg.value !== state.cutieMark.svg) {
    DOM.cutieMarkSvg.value = state.cutieMark.svg;
  }
  
  if (state.cutieMark.svg.trim()) {
    DOM.svgPreview.innerHTML = state.cutieMark.svg;
  } else {
    DOM.svgPreview.innerHTML = '<span class="placeholder-text">Preview</span>';
  }

  // Update tabs UI based on mode
  DOM.cmTabBtns.forEach(btn => {
    if (btn.dataset.tab === state.cutieMark.mode) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  DOM.cmTabContents.forEach(content => {
    if (content.id === `cm-tab-${state.cutieMark.mode}`) {
      content.classList.add('active');
      content.style.display = 'block';
    } else {
      content.classList.remove('active');
      content.style.display = 'none';
    }
  });

  // Render Layers
  const layers = state.cutieMark.layers || [];
  const currentNodes = Array.from(DOM.cmLayersList.children);
  
  const needsFullRender = currentNodes.length !== layers.length || 
                          currentNodes.some((node, i) => node.dataset.stencil !== layers[i].stencil);

  if (needsFullRender) {
    DOM.cmLayersList.innerHTML = '';
    layers.forEach((layer, index) => {
      const clone = DOM.tplCMLayer.content.cloneNode(true);
      const layerItem = clone.querySelector('.cm-layer-item');
      layerItem.dataset.stencil = layer.stencil;
      
      // Only allow dragging via the handle
      const handle = layerItem.querySelector('.cm-layer-handle');
      handle.addEventListener('mousedown', () => layerItem.setAttribute('draggable', 'true'));
      handle.addEventListener('mouseup', () => layerItem.removeAttribute('draggable'));
      handle.addEventListener('mouseleave', () => layerItem.removeAttribute('draggable'));
      
      // Drag and Drop
      layerItem.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', index);
        e.dataTransfer.effectAllowed = 'move';
        setTimeout(() => layerItem.classList.add('dragging'), 0);
      });
      layerItem.addEventListener('dragend', () => {
        layerItem.classList.remove('dragging');
      });
      layerItem.addEventListener('dragover', (e) => {
        e.preventDefault(); // Necessary to allow dropping
        e.dataTransfer.dropEffect = 'move';
        layerItem.classList.add('drag-over');
      });
      layerItem.addEventListener('dragleave', () => {
        layerItem.classList.remove('drag-over');
      });
      layerItem.addEventListener('drop', (e) => {
        e.preventDefault();
        layerItem.classList.remove('drag-over');
        const oldIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
        if (!isNaN(oldIndex) && oldIndex !== index) {
          store.reorderCutieMarkLayer(oldIndex, index);
        }
      });
      
      // Stencil select
      const selectStencil = clone.querySelector('.cm-layer-stencil');
      Object.keys(stencils).forEach(key => {
        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = stencils[key].name;
        selectStencil.appendChild(opt);
      });
      selectStencil.value = layer.stencil;
      selectStencil.addEventListener('change', (e) => {
        const newStencil = e.target.value;
        const defaultColors = [...stencils[newStencil].defaultColors];
        store.updateCutieMarkLayer(index, { stencil: newStencil, colors: defaultColors });
      });

      // Actions
      clone.querySelector('.btn-duplicate').addEventListener('click', () => store.duplicateCutieMarkLayer(index));
      clone.querySelector('.btn-remove').addEventListener('click', () => store.removeCutieMarkLayer(index));

      // Sliders
      const bindSlider = (selector, prop, parseFn) => {
        const input = clone.querySelector(selector);
        input.value = layer[prop];
        input.addEventListener('input', (e) => {
          store.updateCutieMarkLayer(index, { [prop]: parseFn(e.target.value) });
        });
      };
      bindSlider('.cm-scale', 'scale', parseFloat);
      bindSlider('.cm-rotation', 'rotation', parseInt);
      bindSlider('.cm-x', 'x', parseInt);
      bindSlider('.cm-y', 'y', parseInt);

      // Color Pickers
      const colorPickersContainer = clone.querySelector('.cm-color-pickers');
      const stencilDef = stencils[layer.stencil];
      const numColors = stencilDef ? stencilDef.defaultColors.length : 0;
      for (let c = 0; c < numColors; c++) {
        const cp = document.createElement('input');
        cp.type = 'color';
        cp.value = layer.colors[c] || stencilDef.defaultColors[c] || '#000000';
        cp.addEventListener('input', (e) => {
          const newColors = [...layer.colors];
          newColors[c] = e.target.value;
          store.updateCutieMarkLayer(index, { colors: newColors });
        });
        colorPickersContainer.appendChild(cp);
      }

      DOM.cmLayersList.appendChild(clone);
    });
  } else {
    // Fast path: just update values without rebuilding DOM
    layers.forEach((layer, index) => {
      const node = currentNodes[index];
      
      const scaleInput = node.querySelector('.cm-scale');
      if (parseFloat(scaleInput.value) !== layer.scale) scaleInput.value = layer.scale;
      
      const rotInput = node.querySelector('.cm-rotation');
      if (parseInt(rotInput.value) !== layer.rotation) rotInput.value = layer.rotation;
      
      const xInput = node.querySelector('.cm-x');
      if (parseInt(xInput.value) !== layer.x) xInput.value = layer.x;
      
      const yInput = node.querySelector('.cm-y');
      if (parseInt(yInput.value) !== layer.y) yInput.value = layer.y;
      
      const colorPickers = node.querySelectorAll('.cm-color-pickers input[type="color"]');
      layer.colors.forEach((c, i) => {
        if (colorPickers[i] && colorPickers[i].value !== c) {
          colorPickers[i].value = c;
        }
      });
    });
  }
}

export function renderBits(state) {
  if (DOM.charBits.value !== String(state.bits)) DOM.charBits.value = state.bits;
}

// Generic renderer for simple lists (quirks, inventory)
export function renderSimpleList(container, items, arrayName, store) {
  container.innerHTML = '';
  items.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'list-item-simple';
    
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'input-md';
    input.value = item;
    input.addEventListener('change', (e) => store.updateArrayItem(arrayName, index, e.target.value));
    
    const btnRemove = document.createElement('button');
    btnRemove.className = 'btn-remove btn-icon';
    btnRemove.innerHTML = '×';
    btnRemove.title = 'Remove';
    btnRemove.addEventListener('click', () => store.removeArrayItem(arrayName, index));
    
    div.appendChild(input);
    div.appendChild(btnRemove);
    container.appendChild(div);
  });
}

export function renderTalents(characterTalents, store) {
  DOM.talentsList.innerHTML = '';
  const template = document.getElementById('tpl-talent');
  
  characterTalents.forEach((talent, index) => {
    const clone = template.content.cloneNode(true);
    
    const nameInput = clone.querySelector('.talent-name');
    nameInput.value = talent.name || '';
    nameInput.addEventListener('change', (e) => store.updateTalent(index, { name: e.target.value }));
    
    const predefined = talents.find(t => t.name.toLowerCase() === (talent.name || '').toLowerCase());
    const hintDiv = clone.querySelector('.talent-desc-hint');
    if (predefined && hintDiv) {
      hintDiv.textContent = `[${predefined.restriction}] ${predefined.description}`;
    } else if (hintDiv) {
      hintDiv.textContent = '';
    }
    
    const diceSelect = clone.querySelector('.talent-dice');
    populateSelect(diceSelect, diceTypes, talent.dice || 'd4');
    diceSelect.addEventListener('change', (e) => store.updateTalent(index, { dice: e.target.value }));
    
    const notesInput = clone.querySelector('.talent-notes');
    notesInput.value = talent.notes || '';
    notesInput.addEventListener('change', (e) => store.updateTalent(index, { notes: e.target.value }));
    
    const btnRemove = clone.querySelector('.btn-remove');
    btnRemove.addEventListener('click', () => store.removeTalent(index));
    
    DOM.talentsList.appendChild(clone);
  });
}

export function renderHistory(history, store) {
  DOM.historyList.innerHTML = '';
  history.forEach((entry, index) => {
    const div = document.createElement('div');
    div.className = 'history-item';
    
    const levelInput = document.createElement('input');
    levelInput.type = 'number';
    levelInput.className = 'history-level input-md';
    levelInput.value = entry.level;
    levelInput.min = "1";
    levelInput.addEventListener('change', (e) => {
      const newHistory = [...store.state.levelingHistory];
      newHistory[index].level = parseInt(e.target.value, 10);
      store.update({ levelingHistory: newHistory });
    });
    
    const descInput = document.createElement('input');
    descInput.type = 'text';
    descInput.className = 'history-desc input-md';
    descInput.value = entry.changes;
    descInput.placeholder = 'e.g. Increased Body, Added Teleport';
    descInput.addEventListener('change', (e) => {
      const newHistory = [...store.state.levelingHistory];
      newHistory[index].changes = e.target.value;
      store.update({ levelingHistory: newHistory });
    });
    
    const btnRemove = document.createElement('button');
    btnRemove.className = 'btn-remove btn-icon';
    btnRemove.innerHTML = '×';
    btnRemove.title = 'Remove';
    btnRemove.addEventListener('click', () => store.removeLevelHistory(index));
    
    div.appendChild(levelInput);
    div.appendChild(descInput);
    div.appendChild(btnRemove);
    DOM.historyList.appendChild(div);
  });
}

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = DOM.themeToggle.querySelector('.icon');
  icon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

export { DOM };
