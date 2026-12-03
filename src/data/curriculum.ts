import type { SubjectId } from '../types';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  blurb: string;
  /** Identity colour, used in small doses: icon tile, progress bar, left rule. */
  color: string;
}

export const subjects: SubjectInfo[] = [
  { id: 'math', name: 'Math', blurb: 'Numbers, patterns, shapes and money', color: 'var(--math)' },
  { id: 'reading', name: 'Reading', blurb: 'Phonics, sight words and stories', color: 'var(--reading)' },
  { id: 'science', name: 'Science', blurb: 'Habitats, forces, weather and the body', color: 'var(--science)' },
  { id: 'animals', name: 'Animals', blurb: 'Real photos of amazing creatures', color: 'var(--animals)' },
];

export const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s])) as Record<SubjectId, SubjectInfo>;

export const modules: Record<SubjectId, string[]> = {
  math: ['counting-1000', 'skip-counting', 'addition-100', 'subtraction-100', 'place-value', 'multiplication', 'division', 'patterns', 'fractions', 'measurement', 'geometry', 'data-graphs'],
  reading: ['short-vowels', 'long-vowels', 'sight-words-2', 'sight-words-3', 'compound-words', 'prefixes-suffixes', 'main-idea', 'sequencing', 'vocabulary', 'rhyming', 'punctuation', 'story-elements'],
  science: ['animal-habitats', 'animal-growth', 'solids-liquids', 'air-water', 'simple-machines', 'plant-growth', 'forces-motion', 'soils', 'structures', 'human-body', 'weather-seasons', 'energy-light'],
  animals: ['big-cats', 'ocean-animals', 'birds', 'insects', 'reptiles', 'mammals', 'canadian-wildlife', 'farm-animals', 'ocean-giants', 'nocturnal-animals', 'baby-animals', 'animal-records'],
};

export const allModuleIds = Object.values(modules).flat();

export interface ModuleInfo {
  title: string;
  desc: string;
  icon: string;
}

export const moduleInfo: Record<string, ModuleInfo> = {
  'counting-1000': { title: 'Counting to 1,000', desc: 'Count, order & sequence numbers up to 1,000', icon: '🔢' },
  'skip-counting': { title: 'Skip Counting', desc: 'Count by 2s, 5s, 10s and more', icon: '⏩' },
  'addition-100': { title: 'Adding to 100', desc: 'Add two numbers up to 100', icon: '➕' },
  'subtraction-100': { title: 'Subtracting', desc: 'Subtract numbers within 100', icon: '➖' },
  'place-value': { title: 'Place Value', desc: 'Understand hundreds, tens and ones', icon: '🏛️' },
  'multiplication': { title: 'Multiplication', desc: 'Multiply using arrays and equal groups', icon: '✖️' },
  'division': { title: 'Division', desc: 'Share equally and divide into groups', icon: '➗' },
  'patterns': { title: 'Patterns', desc: 'Find, extend and create number patterns', icon: '🔄' },
  'fractions': { title: 'Fractions', desc: 'Explore halves, thirds and quarters', icon: '🍕' },
  'measurement': { title: 'Measurement', desc: 'Measure length, mass and capacity', icon: '📏' },
  'geometry': { title: 'Geometry', desc: 'Explore 2D shapes, lines and symmetry', icon: '📐' },
  'data-graphs': { title: 'Data & Graphs', desc: 'Read and create charts and pictographs', icon: '📊' },
  'short-vowels': { title: 'Short Vowels', desc: 'Practice short a, e, i, o, u sounds', icon: '🔤' },
  'long-vowels': { title: 'Long Vowels', desc: 'Master long vowel patterns and spellings', icon: '🗣️' },
  'sight-words-2': { title: 'Sight Words Gr. 2', desc: 'Learn Grade 2 high-frequency words', icon: '👁️' },
  'sight-words-3': { title: 'Sight Words Gr. 3', desc: 'Learn Grade 3 high-frequency words', icon: '👀' },
  'compound-words': { title: 'Compound Words', desc: 'Join two words to make a brand new word', icon: '🔗' },
  'prefixes-suffixes': { title: 'Prefixes & Suffixes', desc: 'Add word parts to change meaning', icon: '🧩' },
  'main-idea': { title: 'Main Idea', desc: 'Find the big idea inside a passage', icon: '💡' },
  'sequencing': { title: 'Sequencing', desc: 'Put story events in the right order', icon: '📋' },
  'vocabulary': { title: 'Vocabulary', desc: 'Learn new words and their meanings', icon: '📖' },
  'rhyming': { title: 'Rhyming', desc: 'Identify and create rhyming word pairs', icon: '🎵' },
  'punctuation': { title: 'Punctuation', desc: 'Use periods, commas and question marks', icon: '❗' },
  'story-elements': { title: 'Story Elements', desc: 'Identify characters, setting and plot', icon: '📝' },
  'animal-habitats': { title: 'Animal Habitats', desc: 'Where animals live and how they adapt', icon: '🌿' },
  'animal-growth': { title: 'Animal Growth', desc: 'How animals grow and change over time', icon: '🐣' },
  'solids-liquids': { title: 'Solids & Liquids', desc: 'Properties of different states of matter', icon: '💧' },
  'air-water': { title: 'Air & Water', desc: 'Properties and importance of air and water', icon: '🌬️' },
  'simple-machines': { title: 'Simple Machines', desc: 'Levers, pulleys and wheels in action', icon: '⚙️' },
  'plant-growth': { title: 'Plant Growth', desc: 'What plants need to grow and thrive', icon: '🌱' },
  'forces-motion': { title: 'Forces & Motion', desc: 'Push, pull and how objects move', icon: '🚀' },
  'soils': { title: 'Soils', desc: 'Types of soil and what lives in it', icon: '🌍' },
  'structures': { title: 'Structures', desc: 'How buildings and bridges are designed', icon: '🏗️' },
  'human-body': { title: 'Human Body', desc: 'Organs, bones and how your body works', icon: '🫀' },
  'weather-seasons': { title: 'Weather & Seasons', desc: 'Patterns in weather through the year', icon: '🌤️' },
  'energy-light': { title: 'Energy & Light', desc: 'Sources of energy and how light travels', icon: '☀️' },
  'big-cats': { title: 'Big Cats', desc: 'Lions, tigers, cheetahs and leopards', icon: '🦁' },
  'ocean-animals': { title: 'Ocean Animals', desc: 'Dolphins, sharks, octopus and more', icon: '🐬' },
  'birds': { title: 'Birds', desc: 'Eagles, penguins, owls and hummingbirds', icon: '🦅' },
  'insects': { title: 'Insects', desc: 'Butterflies, bees, ants and beetles', icon: '🦋' },
  'reptiles': { title: 'Reptiles', desc: 'Crocodiles, chameleons and tortoises', icon: '🐊' },
  'mammals': { title: 'Amazing Mammals', desc: 'Elephants, giraffes, kangaroos and more', icon: '🐘' },
  'canadian-wildlife': { title: 'Canadian Wildlife', desc: 'Beaver, moose, loon and polar bear', icon: '🦫' },
  'farm-animals': { title: 'Farm Animals', desc: 'Cows, horses, pigs and chickens', icon: '🐄' },
  'ocean-giants': { title: 'Ocean Giants', desc: 'Blue whales, whale sharks and giant squid', icon: '🐋' },
  'nocturnal-animals': { title: 'Nocturnal Animals', desc: 'Creatures that come alive at night', icon: '🦉' },
  'baby-animals': { title: 'Baby Animals', desc: 'Foals, cubs, joeys and other baby names', icon: '🐣' },
  'animal-records': { title: 'Animal Records', desc: 'Fastest, tallest, heaviest and smallest', icon: '🏆' },
};

export const avatars = ['🐉', '🦊', '🐼', '🦁', '🐙', '🦄', '🤖', '🐸', '🦖', '🐧', '👾', '🦉'];

export interface Achievement {
  id: string;
  name: string;
  how: string;
  icon: 'star' | 'flame' | 'zap' | 'calculator' | 'book' | 'flask' | 'paw' | 'crown';
}

export const achievements: Achievement[] = [
  { id: 'first-star', name: 'First Star', how: 'Finish your first lesson', icon: 'star' },
  { id: 'on-fire', name: 'On Fire', how: 'Learn 3 days in a row', icon: 'flame' },
  { id: 'speed-learner', name: 'Speed Learner', how: 'Get 10 right in a row', icon: 'zap' },
  { id: 'math-monster', name: 'Math Monster', how: 'Finish every Math lesson', icon: 'calculator' },
  { id: 'bookworm', name: 'Bookworm', how: 'Finish every Reading lesson', icon: 'book' },
  { id: 'lab-monster', name: 'Lab Monster', how: 'Finish every Science lesson', icon: 'flask' },
  { id: 'dragon-scholar', name: 'Animal Expert', how: 'Finish every Animals lesson', icon: 'paw' },
  { id: 'monster-master', name: 'Academy Master', how: 'Finish all 48 lessons', icon: 'crown' },
];
