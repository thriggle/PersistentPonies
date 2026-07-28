# Tails of Equestria - Character Sheet Editor

A vanilla client-side web application designed to create and manage character sheets for the tabletop roleplaying game *Tails of Equestria*. This tool provides an interactive, stylized interface for building pony characters (Earth Pony, Pegasus, Unicorn) and tracking their stats, talents, and leveling history. View it [here](https://thriggle.github.io/PersistentPonies/).

## Architecture

This project is built using strictly **Vanilla HTML, CSS, and JavaScript (ES6 Modules)**. There is no build step or framework (like React or Vue) involved, maintaining a lightweight footprint that is easy to host statically.

### Project Structure

- `index.html`: The main entry point containing the structural layout and `<template>` tags.
- `css/style.css`: Contains all styling, leveraging CSS variables for the Dark ("Starry Night") and Light ("Pastel Daytime") themes, and glassmorphism UI treatments.
- `js/app.js`: The central orchestrator. Wires up DOM event listeners, binds the UI to the state, and handles interactions like the random name generator.
- `js/state.js`: A simple reactive store implementation. Maintains the schema for the character (traits, level, stamina, talents, etc.) and notifies subscribers whenever the state is updated.
- `js/ui.js`: Contains pure rendering functions that update DOM nodes based on the current data in the state store.
- `js/data.js`: Constant definitions for TTRPG game data including Dice Types, Elements of Harmony, Races (and default starting talents), and the master list of Talents with descriptions and restrictions.
- `js/nameData.js`: A tagged dictionary of prefixes and suffixes used to power the thematic random name generator.

## Key Features

- **Reactive State:** Uses a custom publish/subscribe store pattern (`state.js`) to automatically trigger UI updates when data changes.
- **Dynamic Derivations:** Max Stamina automatically recalculates itself based on the character's currently assigned Body and Mind dice.
- **Random Name Generator:** Generates pony names by filtering a curated list of words against thematic tags (e.g., `magic`, `weather`, `food`).
- **SVG Cutie Mark Viewer:** Allows users to paste raw SVG markup to instantly preview their custom cutie mark alongside a text description.
- **Data Persistence:** Because this is a purely client-side application, character states are saved by exporting them to standard `.json` files which can be re-imported later.
- **Leveling Logistics:** A dedicated history logger to record trait upgrades and talent selections for every level gained.

## Running Locally

Because this application uses ES6 Modules (`type="module"` in `index.html`), it cannot be opened directly from the filesystem (`file://`) without triggering browser CORS security policies.

To run the application locally, serve the directory via any standard local web server. Examples:

**Using Python:**
```bash
python -m http.server
```

**Using Node.js (http-server):**
```bash
npx http-server
```

Once running, navigate to the provided localhost URL in your browser to use the editor.
