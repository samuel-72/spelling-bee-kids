import extraWordsData from './allWords.json';

export type DifficultyLevel = 'easy' | 'medium' | 'challenge';

export interface TrickySpot {
  indices: number[];
  note: string;
}

export interface SpellingWord {
  page: number;
  number: number;
  id: string;
  word: string;
  alt?: string;
  partOfSpeech: string;
  /** Syllable pieces whose concatenation equals `word` (preserving capitalization). */
  syllables: string[];
  /** Kid-friendly stressed respelling, e.g. muh-TIK-yuh-lus */
  pronunciation: string;
  /** IPA transcription */
  ipa: string;
  /** Friendly short definition written for a 6-year-old */
  kidDefinition: string;
  /** Official definition transcribed from the study list */
  officialDefinition: string;
  /** Short example sentence for kids */
  exampleSentence: string;
  /** Fun memory trick to remember the spelling */
  spellingTip: string;
  /** Letters to highlight during the animation (0-based indices) */
  trickySpots: TrickySpot[];
  /** Emoji badge shown alongside the artwork */
  emoji: string;
  /** Visual animation theme for cards without custom raster art */
  theme?: string;
  sceneIcons?: string[];
  /** Whether custom raster PNG + Action GIF exist (Page 15) */
  hasCustomArt?: boolean;
  /** Card accent color (accessible contrast verified against dark/white text) */
  color: string;
  colorDark: string;
  /** Mild difficulty grouping */
  difficulty: DifficultyLevel;
  /** Path to stationary illustration (used for paused frame & home thumbnails) */
  imageSrc: string;
  /** Path to animated Action GIF */
  gifSrc: string;
  /** Path to looping letter-by-letter Spelling GIF */
  spellingGifSrc: string;
  /** Path to static final frame of Spelling GIF (used when paused) */
  spellingStillSrc: string;
  /** Accessible alt text for the stationary image */
  imageAlt: string;
  /** Accessible alt text for the animated GIF */
  gifAlt: string;
  /** Short description of the action shown in the GIF */
  gifCaption: string;
}

export const SURPRISE_REWARDS = [
  { emoji: '🍯', name: 'Golden Honey Jar!' },
  { emoji: '👑', name: 'Queen Bee Crown!' },
  { emoji: '🦄', name: 'Sparkle Unicorn!' },
  { emoji: '🦕', name: 'Friendly Dino Pal!' },
  { emoji: '🏆', name: 'Spelling Trophy!' },
  { emoji: '🌈', name: 'Rainbow Badge!' },
  { emoji: '🚀', name: 'Star Rocket!' },
  { emoji: '🍫', name: 'Magic Chocolate!' },
] as const;

export const FUNNY_BEE_NAMES = [
  'Bumble Buddy',
  'Honey Hero',
  'Captain Buzz',
  'Queen Bee',
  'Pollen Pal',
  'Nectar Ninja',
  'Sunny Stinger',
  'Giggle Bee',
  'Super Speller',
  'Daisy Hopper',
  'Golden Wing',
  'Bee Champ',
] as const;

const PAGE_15_WORDS: SpellingWord[] = [
  {
    page: 15,
    number: 267,
    id: 'meticulous',
    word: 'meticulous',
    partOfSpeech: 'adjective',
    syllables: ['me', 'tic', 'u', 'lous'],
    pronunciation: 'muh-TIK-yuh-lus',
    ipa: '/məˈtɪkjələs/',
    kidDefinition: 'Being super careful and neat with every tiny detail!',
    officialDefinition: 'commendably thorough or precise : strict.',
    exampleSentence: 'Maya was meticulous when she painted every tiny rainbow dot.',
    spellingTip: 'Say "me-TIC-u-lous"! Remember it ends in "-ous" just like "famous" and "curious".',
    trickySpots: [
      { indices: [7, 8, 9], note: '"ous" makes the "us" sound at the end' },
    ],
    emoji: '🔍',
    color: '#6C5CE7',
    colorDark: '#4834D4',
    difficulty: 'medium',
    imageSrc: './images/meticulous.png',
    gifSrc: './gifs/meticulous.gif',
    spellingGifSrc: './spelling-gifs/meticulous.gif',
    spellingStillSrc: './spelling-gifs/meticulous-still.png',
    imageAlt: 'A smiling child carefully arranging colorful building blocks in a neat line with a magnifying glass.',
    gifAlt: 'Animation of a magnifying glass gliding across neatly stacked colorful blocks while sparkles appear.',
    gifCaption: 'Checking every tiny detail so it is just right!',
    },
  {
    page: 15,
    number: 268,
    id: 'haddock',
    word: 'haddock',
    partOfSpeech: 'noun',
    syllables: ['had', 'dock'],
    pronunciation: 'HAD-uk',
    ipa: '/ˈhædək/',
    kidDefinition: 'A yummy ocean fish with a dark spot behind its gills!',
    officialDefinition:
      'an important food fish that is usually smaller than the common cod and has a black lateral line and a dark spot just behind the gills.',
    exampleSentence: 'We spotted a silver haddock swimming near the ocean floor.',
    spellingTip: 'Split it in two: "HAD" + "DOCK"! Two D’s sit right in the middle, and it ends with "ck".',
    trickySpots: [
      { indices: [2, 3], note: 'Double "d" in the middle: had + dock' },
      { indices: [5, 6], note: '"ck" makes one "k" sound' },
    ],
    emoji: '🐟',
    color: '#0984E3',
    colorDark: '#0652DD',
    difficulty: 'easy',
    imageSrc: './images/haddock.png',
    gifSrc: './gifs/haddock.gif',
    spellingGifSrc: './spelling-gifs/haddock.gif',
    spellingStillSrc: './spelling-gifs/haddock-still.png',
    imageAlt: 'A friendly silver haddock fish with a black side stripe and dark spot behind its gill swimming in blue water.',
    gifAlt: 'Animation of the haddock fish swimming gently forward with rising ocean bubbles.',
    gifCaption: 'A haddock gliding through the ocean with bubbles!',
  },
  {
    page: 15,
    number: 269,
    id: 'hypothermia',
    word: 'hypothermia',
    partOfSpeech: 'noun',
    syllables: ['hy', 'po', 'ther', 'mi', 'a'],
    pronunciation: 'hy-poh-THER-mee-uh',
    ipa: '/ˌhaɪpoʊˈθɜːrmiə/',
    kidDefinition: 'When a body gets way too cold and needs warm blankets!',
    officialDefinition: 'subnormal temperature of the body.',
    exampleSentence: 'Wear a cozy coat in the snow so you do not get hypothermia.',
    spellingTip: '"HYPO" means low/under, and "THERM" means heat — like a thermometer!',
    trickySpots: [
      { indices: [1], note: '"y" sounds like "eye" in "hy"' },
      { indices: [4, 5], note: '"th" starts "ther" (think thermometer!)' },
    ],
    emoji: '🥶',
    color: '#00A8CC',
    colorDark: '#00628F',
    difficulty: 'challenge',
    imageSrc: './images/hypothermia.png',
    gifSrc: './gifs/hypothermia.gif',
    spellingGifSrc: './spelling-gifs/hypothermia.gif',
    spellingStillSrc: './spelling-gifs/hypothermia-still.png',
    imageAlt: 'A cute shivering cartoon bear wrapped in a cozy scarf next to a blue thermometer in gentle snow.',
    gifAlt: 'Animation of snowflakes drifting down as the bear shivers beside a falling blue thermometer bar.',
    gifCaption: 'Brrr! The thermometer drops as snowflakes fall!',
  },
  {
    page: 15,
    number: 270,
    id: 'optometrist',
    word: 'optometrist',
    partOfSpeech: 'noun',
    syllables: ['op', 'tom', 'e', 'trist'],
    pronunciation: 'op-TOM-uh-trist',
    ipa: '/ɑːpˈtɑːmətrɪst/',
    kidDefinition: 'A friendly eye doctor who checks how well you see and picks out glasses!',
    officialDefinition:
      'a specialist in the examination of the eye for defects and faults of refraction and the prescription of correctional lenses and exercises but not including the use of drugs or surgery.',
    exampleSentence: 'The optometrist helped Leo read the letters on the eye chart.',
    spellingTip: '"OPTO" means eye (like optical) + "METR" means measure + "IST" means person!',
    trickySpots: [
      { indices: [5], note: 'Quiet "e" in the middle: op-tom-E-trist' },
      { indices: [8, 9, 10], note: '"ist" means a helper/person' },
    ],
    emoji: '👓',
    color: '#00B894',
    colorDark: '#007A63',
    difficulty: 'medium',
    imageSrc: './images/optometrist.png',
    gifSrc: './gifs/optometrist.gif',
    spellingGifSrc: './spelling-gifs/optometrist.gif',
    spellingStillSrc: './spelling-gifs/optometrist-still.png',
    imageAlt: 'A cheerful cartoon eye doctor wearing glasses holding a chart with big letters A, B, and C.',
    gifAlt: 'Animation of a glowing lens passing over the eye chart letters and sparkling.',
    gifCaption: 'Testing eyes with glasses and a shining eye chart!',
  },
  {
    page: 15,
    number: 271,
    id: 'megahertz',
    word: 'megahertz',
    partOfSpeech: 'noun',
    syllables: ['meg', 'a', 'hertz'],
    pronunciation: 'MEG-uh-hurts',
    ipa: '/ˈmɛɡəhɜːrts/',
    kidDefinition: 'A super-fast wave speed — one million tiny wiggles every single second!',
    officialDefinition: 'a unit of frequency equal to one million cycles per second.',
    exampleSentence: 'Our radio station plays music at ninety-nine megahertz!',
    spellingTip: '"MEGA" means million (super big!) + "HERTZ" (sounds like hurts, spelled H-E-R-T-Z)!',
    trickySpots: [
      { indices: [4, 5, 6, 7, 8], note: '"hertz" uses "er" and ends in "tz"' },
    ],
    emoji: '📻',
    color: '#E84393',
    colorDark: '#B31B6B',
    difficulty: 'medium',
    imageSrc: './images/megahertz.png',
    gifSrc: './gifs/megahertz.gif',
    spellingGifSrc: './spelling-gifs/megahertz.gif',
    spellingStillSrc: './spelling-gifs/megahertz-still.png',
    imageAlt: 'A bright friendly cartoon radio tower sending colorful musical sound waves across the sky.',
    gifAlt: 'Animation of glowing circular radio waves pulsing outward with floating musical notes.',
    gifCaption: 'Super-fast radio waves zooming out every second!',
  },
  {
    page: 15,
    number: 272,
    id: 'cosmodrome',
    word: 'cosmodrome',
    partOfSpeech: 'noun',
    syllables: ['cos', 'mo', 'drome'],
    pronunciation: 'KOZ-muh-drohm',
    ipa: '/ˈkɑːzmədroʊm/',
    kidDefinition: 'A giant spaceport where big rockets blast off into outer space!',
    officialDefinition:
      'a Soviet aerospace center; especially : a Soviet spacecraft launching installation.',
    exampleSentence: 'The silver rocket waited on the pad at the cosmodrome.',
    spellingTip: '"COSMO" means space + "DROME" means launch place or track — just like a dome with an R!',
    trickySpots: [
      { indices: [2], note: 'Spelled with "s" even though it sounds like "z"' },
      { indices: [5, 6, 7, 8, 9], note: 'Ends in "drome" with silent "e"' },
    ],
    emoji: '🚀',
    color: '#5F27CD',
    colorDark: '#341F97',
    difficulty: 'medium',
    imageSrc: './images/cosmodrome.png',
    gifSrc: './gifs/cosmodrome.gif',
    spellingGifSrc: './spelling-gifs/cosmodrome.gif',
    spellingStillSrc: './spelling-gifs/cosmodrome-still.png',
    imageAlt: 'A shiny red-and-white cartoon rocket standing on a launch pad surrounded by stars and clouds.',
    gifAlt: 'Animation of the rocket shaking, blasting off with bright flames, and leaving puffy clouds.',
    gifCaption: '3, 2, 1… liftoff from the cosmodrome!',
  },
  {
    page: 15,
    number: 273,
    id: 'arthritis',
    word: 'arthritis',
    partOfSpeech: 'noun',
    syllables: ['ar', 'thri', 'tis'],
    pronunciation: 'ar-THRY-tis',
    ipa: '/ɑːrˈθraɪtɪs/',
    kidDefinition: 'When joints like knees or fingers feel stiff, sore, and puffy.',
    officialDefinition:
      'inflammation of one or more joints due to infectious, metabolic, or constitutional causes.',
    exampleSentence: 'Gentle stretching helps Grandma when her arthritis feels stiff.',
    spellingTip: 'Start with "AR" + "THRI" (sounds like try!) + "TIS" ("-itis" means puffy/sore)!',
    trickySpots: [
      { indices: [2, 3], note: '"th" starts the middle syllable "thri"' },
      { indices: [6, 7, 8], note: '"tis" ends the word (no double "t")' },
    ],
    emoji: '🩹',
    color: '#E17055',
    colorDark: '#B34329',
    difficulty: 'medium',
    imageSrc: './images/arthritis.png',
    gifSrc: './gifs/arthritis.gif',
    spellingGifSrc: './spelling-gifs/arthritis.gif',
    spellingStillSrc: './spelling-gifs/arthritis-still.png',
    imageAlt: 'A friendly cartoon knee joint with a warm glowing orange circle and a cute smiling bandage beside it.',
    gifAlt: 'Animation of a gentle pulsing glow on the sore knee turning cooler and calmer with sparkles.',
    gifCaption: 'A sore joint warming up and feeling better!',
  },
  {
    page: 15,
    number: 274,
    id: 'schnauzer',
    word: 'schnauzer',
    partOfSpeech: 'noun',
    syllables: ['schnau', 'zer'],
    pronunciation: 'SHNOW-zer',
    ipa: '/ˈʃnaʊzər/',
    kidDefinition: 'An adorable bearded dog with bushy eyebrows and a cute mustache!',
    officialDefinition:
      'a dog of a breed of terriers that have a long head with small ears and heavy eyebrows, mustache, beard, and wiry coat.',
    exampleSentence: 'The fluffy gray schnauzer wagged its tail and barked hello.',
    spellingTip: 'German spelling trick: starts with "SCH" (makes a "sh" sound!), then "NAU" (like now), then "ZER"!',
    trickySpots: [
      { indices: [0, 1, 2], note: '"sch" makes one "sh" sound!' },
      { indices: [4, 5], note: '"au" sounds like "ow" in "cow"' },
    ],
    emoji: '🐶',
    color: '#636E72',
    colorDark: '#3A4245',
    difficulty: 'challenge',
    imageSrc: './images/schnauzer.png',
    gifSrc: './gifs/schnauzer.gif',
    spellingGifSrc: './spelling-gifs/schnauzer.gif',
    spellingStillSrc: './spelling-gifs/schnauzer-still.png',
    imageAlt: 'A cute gray cartoon schnauzer puppy with bushy eyebrows, a fluffy mustache, and a happy wagging tail.',
    gifAlt: 'Animation of the schnauzer happily bouncing with floating hearts and sparkles.',
    gifCaption: 'A happy schnauzer wagging its bushy tail!',
  },
  {
    page: 15,
    number: 275,
    id: 'insurrection',
    word: 'insurrection',
    partOfSpeech: 'noun',
    syllables: ['in', 'sur', 'rec', 'tion'],
    pronunciation: 'in-suh-REK-shun',
    ipa: '/ˌɪnsəˈrɛkʃən/',
    kidDefinition: 'When a big crowd rises up together to challenge the rules or leaders.',
    officialDefinition:
      'an act or instance of revolting against civil or political authority or against an established government.',
    exampleSentence: 'The story told of an insurrection where townsfolk stood up to an unfair king.',
    spellingTip: 'Watch the double R! "IN" + "SUR" + "REC" + "TION" (one S, two R’s, ends in -tion!).',
    trickySpots: [
      { indices: [4, 5], note: 'DOUBLE "r" in the middle!' },
      { indices: [8, 9, 10, 11], note: '"tion" makes the "shun" sound' },
    ],
    emoji: '🚩',
    color: '#D63031',
    colorDark: '#991B1B',
    difficulty: 'challenge',
    imageSrc: './images/insurrection.png',
    gifSrc: './gifs/insurrection.gif',
    spellingGifSrc: './spelling-gifs/insurrection.gif',
    spellingStillSrc: './spelling-gifs/insurrection-still.png',
    imageAlt: 'Cute cartoon storybook toy characters peacefully waving colorful flags in front of a castle.',
    gifAlt: 'Animation of waving flags and marching ripples in front of the storybook castle.',
    gifCaption: 'Townsfolk waving flags together for change!',
  },
  {
    page: 15,
    number: 276,
    id: 'regolith',
    word: 'regolith',
    partOfSpeech: 'noun',
    syllables: ['reg', 'o', 'lith'],
    pronunciation: 'REG-uh-lith',
    ipa: '/ˈrɛɡəlɪθ/',
    kidDefinition: 'The dusty, rocky soil sitting on top of solid rock — even on the Moon!',
    officialDefinition:
      'unconsolidated residual or transported material that overlies or covers the solid rock in place.',
    exampleSentence: 'Astronauts leave squishy footprints in the Moon’s dusty regolith.',
    spellingTip: '"REG" + "O" + "LITH" (just remember "lith" means stone, like a pebble!).',
    trickySpots: [
      { indices: [6, 7], note: 'Ends in "th" for the soft puff sound' },
    ],
    emoji: '🌙',
    color: '#6D214F',
    colorDark: '#471232',
    difficulty: 'medium',
    imageSrc: './images/regolith.png',
    gifSrc: './gifs/regolith.gif',
    spellingGifSrc: './spelling-gifs/regolith.gif',
    spellingStillSrc: './spelling-gifs/regolith-still.png',
    imageAlt: 'Cross-section of the Moon surface showing gray dusty regolith, tiny pebbles, and a cute astronaut footprint over solid rock.',
    gifAlt: 'Animation of sparkles and tiny moon dust specks floating up from the regolith layer.',
    gifCaption: 'Dusty lunar regolith floating above solid rock!',
  },
  {
    page: 15,
    number: 277,
    id: 'pentathlete',
    word: 'pentathlete',
    partOfSpeech: 'noun',
    syllables: ['pen', 'tath', 'lete'],
    pronunciation: 'pen-TATH-leet',
    ipa: '/pɛnˈtæθliːt/',
    kidDefinition: 'An awesome sports star who competes in FIVE different events!',
    officialDefinition:
      'one participating in an athletic contest involving participation by each contestant in five different events.',
    exampleSentence: 'The pentathlete swam, ran, fenced, rode, and aimed in one big race.',
    spellingTip: '"PENTA" means 5 (like pentagon!) + "ATHLETE" — they share the middle letter "A"!',
    trickySpots: [
      { indices: [4], note: 'Shared "a" connects "pent" and "athlete"!' },
      { indices: [5, 6], note: '"th" in the middle of athlete' },
      { indices: [8, 9, 10], note: '"ete" makes the long "eet" sound' },
    ],
    emoji: '🏅',
    color: '#F39C12',
    colorDark: '#B86E00',
    difficulty: 'challenge',
    imageSrc: './images/pentathlete.png',
    gifSrc: './gifs/pentathlete.gif',
    spellingGifSrc: './spelling-gifs/pentathlete.gif',
    spellingStillSrc: './spelling-gifs/pentathlete-still.png',
    imageAlt: 'A smiling cartoon kid athlete surrounded by 5 shiny stars representing running, swimming, jumping, riding, and aiming.',
    gifAlt: 'Animation of five colorful sport stars orbiting happily around the smiling athlete.',
    gifCaption: '5 sports, 5 stars — one amazing pentathlete!',
  },
  {
    page: 15,
    number: 278,
    id: 'persnickety',
    word: 'persnickety',
    partOfSpeech: 'adjective',
    syllables: ['per', 'snick', 'e', 'ty'],
    pronunciation: 'per-SNIK-ih-tee',
    ipa: '/pərˈsnɪkɪti/',
    kidDefinition: 'Being super picky and fussy about tiny little things!',
    officialDefinition: 'excessively meticulous : fussy.',
    exampleSentence: 'The persnickety cat only ate treats shaped like stars.',
    spellingTip: 'Break it into fun pieces: "PER" + "SNICK" (with a CK!) + "E" + "TY"!',
    trickySpots: [
      { indices: [6, 7], note: '"ck" makes the crisp "k" sound' },
      { indices: [8], note: 'Spelled with "e" before "ty"' },
    ],
    emoji: '🧐',
    color: '#9B59B6',
    colorDark: '#6C3483',
    difficulty: 'challenge',
    imageSrc: './images/persnickety.png',
    gifSrc: './gifs/persnickety.gif',
    spellingGifSrc: './spelling-gifs/persnickety.gif',
    spellingStillSrc: './spelling-gifs/persnickety-still.png',
    imageAlt: 'A funny cartoon cat wearing a tiny bow tie peeking skeptically at a single pea on a fancy plate.',
    gifAlt: 'Animation of the picky cat blinking and floating question marks rising beside the plate.',
    gifCaption: 'Hmm… is this plate neat enough?',
  },
  {
    page: 15,
    number: 279,
    id: 'fascism',
    word: 'fascism',
    partOfSpeech: 'noun',
    syllables: ['fas', 'cism'],
    pronunciation: 'FASH-iz-um',
    ipa: '/ˈfæʃɪzəm/',
    kidDefinition: 'A strict, unfair system where one bossy leader takes away people’s choices.',
    officialDefinition:
      'any program for setting up a centralized autocratic national regime that has severely nationalistic policies, exercises rigid censorship, and forcibly suppresses opposition.',
    exampleSentence: 'In history class, we learned that fascism does not let people speak freely.',
    spellingTip: 'Watch the sneaky "SC"! It sounds like "sh" — spell it F-A-S-C-I-S-M.',
    trickySpots: [
      { indices: [2, 3], note: '"sc" together makes the "sh" sound!' },
      { indices: [4, 5, 6], note: 'Ends in "-ism"' },
    ],
    emoji: '🔒',
    color: '#C0392B',
    colorDark: '#8E241A',
    difficulty: 'challenge',
    imageSrc: './images/fascism.png',
    gifSrc: './gifs/fascism.gif',
    spellingGifSrc: './spelling-gifs/fascism.gif',
    spellingStillSrc: './spelling-gifs/fascism-still.png',
    imageAlt: 'A grumpy cartoon storybook king with a giant wooden gavel standing beside a locked book, illustrating overly strict rules.',
    gifAlt: 'Animation of a bouncing stop badge and gentle locking shimmer beside the grumpy king.',
    gifCaption: 'Strict, unfair rules that lock away choices.',
  },
  {
    page: 15,
    number: 280,
    id: 'pheasants',
    word: 'pheasants',
    partOfSpeech: 'plural noun',
    syllables: ['pheas', 'ants'],
    pronunciation: 'FEZ-unts',
    ipa: '/ˈfɛzənts/',
    kidDefinition: 'Big, colorful birds with super long feathers and tails that walk on the ground!',
    officialDefinition:
      'large, often long-tailed, and brilliantly colored birds of mostly terrestrial habits.',
    exampleSentence: 'Two shiny pheasants strutted proudly across the sunny meadow.',
    spellingTip: 'Trick! "PH" makes an "F" sound, "EA" makes a short "E" sound, and it ends with "ANTS"!',
    trickySpots: [
      { indices: [0, 1], note: '"ph" sounds like "F"!' },
      { indices: [3, 4], note: '"ea" sounds like short "e" in "bed"' },
      { indices: [5, 6, 7, 8], note: 'Easy ending: the word "ants"!' },
    ],
    emoji: '🦚',
    color: '#16A085',
    colorDark: '#0E6B58',
    difficulty: 'medium',
    imageSrc: './images/pheasants.png',
    gifSrc: './gifs/pheasants.gif',
    spellingGifSrc: './spelling-gifs/pheasants.gif',
    spellingStillSrc: './spelling-gifs/pheasants-still.png',
    imageAlt: 'Two colorful cartoon pheasants with emerald green heads, orange chests, and long striped tail feathers in green grass.',
    gifAlt: 'Animation of colorful feathers shimmering and drifting while the pheasants bob happily.',
    gifCaption: 'Bright pheasants strutting with shimmering feathers!',
  },
  {
    page: 15,
    number: 281,
    id: 'predecessor',
    word: 'predecessor',
    partOfSpeech: 'noun',
    syllables: ['pred', 'e', 'ces', 'sor'],
    pronunciation: 'PRED-uh-sess-er',
    ipa: '/ˈprɛdəsɛsər/',
    kidDefinition: 'The person who had a job or seat right before you!',
    officialDefinition:
      'one who comes before in order of time; especially : a person who has previously occupied a position or office to which another has succeeded.',
    exampleSentence: 'The new class helper thanked her predecessor for leaving neat crayons.',
    spellingTip: '"PRE" (before) + "DE" + "CESS" (double S!) + "OR" (not "-er"!).',
    trickySpots: [
      { indices: [5], note: 'Soft "c" makes an "s" sound' },
      { indices: [7, 8], note: 'DOUBLE "s" right before "-or"!' },
      { indices: [9, 10], note: 'Ends in "-or", not "-er"' },
    ],
    emoji: '⏪',
    color: '#2980B9',
    colorDark: '#1A5276',
    difficulty: 'challenge',
    imageSrc: './images/predecessor.png',
    gifSrc: './gifs/predecessor.gif',
    spellingGifSrc: './spelling-gifs/predecessor.gif',
    spellingStillSrc: './spelling-gifs/predecessor-still.png',
    imageAlt: 'Two smiling cartoon kids where the older helper hands a glowing golden star baton to the new helper.',
    gifAlt: 'Animation of glowing baton sparkles passing from the earlier helper to the new one.',
    gifCaption: 'Handing the baton to the next person in line!',
  },
  {
    page: 15,
    number: 282,
    id: 'senegal',
    word: 'senegal',
    partOfSpeech: 'geographical entry',
    syllables: ['sen', 'e', 'gal'],
    pronunciation: 'SEN-ih-gawl',
    ipa: '/ˌsɛnɪˈɡɔːl/',
    kidDefinition: 'A sunny country in West Africa right beside the big Atlantic Ocean!',
    officialDefinition:
      'country in western Africa on the Atlantic; a republic of the French Community, formerly a territory of French West Africa.',
    exampleSentence: 'Senegal is famous for giant baobab trees and bright music.',
    spellingTip: 'Split it into 3 easy parts: "sen" + "e" + "gal" (the ending sounds like "gawl").',
    trickySpots: [
      { indices: [3], note: 'Single "e" in the middle' },
      { indices: [5, 6], note: '"al" sounds like "awl"' },
    ],
    emoji: '🇸🇳',
    color: '#27AE60',
    colorDark: '#1A7340',
    difficulty: 'easy',
    imageSrc: './images/senegal.png',
    gifSrc: './gifs/senegal.gif',
    spellingGifSrc: './spelling-gifs/senegal.gif',
    spellingStillSrc: './spelling-gifs/senegal-still.png',
    imageAlt: 'A bright sunny map scene of Senegal in West Africa with a giant baobab tree, green-yellow-red flag, and gentle ocean waves.',
    gifAlt: 'Animation of warm sun rays glowing over the baobab tree and ocean waves rolling by.',
    gifCaption: 'Sunny skies and ocean waves in Senegal!',
  },
  {
    page: 15,
    number: 283,
    id: 'reservoir',
    word: 'reservoir',
    partOfSpeech: 'noun',
    syllables: ['res', 'er', 'voir'],
    pronunciation: 'REZ-er-vwahr',
    ipa: '/ˈrɛzərvwɑːr/',
    kidDefinition: 'A big man-made lake where towns save clean water to drink later!',
    officialDefinition:
      'a place where water is collected and kept in quantity for use when wanted.',
    exampleSentence: 'After the rain, the sparkling reservoir was completely full.',
    spellingTip: '"RES" (sounds like rez!) + "ER" + "VOIR" (a French word ending spelled V-O-I-R!).',
    trickySpots: [
      { indices: [2], note: '"s" sounds like "z"' },
      { indices: [5, 6, 7, 8], note: 'French ending "voir" sounds like "vwahr"' },
    ],
    emoji: '💧',
    color: '#0ABDE3',
    colorDark: '#067396',
    difficulty: 'challenge',
    imageSrc: './images/reservoir.png',
    gifSrc: './gifs/reservoir.gif',
    spellingGifSrc: './spelling-gifs/reservoir.gif',
    spellingStillSrc: './spelling-gifs/reservoir-still.png',
    imageAlt: 'A peaceful sunny lake held by a stone dam surrounded by green hills storing clean blue water.',
    gifAlt: 'Animation of sparkling water ripples and gentle droplets falling into the blue reservoir.',
    gifCaption: 'Collecting and saving sparkling blue water!',
  },
  {
    page: 15,
    number: 284,
    id: 'duende',
    word: 'duende',
    partOfSpeech: 'noun',
    syllables: ['du', 'en', 'de'],
    pronunciation: 'DWEN-day',
    ipa: '/ˈdwɛndeɪ/',
    kidDefinition: 'Magical charm and sparkle that makes everyone love watching you!',
    officialDefinition: 'the power to attract through personal magnetism and charm.',
    exampleSentence: 'The little dancer spun with such duende that everyone cheered!',
    spellingTip: 'Spanish word! Split into 3 parts: "DU" + "EN" + "DE" (sounds like DWEN-day).',
    trickySpots: [
      { indices: [0, 1, 2], note: '"du" + "e" blends into the "dwe" sound' },
      { indices: [5], note: 'Final "e" makes the "ay" sound!' },
    ],
    emoji: '✨',
    color: '#FF6B6B',
    colorDark: '#C43B3B',
    difficulty: 'easy',
    imageSrc: './images/duende.png',
    gifSrc: './gifs/duende.gif',
    spellingGifSrc: './spelling-gifs/duende.gif',
    spellingStillSrc: './spelling-gifs/duende-still.png',
    imageAlt: 'A joyful cartoon performer with a tiny guitar surrounded by swirling golden stars, hearts, and musical sparkles.',
    gifAlt: 'Animation of golden stars and musical notes swirling brightly around the charming performer.',
    gifCaption: 'Magical charm and sparkle lighting up the room!',
  },
  {
    page: 15,
    number: 285,
    id: 'conscious',
    word: 'conscious',
    partOfSpeech: 'adjective',
    syllables: ['con', 'scious'],
    pronunciation: 'KON-shus',
    ipa: '/ˈkɑːnʃəs/',
    kidDefinition: 'Being wide awake, thinking clearly, and noticing the world around you!',
    officialDefinition: "mentally active : fully possessed of one's mental faculties : awake.",
    exampleSentence: 'The puppy was wide awake and conscious of every buzzing bee.',
    spellingTip: '"CON" + "SCI" (makes a "sh" sound!) + "OUS" (like "curious"!).',
    trickySpots: [
      { indices: [3, 4, 5], note: '"sci" together makes the "sh" sound!' },
      { indices: [6, 7, 8], note: '"ous" makes the "us" sound at the end' },
    ],
    emoji: '💡',
    color: '#FDCB6E',
    colorDark: '#B88300',
    difficulty: 'challenge',
    imageSrc: './images/conscious.png',
    gifSrc: './gifs/conscious.gif',
    spellingGifSrc: './spelling-gifs/conscious.gif',
    spellingStillSrc: './spelling-gifs/conscious-still.png',
    imageAlt: 'A cheerful wide-awake cartoon child smiling brightly with a glowing golden lightbulb and stars above their head.',
    gifAlt: 'Animation of the glowing lightbulb pulsing warmly with twinkling stars around the child.',
    gifCaption: 'Wide awake with a bright, active mind!',
  },
];

export const WORDS: SpellingWord[] = [
  ...(extraWordsData as SpellingWord[]),
  ...PAGE_15_WORDS.map((w) => ({ ...w, page: 15, hasCustomArt: true })),
].sort((a, b) => a.number - b.number);

export interface PageMeta {
  page: number;
  first: number;
  last: number;
  count: number;
  hasCustomArt: boolean;
}

export const PAGES: PageMeta[] = (() => {
  const map = new Map<number, PageMeta>();
  for (const w of WORDS) {
    const existing = map.get(w.page);
    if (!existing) {
      map.set(w.page, {
        page: w.page,
        first: w.number,
        last: w.number,
        count: 1,
        hasCustomArt: Boolean(w.hasCustomArt),
      });
    } else {
      existing.first = Math.min(existing.first, w.number);
      existing.last = Math.max(existing.last, w.number);
      existing.count += 1;
      existing.hasCustomArt = existing.hasCustomArt || Boolean(w.hasCustomArt);
    }
  }
  return Array.from(map.values()).sort((a, b) => a.page - b.page);
})();

export const WORD_BY_ID = new Map(WORDS.map((w) => [w.id, w]));

export function isTrickyIndex(word: SpellingWord, idx: number): boolean {
  return word.trickySpots.some((spot) => spot.indices.includes(idx));
}

export function getSyllableIndexForChar(word: SpellingWord, charIdx: number): number {
  let cursor = 0;
  for (let i = 0; i < word.syllables.length; i++) {
    cursor += word.syllables[i].length;
    if (charIdx < cursor) return i;
  }
  return word.syllables.length - 1;
}
