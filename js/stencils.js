export const stencils = {
  star: {
    name: 'Star',
    defaultColors: ['#ff66b2', '#ffffff'], // Twilight style
    render: (colors) => `
      <path d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z" 
            fill="${colors[0] || '#000'}" 
            stroke="${colors[1] || 'none'}" 
            stroke-width="3"/>
    `
  },
  cloud: {
    name: 'Cloud',
    defaultColors: ['#ffffff', '#d8e6f3'], // soft cloud outline
    render: (colors) => `
      <path d="M25 55 C15 55, 15 40, 25 35 C 25 25, 40 20, 50 28 C 55 20, 70 25, 70 35 C 80 35, 85 45, 75 50 C 75 55, 65 65, 55 60 H30 C28 60, 25 58, 25 55 Z"
            fill="${colors[0] || '#ffffff'}"
            stroke="${colors[1] || '#d8e6f3'}"
            stroke-width="2"/>
    `
  },
  lightning: {
    name: 'Lightning Bolt',
    defaultColors: ['#ff3300', '#ffff00', '#0066ff'], // Dash style
    render: (colors) => `
      <!-- Base (red) -->
      <polygon points="50,10 20,50 45,50 35,90 70,40 45,40" fill="${colors[0] || '#ff0000'}"/>
      <!-- Inner (yellow) -->
      <polygon points="50,20 28,50 48,50 40,80 62,40 42,40" fill="${colors[1] || '#ffff00'}"/>
      <!-- Core (blue) -->
      <polygon points="50,30 35,50 50,50 45,70 55,40 40,40" fill="${colors[2] || '#0000ff'}"/>
    `
  },
  butterfly: {
    name: 'Butterfly',
    defaultColors: ['#ffb6c1', '#87cefa'], // Fluttershy style
    render: (colors) => `
      <path d="M30 50 C15 35, 15 25, 35 35 C30 30, 30 40, 30 50 Z"
            fill="${colors[0] || '#ffb6c1'}"
            stroke="${colors[1] || '#87cefa'}"
            stroke-width="2"/>
      <path d="M30 50 C15 65, 15 75, 35 65 C30 70, 30 60, 30 50 Z"
            fill="${colors[0] || '#ffb6c1'}"
            stroke="${colors[1] || '#87cefa'}"
            stroke-width="2"/>
      <path d="M70 50 C85 35, 85 25, 65 35 C70 30, 70 40, 70 50 Z"
            fill="${colors[0] || '#ffb6c1'}"
            stroke="${colors[1] || '#87cefa'}"
            stroke-width="2"/>
      <path d="M70 50 C85 65, 85 75, 65 65 C70 70, 70 60, 70 50 Z"
            fill="${colors[0] || '#ffb6c1'}"
            stroke="${colors[1] || '#87cefa'}"
            stroke-width="2"/>
      <ellipse cx="50" cy="55" rx="5" ry="18" fill="${colors[1] || '#87cefa'}"/>
      <path d="M48 35 Q44 25 40 20 M52 35 Q56 25 60 20"
            stroke="${colors[1] || '#87cefa'}"
            stroke-width="2"
            fill="none"/>
    `
  },
  apple: {
    name: 'Apple',
    defaultColors: ['#ff0000', '#00cc00', '#663300'], // Applejack style
    render: (colors) => `
      <path d="M50 30 C 80 20, 90 60, 70 80 C 60 90, 40 90, 30 80 C 10 60, 20 20, 50 30 Z" fill="${colors[0] || '#ff0000'}"/>
      <!-- Stem -->
      <path d="M50 30 Q 55 15, 65 10" fill="none" stroke="${colors[2] || '#663300'}" stroke-width="3"/>
      <!-- Leaf -->
      <path d="M50 30 Q 35 15, 30 25 Q 40 35, 50 30 Z" fill="${colors[1] || '#00cc00'}"/>
    `
  },
  diamond: {
    name: 'Diamond',
    defaultColors: ['#87cefa', '#1e90ff'], // Rarity style
    render: (colors) => `
      <polygon points="50,20 80,40 50,90 20,40" fill="${colors[0] || '#87cefa'}"/>
      <polygon points="50,20 65,30 50,45 35,30" fill="${colors[1] || '#1e90ff'}"/>
      <polygon points="50,45 65,30 80,40" fill="${colors[1] || '#1e90ff'}"/>
      <polygon points="50,45 80,40 50,90" fill="${colors[0] || '#87cefa'}" opacity="0.8"/>
      <polygon points="50,45 50,90 20,40" fill="${colors[1] || '#1e90ff'}" opacity="0.5"/>
      <polygon points="50,45 20,40 35,30" fill="${colors[0] || '#87cefa'}" opacity="0.6"/>
    `
  },
  balloon: {
    name: 'Balloon',
    defaultColors: ['#ffff00', '#cccccc'], // Pinkie style base
    render: (colors) => `
      <path d="M50 20 C 70 20, 70 50, 50 60 C 30 50, 30 20, 50 20 Z" fill="${colors[0] || '#ffff00'}"/>
      <polygon points="45,60 55,60 50,65" fill="${colors[0] || '#ffff00'}"/>
      <path d="M50 65 Q 40 75, 50 90 Q 60 100, 45 110" fill="none" stroke="${colors[1] || '#cccccc'}" stroke-width="2"/>
    `
  },
  moon: {
    name: 'Crescent Moon',
    defaultColors: ['#f4d03f', '#e67e22'],
    render: (colors) => `
      <path d="M50 20 A 28 28 0 0 1 50 80 A 20 20 0 0 0 50 20 Z"
            fill="${colors[0] || '#f4d03f'}"
            stroke="${colors[1] || '#e67e22'}"
            stroke-width="2"/>
    `
  },
  sun: {
    name: 'Sun',
    defaultColors: ['#ffcc00', '#ff6600'],
    render: (colors) => `
      <circle cx="50" cy="50" r="20" fill="${colors[0] || '#ffcc00'}"/>
      <path d="M50 10 L50 20 M50 80 L50 90 M10 50 L20 50 M80 50 L90 50 M22 22 L29 29 M71 71 L78 78 M22 78 L29 71 M71 22 L78 29" stroke="${colors[1] || '#ff6600'}" stroke-width="4" stroke-linecap="round"/>
    `
  },
  fire: {
    name: 'Fire',
    defaultColors: ['#ff3300', '#ff9900', '#ffff00'],
    render: (colors) => `
      <path d="M50 15 Q 70 40 65 65 Q 60 90 50 90 Q 40 90 35 65 Q 30 40 50 15 Z" fill="${colors[0] || '#ff3300'}"/>
      <path d="M50 35 Q 60 55 58 75 Q 55 90 50 90 Q 45 90 42 75 Q 40 55 50 35 Z" fill="${colors[1] || '#ff9900'}"/>
      <path d="M50 55 Q 55 65 54 80 Q 52 90 50 90 Q 48 90 46 80 Q 45 65 50 55 Z" fill="${colors[2] || '#ffff00'}"/>
    `
  },
  heart: {
    name: 'Heart',
    defaultColors: ['#ff0055', '#ff99bb'],
    render: (colors) => `
      <path d="M50 35 C 50 35, 45 20, 30 20 C 10 20, 10 45, 10 45 C 10 65, 30 75, 50 95 C 70 75, 90 65, 90 45 C 90 45, 90 20, 70 20 C 55 20, 50 35, 50 35 Z" fill="${colors[0] || '#ff0055'}"/>
      <path d="M25 35 Q 20 40 25 50" stroke="${colors[1] || '#ff99bb'}" stroke-width="3" stroke-linecap="round" fill="none"/>
    `
  },
  flower: {
    name: 'Flower',
    defaultColors: ['#ff66b2', '#ffff00', '#00cc00'],
    render: (colors) => `
      <!-- Stem -->
      <path d="M50 50 L50 90" stroke="${colors[2] || '#00cc00'}" stroke-width="4" stroke-linecap="round"/>
      <!-- Petals -->
      <circle cx="50" cy="30" r="12" fill="${colors[0] || '#ff66b2'}"/>
      <circle cx="70" cy="50" r="12" fill="${colors[0] || '#ff66b2'}"/>
      <circle cx="50" cy="70" r="12" fill="${colors[0] || '#ff66b2'}"/>
      <circle cx="30" cy="50" r="12" fill="${colors[0] || '#ff66b2'}"/>
      <!-- Center -->
      <circle cx="50" cy="50" r="10" fill="${colors[1] || '#ffff00'}"/>
    `
  },
  star4: {
    name: '4-Point Star',
    defaultColors: ['#ffff00', '#ffffff'],
    render: (colors) => `
      <path d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" fill="${colors[0] || '#ffff00'}" stroke="${colors[1] || 'none'}" stroke-width="2"/>
    `
  },
  chocolate: {
    name: 'Chocolate Bar',
    defaultColors: ['#8b4513', '#c87f3c', '#d2691e'],
    render: (colors) => `
      <rect x="25" y="20" width="50" height="60" rx="8" fill="${colors[0] || '#8b4513'}"/>
      <rect x="25" y="20" width="50" height="14" rx="8" fill="${colors[2] || '#d2691e'}"/>
      <path d="M30 38 H70 M30 50 H70 M30 62 H70" stroke="${colors[1] || '#c87f3c'}" stroke-width="5" stroke-linecap="round"/>
      <path d="M40 20 V80 M50 20 V80 M60 20 V80" stroke="${colors[1] || '#c87f3c'}" stroke-width="4"/>
    `
  },
  nebula: {
    name: 'Nebula Swirl',
    defaultColors: ['#9932cc', '#ff1493', '#00ffff'],
    render: (colors) => `
      <path d="M50 10 C 20 10, 10 40, 30 60 C 50 80, 80 80, 85 50 C 90 20, 60 10, 45 30 C 35 45, 55 60, 60 45" fill="none" stroke="${colors[0] || '#9932cc'}" stroke-width="8" stroke-linecap="round"/>
      <path d="M60 20 C 30 10, 20 50, 45 65 C 70 80, 95 50, 75 30 C 55 10, 35 40, 50 50" fill="none" stroke="${colors[1] || '#ff1493'}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="4" fill="${colors[2] || '#00ffff'}"/>
      <circle cx="70" cy="20" r="3" fill="${colors[2] || '#00ffff'}"/>
      <circle cx="20" cy="70" r="2" fill="${colors[2] || '#00ffff'}"/>
    `
  },
  appleSlice: {
    name: 'Apple Slice',
    defaultColors: ['#ffebb5', '#ff0000', '#331a00'],
    render: (colors) => `
      <path d="M20 30 C 50 10, 80 30, 80 30 C 80 60, 60 90, 50 90 C 40 90, 20 60, 20 30 Z" fill="${colors[1] || '#ff0000'}"/>
      <path d="M25 32 C 50 15, 75 32, 75 32 C 75 57, 58 83, 50 83 C 42 83, 25 57, 25 32 Z" fill="${colors[0] || '#ffebb5'}"/>
      <ellipse cx="45" cy="50" rx="3" ry="6" fill="${colors[2] || '#331a00'}"/>
      <ellipse cx="55" cy="50" rx="3" ry="6" fill="${colors[2] || '#331a00'}"/>
    `
  },
  cherry: {
    name: 'Cherries',
    defaultColors: ['#ff0033', '#009900'],
    render: (colors) => `
      <circle cx="35" cy="70" r="15" fill="${colors[0] || '#ff0033'}"/>
      <circle cx="75" cy="65" r="15" fill="${colors[0] || '#ff0033'}"/>
      <path d="M35 70 Q 32 35, 50 8" fill="none" stroke="${colors[1] || '#009900'}" stroke-width="3"/>
      <path d="M75 65 Q 68 32, 50 8" fill="none" stroke="${colors[1] || '#009900'}" stroke-width="3"/>
      <path d="M50 8 Q 60 -2, 66 2 Q 58 8, 50 8 Z" fill="${colors[1] || '#009900'}"/>
      <path d="M30 65 A 8 8 0 0 1 40 65" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      <path d="M70 60 A 8 8 0 0 1 80 60" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
    `
  },
  book: {
    name: 'Book',
    defaultColors: ['#8b4513', '#f5deb3', '#ffd700'],
    render: (colors) => `
      <polygon points="15,20 45,10 85,20 85,80 45,70 15,80" fill="${colors[0] || '#8b4513'}"/>
      <polygon points="20,25 45,18 80,25 80,75 45,66 20,75" fill="${colors[1] || '#f5deb3'}"/>
      <line x1="45" y1="18" x2="45" y2="70" stroke="${colors[0] || '#8b4513'}" stroke-width="2"/>
      <line x1="45" y1="10" x2="45" y2="70" stroke="${colors[2] || '#ffd700'}" stroke-width="4"/>
      <line x1="25" y1="35" x2="40" y2="31" stroke="#d2b48c" stroke-width="2"/>
      <line x1="25" y1="45" x2="40" y2="41" stroke="#d2b48c" stroke-width="2"/>
      <line x1="25" y1="55" x2="40" y2="51" stroke="#d2b48c" stroke-width="2"/>
      <line x1="50" y1="31" x2="75" y2="35" stroke="#d2b48c" stroke-width="2"/>
      <line x1="50" y1="41" x2="75" y2="45" stroke="#d2b48c" stroke-width="2"/>
      <line x1="50" y1="51" x2="75" y2="55" stroke="#d2b48c" stroke-width="2"/>
    `
  },
  scales: {
    name: 'Scales of Justice',
    defaultColors: ['#ffd700', '#c0c0c0'],
    render: (colors) => `
      <polygon points="35,90 65,90 55,80 45,80" fill="${colors[0] || '#ffd700'}"/>
      <rect x="47" y="20" width="6" height="60" fill="${colors[0] || '#ffd700'}"/>
      <rect x="20" y="20" width="60" height="4" fill="${colors[0] || '#ffd700'}"/>
      <circle cx="50" cy="22" r="5" fill="${colors[0] || '#ffd700'}"/>
      <line x1="22" y1="24" x2="10" y2="50" stroke="${colors[0] || '#ffd700'}" stroke-width="1"/>
      <line x1="22" y1="24" x2="34" y2="50" stroke="${colors[0] || '#ffd700'}" stroke-width="1"/>
      <line x1="78" y1="24" x2="66" y2="50" stroke="${colors[0] || '#ffd700'}" stroke-width="1"/>
      <line x1="78" y1="24" x2="90" y2="50" stroke="${colors[0] || '#ffd700'}" stroke-width="1"/>
      <path d="M10 50 C 10 65, 34 65, 34 50 Z" fill="${colors[1] || '#c0c0c0'}"/>
      <path d="M66 50 C 66 65, 90 65, 90 50 Z" fill="${colors[1] || '#c0c0c0'}"/>
    `
  },
  hourglass: {
    name: 'Hourglass',
    defaultColors: ['#8b4513', '#add8e6', '#f4a460'],
    render: (colors) => `
      <rect x="30" y="10" width="40" height="8" rx="2" fill="${colors[0] || '#8b4513'}"/>
      <rect x="30" y="82" width="40" height="8" rx="2" fill="${colors[0] || '#8b4513'}"/>
      <line x1="35" y1="18" x2="35" y2="82" stroke="${colors[0] || '#8b4513'}" stroke-width="3"/>
      <line x1="65" y1="18" x2="65" y2="82" stroke="${colors[0] || '#8b4513'}" stroke-width="3"/>
      <path d="M40 18 L60 18 C 60 35, 53 45, 50 50 C 47 45, 40 35, 40 18 Z" fill="${colors[1] || '#add8e6'}" opacity="0.6"/>
      <path d="M40 82 L60 82 C 60 65, 53 55, 50 50 C 47 55, 40 65, 40 82 Z" fill="${colors[1] || '#add8e6'}" opacity="0.6"/>
      <path d="M42 30 L58 30 C 56 35, 52 42, 50 48 C 48 42, 44 35, 42 30 Z" fill="${colors[2] || '#f4a460'}"/>
      <path d="M45 82 L55 82 C 55 75, 52 70, 50 65 C 48 70, 45 75, 45 82 Z" fill="${colors[2] || '#f4a460'}"/>
      <line x1="50" y1="48" x2="50" y2="65" stroke="${colors[2] || '#f4a460'}" stroke-width="1.5" stroke-dasharray="2,1"/>
    `
  },
  inkwell: {
    name: 'Inkwell',
    defaultColors: ['#333333', '#1a1a1a', '#0000cd'],
    render: (colors) => `
      <path d="M35 50 Q 20 60, 25 85 L 75 85 Q 80 60, 65 50 L 55 35 L 45 35 Z" fill="${colors[0] || '#333333'}"/>
      <rect x="35" y="60" width="30" height="15" fill="#f0f0f0"/>
      <path d="M50 65 Q 48 68, 48 71 A 2 2 0 0 0 52 71 Q 52 68, 50 65 Z" fill="${colors[2] || '#0000cd'}"/>
      <rect x="40" y="25" width="20" height="10" rx="2" fill="${colors[1] || '#1a1a1a'}"/>
    `
  },
  feather: {
    name: 'Feather Quill',
    defaultColors: ['#ffffff', '#cccccc'],
    render: (colors) => `
      <path d="M20 80 Q 30 70, 50 50 Q 80 20, 85 15 Q 90 20, 80 40 Q 60 70, 30 85 Z" fill="${colors[0] || '#ffffff'}" stroke="${colors[1] || '#cccccc'}" stroke-width="1"/>
      <path d="M52 78 Q 60 65, 75 35" fill="none" stroke="${colors[1] || '#cccccc'}" stroke-width="2"/>
      <path d="M45 55 L 50 60 M 55 45 L 60 50 M 65 35 L 70 40 M 40 40 L 45 35 M 50 30 L 55 25" stroke="${colors[1] || '#cccccc'}" stroke-width="1"/>
    `
  },
  tree: {
    name: 'Pine Tree',
    defaultColors: ['#228b22', '#8b4513'],
    render: (colors) => `
      <rect x="45" y="70" width="10" height="20" fill="${colors[1] || '#8b4513'}"/>
      <polygon points="50,10 70,40 60,40 80,70 20,70 40,40 30,40" fill="${colors[0] || '#228b22'}"/>
    `
  },
  ruby: {
    name: 'Ruby Gem',
    defaultColors: ['#ff0033', '#ff6680'],
    render: (colors) => `
      <polygon points="30,20 70,20 90,40 50,90 10,40" fill="${colors[0] || '#ff0033'}"/>
      <polygon points="30,20 70,20 50,40" fill="${colors[1] || '#ff6680'}"/>
      <polygon points="30,20 50,40 10,40" fill="${colors[1] || '#ff6680'}" opacity="0.6"/>
      <polygon points="70,20 90,40 50,40" fill="${colors[1] || '#ff6680'}" opacity="0.4"/>
      <polygon points="10,40 50,40 50,90" fill="${colors[0] || '#ff0033'}" opacity="0.8"/>
      <polygon points="90,40 50,40 50,90" fill="${colors[0] || '#ff0033'}" opacity="0.5"/>
    `
  },
  horseshoe: {
    name: 'Horseshoe',
    defaultColors: ['#c0c0c0', '#4d4d4d'],
    render: (colors) => `
      <path d="M30 80 C30 55, 30 40, 50 40 C70 40, 70 55, 70 80"
            fill="none"
            stroke="${colors[0] || '#c0c0c0'}"
            stroke-width="12"
            stroke-linecap="round"
            stroke-linejoin="round"/>
      <circle cx="35" cy="60" r="3" fill="${colors[1] || '#4d4d4d'}"/>
      <circle cx="35" cy="70" r="3" fill="${colors[1] || '#4d4d4d'}"/>
      <circle cx="35" cy="80" r="3" fill="${colors[1] || '#4d4d4d'}"/>
      <circle cx="65" cy="60" r="3" fill="${colors[1] || '#4d4d4d'}"/>
      <circle cx="65" cy="70" r="3" fill="${colors[1] || '#4d4d4d'}"/>
      <circle cx="65" cy="80" r="3" fill="${colors[1] || '#4d4d4d'}"/>
    `
  },
  cookie: {
    name: 'Cookie',
    defaultColors: ['#d2b48c', '#4a3018'],
    render: (colors) => `
      <circle cx="50" cy="50" r="35" fill="${colors[0] || '#d2b48c'}"/>
      <circle cx="35" cy="40" r="4" fill="${colors[1] || '#4a3018'}"/>
      <circle cx="60" cy="35" r="5" fill="${colors[1] || '#4a3018'}"/>
      <circle cx="50" cy="65" r="4.5" fill="${colors[1] || '#4a3018'}"/>
      <circle cx="30" cy="60" r="3" fill="${colors[1] || '#4a3018'}"/>
      <circle cx="70" cy="55" r="3.5" fill="${colors[1] || '#4a3018'}"/>
      <circle cx="45" cy="25" r="3" fill="${colors[1] || '#4a3018'}"/>
    `
  },
  cupcake: {
    name: 'Cupcake',
    defaultColors: ['#ff99cc', '#f5deb3', '#ff0000'],
    render: (colors) => `
      <polygon points="35,90 65,90 75,55 25,55" fill="${colors[1] || '#f5deb3'}"/>
      <path d="M25 55 L35 90 M35 55 L42 90 M45 55 L50 90 M55 55 L58 90 M65 55 L65 90 M75 55 L70 90" stroke="#cd853f" stroke-width="1.5"/>
      <path d="M20 55 C 20 40, 35 30, 50 20 C 65 30, 80 40, 80 55 C 80 65, 60 70, 50 70 C 40 70, 20 65, 20 55 Z" fill="${colors[0] || '#ff99cc'}"/>
      <path d="M30 55 Q 50 65, 70 55" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.5"/>
      <circle cx="50" cy="20" r="8" fill="${colors[2] || '#ff0000'}"/>
      <path d="M50 15 Q 60 5, 65 10" fill="none" stroke="#009900" stroke-width="2"/>
    `
  },
  pawprint: {
    name: 'Pawprint',
    defaultColors: ['#555555'],
    render: (colors) => `
      <path d="M35 60 C 35 45, 65 45, 65 60 C 75 75, 60 90, 50 90 C 40 90, 25 75, 35 60 Z" fill="${colors[0] || '#555555'}"/>
      <ellipse cx="30" cy="35" rx="8" ry="12" fill="${colors[0] || '#555555'}" transform="rotate(-30 30 35)"/>
      <ellipse cx="45" cy="22" rx="9" ry="14" fill="${colors[0] || '#555555'}" transform="rotate(-10 45 22)"/>
      <ellipse cx="65" cy="25" rx="9" ry="14" fill="${colors[0] || '#555555'}" transform="rotate(15 65 25)"/>
      <ellipse cx="80" cy="42" rx="8" ry="12" fill="${colors[0] || '#555555'}" transform="rotate(35 80 42)"/>
    `
  },
  leaf: {
    name: 'Leaf',
    defaultColors: ['#32cd32', '#008000'],
    render: (colors) => `
      <path d="M50 15 C 80 15, 80 60, 50 85 C 20 60, 20 15, 50 15 Z" fill="${colors[0] || '#32cd32'}"/>
      <path d="M50 15 L 50 85 M 50 40 L 65 30 M 50 55 L 65 45 M 50 70 L 65 60 M 50 45 L 35 35 M 50 60 L 35 50 M 50 75 L 35 65" stroke="${colors[1] || '#008000'}" stroke-width="2"/>
      <path d="M50 85 Q 45 95, 45 100" fill="none" stroke="${colors[1] || '#008000'}" stroke-width="3"/>
    `
  },
  ribbon: {
    name: 'Ribbon',
    defaultColors: ['#ff1493', '#ff69b4'],
    render: (colors) => `
      <polygon points="50,40 20,80 35,80 50,55" fill="${colors[0] || '#ff1493'}"/>
      <polygon points="50,40 80,80 65,80 50,55" fill="${colors[0] || '#ff1493'}"/>
      <path d="M30 30 C 30 10, 50 10, 50 30 C 50 50, 30 50, 30 30 Z" fill="${colors[1] || '#ff69b4'}"/>
      <path d="M70 30 C 70 10, 50 10, 50 30 C 50 50, 70 50, 70 30 Z" fill="${colors[1] || '#ff69b4'}"/>
      <circle cx="50" cy="35" r="8" fill="${colors[0] || '#ff1493'}"/>
    `
  },
  cog: {
    name: 'Cog',
    defaultColors: ['#a9a9a9', '#696969'],
    render: (colors) => `
      <circle cx="50" cy="50" r="22" fill="${colors[0] || '#a9a9a9'}"/>
      <circle cx="50" cy="50" r="14" fill="${colors[1] || '#696969'}"/>
      <polygon points="50,10 56,28 62,25 68,8 72,12 62,32 68,38 52,42 56,58 50,62 44,58 48,42 32,38 38,32 28,12 32,8 38,25 44,28" fill="${colors[0] || '#a9a9a9'}"/>
    `
  },
  puppy: {
    name: 'Puppy Face',
    defaultColors: ['#8b4513', '#d2b48c', '#000000'],
    render: (colors) => `
      <path d="M25 35 C 10 30, 5 70, 25 85 C 35 70, 35 45, 25 35 Z" fill="${colors[0] || '#8b4513'}"/>
      <path d="M75 35 C 90 30, 95 70, 75 85 C 65 70, 65 45, 75 35 Z" fill="${colors[0] || '#8b4513'}"/>
      <ellipse cx="50" cy="55" rx="30" ry="25" fill="${colors[1] || '#d2b48c'}"/>
      <circle cx="40" cy="50" r="3" fill="${colors[2] || '#000000'}"/>
      <circle cx="60" cy="50" r="3" fill="${colors[2] || '#000000'}"/>
      <path d="M47 60 L 53 60 L 50 64 Z" fill="${colors[2] || '#000000'}"/>
      <path d="M45 66 Q 50 70, 50 64 Q 50 70, 55 66" fill="none" stroke="${colors[2] || '#000000'}" stroke-width="1.5"/>
    `
  },
  kitten: {
    name: 'Kitten Face',
    defaultColors: ['#a9a9a9', '#ffb6c1', '#000000'],
    render: (colors) => `
      <polygon points="25,40 15,10 45,30" fill="${colors[0] || '#a9a9a9'}"/>
      <polygon points="75,40 85,10 55,30" fill="${colors[0] || '#a9a9a9'}"/>
      <polygon points="27,37 20,18 40,32" fill="${colors[1] || '#ffb6c1'}"/>
      <polygon points="73,37 80,18 60,32" fill="${colors[1] || '#ffb6c1'}"/>
      <ellipse cx="50" cy="55" rx="32" ry="26" fill="${colors[0] || '#a9a9a9'}"/>
      <circle cx="38" cy="50" r="4" fill="${colors[2] || '#000000'}"/>
      <circle cx="62" cy="50" r="4" fill="${colors[2] || '#000000'}"/>
      <polygon points="48,60 52,60 50,63" fill="${colors[1] || '#ffb6c1'}"/>
      <path d="M46 66 Q 50 68, 50 63 Q 50 68, 54 66" fill="none" stroke="${colors[2] || '#000000'}" stroke-width="1.5"/>
      <line x1="15" y1="52" x2="25" y2="54" stroke="${colors[2] || '#000000'}" stroke-width="1"/>
      <line x1="12" y1="58" x2="23" y2="57" stroke="${colors[2] || '#000000'}" stroke-width="1"/>
      <line x1="85" y1="52" x2="75" y2="54" stroke="${colors[2] || '#000000'}" stroke-width="1"/>
      <line x1="88" y1="58" x2="77" y2="57" stroke="${colors[2] || '#000000'}" stroke-width="1"/>
    `
  },
  bunny: {
    name: 'Bunny Face',
    defaultColors: ['#ffffff', '#ff69b4', '#000000'],
    render: (colors) => `
      <ellipse cx="35" cy="30" rx="8" ry="25" fill="${colors[0] || '#ffffff'}" transform="rotate(-15 35 30)"/>
      <ellipse cx="65" cy="30" rx="8" ry="25" fill="${colors[0] || '#ffffff'}" transform="rotate(15 65 30)"/>
      <ellipse cx="35" cy="30" rx="4" ry="18" fill="${colors[1] || '#ff69b4'}" transform="rotate(-15 35 30)"/>
      <ellipse cx="65" cy="30" rx="4" ry="18" fill="${colors[1] || '#ff69b4'}" transform="rotate(15 65 30)"/>
      <ellipse cx="50" cy="65" rx="28" ry="22" fill="${colors[0] || '#ffffff'}"/>
      <circle cx="40" cy="60" r="3" fill="${colors[2] || '#000000'}"/>
      <circle cx="60" cy="60" r="3" fill="${colors[2] || '#000000'}"/>
      <polygon points="48,68 52,68 50,71" fill="${colors[1] || '#ff69b4'}"/>
      <path d="M46 73 Q 50 75, 50 71 Q 50 75, 54 73" fill="none" stroke="${colors[2] || '#000000'}" stroke-width="1.5"/>
      <rect x="48" y="74" width="4" height="4" fill="#ffffff" stroke="${colors[2] || '#000000'}" stroke-width="1"/>
      <line x1="50" y1="74" x2="50" y2="78" stroke="${colors[2] || '#000000'}" stroke-width="1"/>
    `
  }
};

/**
 * Generate a complete SVG string from an array of layer objects.
 * Layers draw from back to front.
 * @param {Array} layers - Array of layer objects { stencil, colors, x, y, scale, rotation }
 */
export function generateSVG(layers) {
  if (!layers || layers.length === 0) return '';
  
  let innerElements = layers.map((layer) => {
    const s = stencils[layer.stencil];
    if (!s) return '';
    
    // Each stencil expects a 100x100 space centered at 50,50.
    // We apply transforms to position and scale it.
    const cx = 50;
    const cy = 50;
    
    // Transform order: Translate to x,y -> Translate to cx,cy -> Rotate & Scale -> Translate back
    // Or simply: Translate(x - cx, y - cy), Rotate(rotation, cx, cy), Scale(...) around cx,cy
    
    // The scale transform needs to be centered at cx, cy
    // Translate to origin, scale, translate back
    const translateX = layer.x - cx;
    const translateY = layer.y - cy;
    
    const scale = layer.scale || 1;
    const rot = layer.rotation || 0;
    
    // We construct the SVG transform string
    // 1. Translate to final position (x, y)
    // 2. Translate to center of stencil (50, 50) to apply rotation and scale, then translate back
    // This is equivalent to applying transformations around the center point.
    
    const transformStr = `translate(${layer.x} ${layer.y}) rotate(${rot}) scale(${scale}) translate(-50 -50)`;
    
    return `
      <g transform="${transformStr}">
        ${s.render(layer.colors || [])}
      </g>
    `;
  }).join('');
  
  // We use a 100x100 viewBox for the overall cutie mark area.
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
      ${innerElements}
    </svg>
  `;
}
