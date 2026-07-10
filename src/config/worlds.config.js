// src/config/worlds.config.js
export const WORLDS = [
  { id: 0, name: 'Ribbon Row',        emoji: '🎀', accent: '#ff7043',
    description: 'Measure ribbons and fabric in cm, m & mm',
    boss: { name: 'Tailor Boss',    emoji: '🧵', reward: 'Ribbon Star Badge 🎀' } },
  { id: 1, name: 'Garden Patch',      emoji: '🌱', accent: '#4caf50',
    description: 'Measure plants, paths and garden beds',
    boss: { name: 'Bloom Boss',     emoji: '🌻', reward: 'Garden Champ Badge 🌱' } },
  { id: 2, name: 'Bakery Corner',     emoji: '🧁', accent: '#f06292',
    description: 'Weigh flour and sugar for tasty recipes',
    boss: { name: 'Baker Boss',     emoji: '🍰', reward: 'Bakery Expert Badge 🧁' } },
  { id: 3, name: 'Juice Bar',         emoji: '🧃', accent: '#ffd54f',
    description: 'Pour and measure juice, milk and water',
    boss: { name: 'Splash Boss',    emoji: '🥤', reward: 'Juice Champ Badge 🧃' } },
  { id: 4, name: 'Toy Workshop',      emoji: '🧸', accent: '#ef5350',
    description: 'Measure toy parts and building blocks',
    boss: { name: 'Builder Boss',   emoji: '🔧', reward: 'Workshop Badge 🧸' } },
  { id: 5, name: 'Fruit Market',      emoji: '🍉', accent: '#9c27b0',
    description: 'Weigh fruits and vegetables on the scale',
    boss: { name: 'Market Boss',    emoji: '🥭', reward: 'Market Badge 🍉' } },
  { id: 6, name: 'Aquarium World',    emoji: '🐠', accent: '#00acc1',
    description: 'Measure water volume in tanks and jugs',
    boss: { name: 'Tide Boss',      emoji: '🐙', reward: 'Aquarium Badge 🐠' } },
  { id: 7, name: 'Sports Track',      emoji: '🏃', accent: '#3f51b5',
    description: 'Measure distances around the running track',
    boss: { name: 'Sprint Boss',    emoji: '🏅', reward: 'Track Badge 🏃' } },
  { id: 8, name: 'Grocery Store',     emoji: '🛒', accent: '#e91e63',
    description: 'Solve mass and volume problems while shopping',
    boss: { name: 'Grocer Boss',    emoji: '🥫', reward: 'Grocery Badge 🛒' } },
  { id: 9, name: 'Measurement Palace', emoji: '🏰', accent: '#00bcd4',
    description: 'Master length, mass and volume together',
    boss: { name: 'Unit Boss',      emoji: '👑', reward: 'Palace Badge 🏰' } },
];

// ── Play modes (within each world) ──
export const PLAY_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges ──
export const BADGES = [
  { id: 'first_group',        name: 'First Measure',          icon: '🏅', desc: 'First correct answer' },
  { id: 'hot_streak',         name: 'Hot Streak',             icon: '🔥', desc: '5 consecutive correct' },
  { id: 'array_star',         name: 'Station Star',           icon: '🥈', desc: 'Completed Simulate' },
  { id: 'measurement_master', name: 'Measurement Master',     icon: '🥇', desc: '80%+ correct overall' },
  { id: 'perfect_groups',     name: 'Perfect Conversion',     icon: '💎', desc: 'A perfect world score' },
  { id: 'boss_slayer',        name: 'Boss Slayer',            icon: '👑', desc: 'Defeated a boss battle' },
  { id: 'full_journey',       name: 'Full Journey',           icon: '🌟', desc: 'Completed every phase' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};
