export const diceTypes = [
  { label: 'd4', value: 4 },
  { label: 'd6', value: 6 },
  { label: 'd8', value: 8 },
  { label: 'd10', value: 10 },
  { label: 'd12', value: 12 },
  { label: 'd20', value: 20 }
];

export const elementsOfHarmony = [
  'Laughter',
  'Generosity',
  'Magic',
  'Loyalty',
  'Honesty',
  'Kindness'
];

export const races = {
  'Earth Pony': {
    defaultTalent: 'Stout Heart'
  },
  'Pegasus': {
    defaultTalent: 'Fly'
  },
  'Unicorn': {
    defaultTalent: 'Telekinesis'
  }
};

export const talents = [
  {
    name: 'Cloud Wrangling',
    restriction: 'Pegasi only',
    description: 'Manipulate weather (e.g. clear a single cloud DC3, calm/create storm DC10)'
  },
  {
    name: 'Pony of All Trades',
    restriction: 'Earth pony only',
    description: 'Whenever you take a test, roll your PoAT die; once per session can choose it'
  },
  {
    name: 'Creative Flair',
    restriction: 'None',
    description: 'Helps with Charm tests e.g. baking, comedy, drama, fashion, music, painting, sculpting; When flair helpful may roll Creative Flair die in addition to Charm die and choose higher result'
  },
  {
    name: 'Forcefield',
    restriction: 'Unicorns only',
    description: 'small object DC4, pony-sized DC 6, town DC12; Overpower = need to roll Body vs DC=Forcefield Die (e.g. DC6 for 1d6)'
  },
  {
    name: 'Fly',
    restriction: 'Pegasi only',
    description: 'Flying speed and skill'
  },
  {
    name: 'Healing Touch',
    restriction: 'Earth pony only',
    description: 'once per session may roll Healing Touch die to give a pony that number of Stamina'
  },
  {
    name: 'Keen Knowledge',
    restriction: 'None',
    description: 'Helps with Mind tests e.g. Art, Bio, Chem, Geography, History, Magic Knowledge, Math, Physics, Law. Can roll your KK die in addition to Mind and take higher'
  },
  {
    name: 'Locate',
    restriction: 'Unicorns only',
    description: 'Can find things without needing to use ordinary senses (GM decides difficulty) e.g. fire, gems, metal, wood, water'
  },
  {
    name: 'Pony Sense',
    restriction: 'None',
    description: 'vague sense of trouble, (dice) number of uses per session, e.g. DC=4 to detect a dragon sneaking up on you'
  },
  {
    name: 'Speak With Animals',
    restriction: 'None',
    description: 'Can use charm dice on a type of animal, e.g. birds, fish, insects, mammals, mythical creatures, reptiles'
  },
  {
    name: 'Special Skill',
    restriction: 'None',
    description: 'Helps with Body tests e.g. Bucking, climbing, dancing, flying, juggling, jumping, running, sneaking'
  },
  {
    name: 'Stout Heart',
    restriction: 'Earth pony only',
    description: 'Body trait is upgraded one step, once per game session can ask GM whether can add Stout Heart die to a Body trait test'
  },
  {
    name: 'Stun Ray',
    restriction: 'Unicorns only',
    description: 'Roll Stun Ray dice vs target\'s Body trait; success target loses difference in Stamina; on a 1 it backfires and you lose stamina equal to difference'
  },
  {
    name: 'Telekinesis',
    restriction: 'Unicorns only',
    description: 'Can move objects using magic and generate light with your horn (at d8+ can be used to daze creatures unused to strong lights)'
  },
  {
    name: 'The Stare',
    restriction: 'None',
    description: 'When maintaining eye contact, may challenge with The Stare die vs target\'s Mind trait; success target cannot move, amazing success they will obey simple comments; only can be used on the same target once per adventure'
  },
  {
    name: 'Teleport',
    restriction: 'Unicorns only',
    description: 'A few feet DC5, every few feet after that DC+1; failure means unintended destination'
  }
];
