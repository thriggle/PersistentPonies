import { diceTypes } from './data.js';
import { generateSVG } from './stencils.js';

function getDiceSides(diceLabel) {
  const dice = diceTypes.find(d => d.label === diceLabel);
  return dice ? dice.value : 0;
}

const defaultCharacter = {
  name: '',
  race: 'Earth Pony', // default
  element: 'Magic',
  level: 1,
  traits: {
    body: 'd4',
    mind: 'd4',
    charm: 'd6'
  },
  stamina: {
    current: 8
  },
  talents: [],
  quirks: [''],
  inventory: [''],
  bits: 0,
  cutieMark: {
    description: '',
    svg: '',
    mode: 'visual',
    layers: []
  },
  levelingHistory: []
};

// Simple store pattern
export const store = {
  state: JSON.parse(JSON.stringify(defaultCharacter)),
  listeners: [],

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  },

  notify() {
    this.listeners.forEach(listener => listener(this.state));
  },

  update(updates) {
    // Merge updates into state (shallow merge at top level, manual for deep objects if needed, 
    // but we can just replace properties)
    this.state = { ...this.state, ...updates };
    this.notify();
  },

  updateTrait(trait, value) {
    this.state.traits = { ...this.state.traits, [trait]: value };
    this.notify();
  },

  updateStamina(current) {
    this.state.stamina = { ...this.state.stamina, current };
    this.notify();
  },

  updateCutieMark(updates) {
    this.state.cutieMark = { ...this.state.cutieMark, ...updates };
    if (updates.mode === 'visual' || (this.state.cutieMark.mode === 'visual' && updates.layers)) {
      this.state.cutieMark.svg = generateSVG(this.state.cutieMark.layers);
    }
    this.notify();
  },

  addCutieMarkLayer(layer) {
    this.state.cutieMark.layers = [...this.state.cutieMark.layers, layer];
    if (this.state.cutieMark.mode === 'visual') {
      this.state.cutieMark.svg = generateSVG(this.state.cutieMark.layers);
    }
    this.notify();
  },

  updateCutieMarkLayer(index, updates) {
    const newLayers = [...this.state.cutieMark.layers];
    newLayers[index] = { ...newLayers[index], ...updates };
    this.state.cutieMark.layers = newLayers;
    if (this.state.cutieMark.mode === 'visual') {
      this.state.cutieMark.svg = generateSVG(this.state.cutieMark.layers);
    }
    this.notify();
  },

  removeCutieMarkLayer(index) {
    const newLayers = [...this.state.cutieMark.layers];
    newLayers.splice(index, 1);
    this.state.cutieMark.layers = newLayers;
    if (this.state.cutieMark.mode === 'visual') {
      this.state.cutieMark.svg = generateSVG(this.state.cutieMark.layers);
    }
    this.notify();
  },

  duplicateCutieMarkLayer(index) {
    const newLayers = [...this.state.cutieMark.layers];
    const clonedLayer = JSON.parse(JSON.stringify(newLayers[index]));
    // Offset slightly so it's visible as a duplicate
    clonedLayer.x += 10;
    clonedLayer.y += 10;
    newLayers.splice(index + 1, 0, clonedLayer);
    this.state.cutieMark.layers = newLayers;
    if (this.state.cutieMark.mode === 'visual') {
      this.state.cutieMark.svg = generateSVG(this.state.cutieMark.layers);
    }
    this.notify();
  },

  reorderCutieMarkLayer(oldIndex, newIndex) {
    const newLayers = [...this.state.cutieMark.layers];
    const [movedLayer] = newLayers.splice(oldIndex, 1);
    newLayers.splice(newIndex, 0, movedLayer);
    this.state.cutieMark.layers = newLayers;
    if (this.state.cutieMark.mode === 'visual') {
      this.state.cutieMark.svg = generateSVG(this.state.cutieMark.layers);
    }
    this.notify();
  },

  addTalent(talent) {
    this.state.talents = [...this.state.talents, talent];
    this.notify();
  },

  updateTalent(index, updates) {
    const newTalents = [...this.state.talents];
    newTalents[index] = { ...newTalents[index], ...updates };
    this.state.talents = newTalents;
    this.notify();
  },

  removeTalent(index) {
    const newTalents = [...this.state.talents];
    newTalents.splice(index, 1);
    this.state.talents = newTalents;
    this.notify();
  },

  updateArrayItem(arrayName, index, value) {
    const newArray = [...this.state[arrayName]];
    newArray[index] = value;
    this.state = { ...this.state, [arrayName]: newArray };
    this.notify();
  },

  addArrayItem(arrayName, value = '') {
    this.state = { ...this.state, [arrayName]: [...this.state[arrayName], value] };
    this.notify();
  },

  removeArrayItem(arrayName, index) {
    const newArray = [...this.state[arrayName]];
    newArray.splice(index, 1);
    this.state = { ...this.state, [arrayName]: newArray };
    this.notify();
  },

  addLevelHistory(entry) {
    this.state.levelingHistory = [...this.state.levelingHistory, entry];
    this.notify();
  },

  removeLevelHistory(index) {
    const newHistory = [...this.state.levelingHistory];
    newHistory.splice(index, 1);
    this.state.levelingHistory = newHistory;
    this.notify();
  },

  importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      // Basic validation
      if (data && data.traits && data.stamina) {
        this.state = { ...defaultCharacter, ...data };
        this.notify();
        return true;
      }
      return false;
    } catch (e) {
      console.error("Failed to parse JSON", e);
      return false;
    }
  },

  exportData() {
    return JSON.stringify(this.state, null, 2);
  },
  
  getMaxStamina() {
    return getDiceSides(this.state.traits.body) + getDiceSides(this.state.traits.mind);
  }
};
