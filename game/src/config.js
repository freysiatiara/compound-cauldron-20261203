// Compound Cauldron: every tuning number and the whole word bank in one place.
// A round shows a clue and a tray of word fragments; the player forges the compound
// word the clue describes from exactly two fragments. 40 entries, in three tiers:
// easy (short, everyday compounds), medium, hard (longer, trickier distractors).
export const ROUNDS = 6;
export const SPARKS = 3;
export const BASE_POINTS = 100;
export const SPEED_BONUS_MAX = 50;
// Seconds of full speed bonus left per round: it shrinks as the game gets harder.
export const SPEED_WINDOW = [30, 25, 20, 18, 15, 12];
export const BEST_KEY = 'compound-cauldron.best';
export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
export const PALETTE = {
  backdrop: '#17102a', panel: '#241a3d', panelEdge: '#4b3a7d',
  cauldron: '#2e1f4d', text: '#f5efe0', muted: '#c3b8dd',
  gold: '#f2c94c', green: '#5fd68a', red: '#e5534b',
  fragment: '#3a2d63', fragmentHot: '#6b4fd8', spark: '#ff9f43',
};
// Each entry: the compound word, its clue, its two true parts, and four decoy
// fragments that look plausible with one of the true parts but forge nothing.
export const WORDS = [
  { word: 'BEEHIVE', clue: 'a place where bees live', a: 'BEE', b: 'HIVE', decoys: ['SUN', 'FLOWER', 'BERRY', 'WAX'] },
  { word: 'SUNFLOWER', clue: 'a tall yellow flower that turns to the sun', a: 'SUN', b: 'FLOWER', decoys: ['BEE', 'RAIN', 'SEED', 'LIGHT'] },
  { word: 'RAINBOW', clue: 'colours arcing across the sky after rain', a: 'RAIN', b: 'BOW', decoys: ['SUN', 'CLOUD', 'STORM', 'GOLD'] },
  { word: 'BUTTERFLY', clue: 'an insect with painted wings', a: 'BUTTER', b: 'FLY', decoys: ['BEE', 'MOTH', 'WING', 'LEAF'] },
  { word: 'FIREFLY', clue: 'a beetle that glows in the dark', a: 'FIRE', b: 'FLY', decoys: ['MOON', 'LAMP', 'SPARK', 'BUG'] },
  { word: 'MOONLIGHT', clue: 'the pale glow of the night sky', a: 'MOON', b: 'LIGHT', decoys: ['STAR', 'SUN', 'NIGHT', 'BEAM'] },
  { word: 'STARFISH', clue: 'a five-armed creature of the sea', a: 'STAR', b: 'FISH', decoys: ['SHELL', 'SAND', 'WAVE', 'CORAL'] },
  { word: 'SEASHELL', clue: 'a hard home a sea snail leaves behind', a: 'SEA', b: 'SHELL', decoys: ['SAND', 'PEARL', 'WAVE', 'STONE'] },
  { word: 'SNOWMAN', clue: 'a frozen friend built in winter', a: 'SNOW', b: 'MAN', decoys: ['ICE', 'FROST', 'COAL', 'HAT'] },
  { word: 'SNOWFLAKE', clue: 'a tiny crystal that falls in winter', a: 'SNOW', b: 'FLAKE', decoys: ['ICE', 'FROST', 'RAIN', 'STAR'] },
  { word: 'CUPCAKE', clue: 'a tiny cake baked in a paper cup', a: 'CUP', b: 'CAKE', decoys: ['TEA', 'SUGAR', 'OVEN', 'CREAM'] },
  { word: 'TEAPOT', clue: 'it pours hot tea at the table', a: 'TEA', b: 'POT', decoys: ['CUP', 'LEAF', 'STEAM', 'MILK'] },
  { word: 'BOOKWORM', clue: 'someone with their nose always in a book', a: 'BOOK', b: 'WORM', decoys: ['PAGE', 'READ', 'INK', 'SHELF'] },
  { word: 'NOTEBOOK', clue: 'pages bound together for writing notes', a: 'NOTE', b: 'BOOK', decoys: ['PEN', 'PAPER', 'PAGE', 'INK'] },
  { word: 'PLAYGROUND', clue: 'where children swing and slide', a: 'PLAY', b: 'GROUND', decoys: ['PARK', 'SWING', 'BALL', 'SAND'] },
  { word: 'BASKETBALL', clue: 'bounce it, shoot it through the hoop', a: 'BASKET', b: 'BALL', decoys: ['HOOP', 'COURT', 'NET', 'SCORE'] },
  { word: 'FOOTBALL', clue: 'kick it into the goal', a: 'FOOT', b: 'BALL', decoys: ['GOAL', 'KICK', 'FIELD', 'SCORE'] },
  { word: 'WATERFALL', clue: 'a river that tumbles off a cliff', a: 'WATER', b: 'FALL', decoys: ['RIVER', 'STREAM', 'ROCK', 'RAIN'] },
  { word: 'WATERMELON', clue: 'a giant green fruit, red inside', a: 'WATER', b: 'MELON', decoys: ['BERRY', 'JUICE', 'SEED', 'SWEET'] },
  { word: 'STRAWBERRY', clue: 'a small red berry with its seeds outside', a: 'STRAW', b: 'BERRY', decoys: ['CREAM', 'CHERRY', 'SWEET', 'JAM'] },
  { word: 'BLACKBERRY', clue: 'a dark berry that grows on brambles', a: 'BLACK', b: 'BERRY', decoys: ['BLUE', 'CHERRY', 'JAM', 'SWEET'] },
  { word: 'BLUEBIRD', clue: 'a small bird the colour of the sky', a: 'BLUE', b: 'BIRD', decoys: ['SKY', 'WING', 'NEST', 'SONG'] },
  { word: 'LADYBUG', clue: 'a tiny red beetle with black spots', a: 'LADY', b: 'BUG', decoys: ['ANT', 'BEE', 'WING', 'LEAF'] },
  { word: 'HONEYMOON', clue: 'a trip that newlyweds take together', a: 'HONEY', b: 'MOON', decoys: ['LOVE', 'RING', 'CAKE', 'STAR'] },
  { word: 'POPCORN', clue: 'it pops in the pan at the movies', a: 'POP', b: 'CORN', decoys: ['SALT', 'BUTTER', 'KERNEL', 'SNACK'] },
  { word: 'KEYBOARD', clue: 'you type on it to write', a: 'KEY', b: 'BOARD', decoys: ['MOUSE', 'SCREEN', 'CLICK', 'TYPE'] },
  { word: 'SUNGLASSES', clue: 'they shade your eyes from bright sun', a: 'SUN', b: 'GLASSES', decoys: ['SHADE', 'LENS', 'BRIGHT', 'HAT'] },
  { word: 'THUNDERSTORM', clue: 'loud sky, flashing light, heavy rain', a: 'THUNDER', b: 'STORM', decoys: ['RAIN', 'CLOUD', 'FLASH', 'WIND'] },
  { word: 'FINGERPRINT', clue: 'the swirls that make your touch unique', a: 'FINGER', b: 'PRINT', decoys: ['HAND', 'INK', 'MARK', 'PALM'] },
  { word: 'SPACESHIP', clue: 'it carries astronauts beyond the sky', a: 'SPACE', b: 'SHIP', decoys: ['ROCKET', 'STAR', 'MOON', 'ORBIT'] },
  { word: 'MOONSTONE', clue: 'a pale gem named for the moon', a: 'MOON', b: 'STONE', decoys: ['STAR', 'PEARL', 'GEM', 'ROCK'] },
  { word: 'SEAHORSE', clue: 'a tiny fish with a curled tail', a: 'SEA', b: 'HORSE', decoys: ['WAVE', 'SHELL', 'REEF', 'FIN'] },
  { word: 'JELLYFISH', clue: 'a drifting sting in the sea', a: 'JELLY', b: 'FISH', decoys: ['STING', 'WAVE', 'TENTACLE', 'SALT'] },
  { word: 'DRAGONFLY', clue: 'a darting insect with glassy wings', a: 'DRAGON', b: 'FLY', decoys: ['BEE', 'WING', 'POND', 'MOTH'] },
  { word: 'HEDGEHOG', clue: 'a small spiky garden visitor', a: 'HEDGE', b: 'HOG', decoys: ['SPIKE', 'LEAF', 'GARDEN', 'NEST'] },
  { word: 'CATERPILLAR', clue: 'a hungry crawler that becomes a butterfly', a: 'CATER', b: 'PILLAR', decoys: ['LEAF', 'WORM', 'SILK', 'COCOON'] },
  { word: 'CROSSWORD', clue: 'squares and clues in the newspaper', a: 'CROSS', b: 'WORD', decoys: ['CLUE', 'PEN', 'GRID', 'INK'] },
  { word: 'SKYSCRAPER', clue: 'a tower that scratches the sky', a: 'SKY', b: 'SCRAPER', decoys: ['TOWER', 'CLOUD', 'GLASS', 'STEEL'] },
  { word: 'FOOTPRINT', clue: 'the mark your shoe leaves behind', a: 'FOOT', b: 'PRINT', decoys: ['SHOE', 'SAND', 'TRACK', 'STEP'] },
  { word: 'WISHBONE', clue: 'two people pull it apart and make a wish', a: 'WISH', b: 'BONE', decoys: ['LUCK', 'TURKEY', 'BREAK', 'CHARM'] },
];
// Tier boundaries: rounds 1-2 draw from easy, 3-4 from medium, 5-6 from hard.
export const TIERS = [[0, 15], [15, 30], [30, 40]];
