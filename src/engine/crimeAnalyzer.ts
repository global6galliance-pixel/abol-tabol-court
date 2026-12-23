import {
  ALL_STATUTES,
  CrimeCategoryId,
  CrimeSeverity,
  STATUTE_REGISTRY,
} from './statutes';

export type DetectedLanguageProfile =
  | 'english'
  | 'bengali'
  | 'mixed'
  | 'romanized-bengali';

export interface ExtractedQuantity {
  value: number;
  unit: string;
  raw: string;
}

export interface ExtractedCrimeDetails {
  mainAction: string;
  subject: string;
  target: string | null;
  objectOrActivity: string | null;
  quantity: ExtractedQuantity | null;
  timeReference: string | null;
  context: string | null;
  severity: CrimeSeverity;
}

export interface CategoryScoreBreakdown {
  categoryId: CrimeCategoryId;
  score: number;
  matchedEvidence: string[];
  negatedEvidence: string[];
}

export interface CrimeAnalysisResult {
  rawCrime: string;
  normalizedCrime: string;
  primaryCategoryId: CrimeCategoryId;
  secondaryCategoryIds: CrimeCategoryId[];
  confidence: number;
  isFallback: boolean;
  needsClarification: boolean;
  languageProfile: DetectedLanguageProfile;
  details: ExtractedCrimeDetails;
  scores: CategoryScoreBreakdown[];
}

interface EvidenceRule {
  /** Phrase or root token to match */
  term: string;
  /** Positive contribution when matched in a non-negated context */
  weight: number;
  /**
   * 'positive' (default): if negated in the clause, applies negative penalty instead of adding points.
   * 'crimeWhenNegated': if negated (e.g. "didn't reply", "didn't attend class", "forgot to wash dishes"),
   *                     treats the match as STRONG positive evidence for this offence!
   */
  negationMode?: 'positive' | 'crimeWhenNegated';
  /** If true, this match counts as weak context only and cannot independently trigger a category. */
  isContextOnly?: boolean;
  /** Script matching hint */
  isBengali?: boolean;
}

interface CategoryRuleSet {
  categoryId: CrimeCategoryId;
  /** Higher tie-break priority only when scores are truly indistinguishable */
  priority: number;
  rules: EvidenceRule[];
}

const CONFIDENCE_THRESHOLD = 2.4;

const BENGALI_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

const WORD_NUMBERS: Record<string, number> = {
  one: 1,
  a: 1,
  an: 1,
  single: 1,
  ek: 1,
  ekta: 1,
  এক: 1,
  একটা: 1,
  two: 2,
  double: 2,
  dui: 2,
  du: 2,
  duto: 2,
  দুই: 2,
  দু: 2,
  দুটো: 2,
  three: 3,
  tin: 3,
  tinte: 3,
  তিন: 3,
  তিনটে: 3,
  four: 4,
  char: 4,
  charte: 4,
  চার: 4,
  চারটে: 4,
  five: 5,
  panch: 5,
  paanch: 5,
  পাঁচ: 5,
  পাঁচটা: 5,
  six: 6,
  choy: 6,
  chhoy: 6,
  ছয়: 6,
  ছয়: 6,
  seven: 7,
  saat: 7,
  সাত: 7,
  eight: 8,
  aat: 8,
  আট: 8,
  nine: 9,
  noy: 9,
  নয়: 9,
  নয়: 9,
  ten: 10,
  dosh: 10,
  দশ: 10,
  twelve: 12,
  baro: 12,
  বারো: 12,
};

const ROMANIZED_MARKERS = [
  'ghum',
  'ghumiye',
  'ghumalam',
  'kheye',
  'kheychi',
  'kheyechi',
  'kheyechilam',
  'khabar',
  'porashona',
  'porini',
  'porikkha',
  'deri',
  'berocchi',
  'ashchi',
  'aschi',
  'bondhu',
  'bondhur',
  'frij',
  'kheya',
  'kheini',
  'khaini',
  'diini',
  'daini',
  'korini',
  'jaini',
  'uthini',
  'shunini',
  'bason',
  'bhul',
  'chuti',
  'bunk',
  'bhar',
  'tiffin',
  'cha',
  'aaj',
  'kal',
  'raat',
  'dupur',
  'sokal',
  'sokale',
  'baje',
  'ghonta',
  'baar',
  'bar',
  'pore',
  'korechi',
  'korechilam',
  'dekhechi',
  'dekhlam',
  'bose',
];

const NEGATION_TOKENS = [
  'not',
  'no',
  'never',
  'without',
  "didn't",
  'did not',
  "don't",
  'do not',
  "doesn't",
  'does not',
  "wasn't",
  'was not',
  "weren't",
  'were not',
  "couldn't",
  'could not',
  "can't",
  'cannot',
  "haven't",
  'have not',
  "hasn't",
  'has not',
  "won't",
  'will not',
  'failed to',
  'refused to',
  'forgot to',
  'avoided',
  'korini',
  'korni',
  'khaini',
  'kheini',
  'diini',
  'dini',
  'jaini',
  'porini',
  'uthini',
  'shunini',
  'dekhini',
  'pathaini',
  'na',
  'ni',
  'nei',
  'করিনি',
  'করি নি',
  'খাইনি',
  'খাই নি',
  'দিইনি',
  'দিই নি',
  'যাইনি',
  'যাই নি',
  'পড়িনি',
  'পড়িনি',
  'উঠিনি',
  'শুনিনি',
  'দেখিনি',
  'হয়নি',
  'হয়নি',
  'পারিনি',
  'ভুলে গেছি',
  'ভুলে গিয়েছি',
  'না',
  'নেই',
];

const CATEGORY_RULES: CategoryRuleSet[] = [
  {
    categoryId: 'fridge-staring',
    priority: 13,
    rules: [
      { term: 'opened the fridge', weight: 5 },
      { term: 'open the fridge', weight: 5 },
      { term: 'opening the fridge', weight: 4.5 },
      { term: 'stared at the fridge', weight: 5 },
      { term: 'staring at the fridge', weight: 5 },
      { term: 'expecting new food', weight: 4.5 },
      { term: 'check the fridge', weight: 4 },
      { term: 'checking the fridge', weight: 4 },
      { term: 'fridge', weight: 3.5 },
      { term: 'refrigerator', weight: 3.5 },
      { term: 'frij', weight: 3.5 },
      { term: 'fridge khule', weight: 4.5 },
      { term: 'frij khule', weight: 4.5 },
      { term: 'ফ্রিজ খুলে', weight: 5, isBengali: true },
      { term: 'ফ্রিজের দিকে', weight: 4.5, isBengali: true },
      { term: 'ফ্রিজ', weight: 3.5, isBengali: true },
      { term: 'নতুন খাবার', weight: 2.5, isBengali: true, isContextOnly: true },
    ],
  },
  {
    categoryId: 'alarm-negligence',
    priority: 12,
    rules: [
      { term: 'ignored my alarm', weight: 5.5 },
      { term: 'ignored alarm', weight: 5 },
      { term: 'ignore my alarm', weight: 5 },
      { term: 'snoozed my alarm', weight: 5.5 },
      { term: 'snooze', weight: 4.5 },
      { term: 'snoozed', weight: 4.5 },
      { term: 'snoozing', weight: 4.5 },
      { term: 'turned off my alarm', weight: 5 },
      { term: 'switched off alarm', weight: 5 },
      { term: 'set my alarm', weight: 4, negationMode: 'crimeWhenNegated' },
      { term: 'set alarm', weight: 4, negationMode: 'crimeWhenNegated' },
      { term: 'forgot to set alarm', weight: 5 },
      { term: 'alarm off', weight: 4.5 },
      { term: 'alarm bondho', weight: 5 },
      { term: 'alarm bajlo', weight: 4 },
      { term: 'alarm', weight: 3.8 },
      { term: 'alarms', weight: 3.8 },
      { term: 'ignored alarms', weight: 5 },
      { term: 'ringtone', weight: 2.2, isContextOnly: true },
      { term: 'অ্যালার্ম বন্ধ', weight: 5.5, isBengali: true },
      { term: 'অ্যালার্ম', weight: 4, isBengali: true },
      { term: 'স্নুজ', weight: 4.5, isBengali: true },
      { term: 'এলার্ম', weight: 4, isBengali: true },
    ],
  },
  {
    categoryId: 'sleep-negligence',
    priority: 11,
    rules: [
      { term: 'slept until', weight: 5 },
      { term: 'slept till', weight: 5 },
      { term: 'slept through', weight: 5 },
      { term: 'fell asleep', weight: 4.5 },
      { term: 'overslept', weight: 5.5 },
      { term: 'oversleep', weight: 5 },
      { term: 'oversleeping', weight: 5 },
      { term: 'took a nap', weight: 3.5 },
      { term: 'afternoon nap', weight: 4 },
      { term: 'slept in', weight: 4.5 },
      { term: 'sleep all day', weight: 5 },
      { term: 'woke up late', weight: 4.8 },
      { term: 'wake up late', weight: 4.5 },
      { term: 'wake up on time', weight: 4, negationMode: 'crimeWhenNegated' },
      { term: 'wake up', weight: 2.6, negationMode: 'crimeWhenNegated' },
      { term: 'sleeping', weight: 3.2 },
      { term: 'slept', weight: 3.5 },
      { term: 'sleep', weight: 2.8 },
      { term: 'nap', weight: 2.8 },
      { term: 'ghumiye', weight: 4 },
      { term: 'ghumiyechilam', weight: 4.5 },
      { term: 'ghum', weight: 3.5 },
      { term: 'uthini', weight: 3.5 },
      { term: 'dupur obdi ghum', weight: 5 },
      { term: 'ঘুমিয়ে পড়েছি', weight: 5, isBengali: true },
      { term: 'ঘুমিয়ে পড়েছি', weight: 5, isBengali: true },
      { term: 'ঘুমিয়েছিলাম', weight: 4.5, isBengali: true },
      { term: 'ঘুমিয়েছিলাম', weight: 4.5, isBengali: true },
      { term: 'ঘুমিয়ে', weight: 3.8, isBengali: true },
      { term: 'ঘুমিয়ে', weight: 3.8, isBengali: true },
      { term: 'ঘুমাই', weight: 3.5, isBengali: true },
      { term: 'ঘুমাচ্ছি', weight: 3.5, isBengali: true },
      { term: 'ঘুম', weight: 3.2, isBengali: true },
      { term: 'উঠিনি', weight: 3.5, isBengali: true },
      { term: 'দেরিতে উঠেছি', weight: 4.8, isBengali: true },
      { term: 'pillow', weight: 1.5, isContextOnly: true },
      { term: 'blanket', weight: 1.5, isContextOnly: true },
      { term: 'bed', weight: 1.2, isContextOnly: true },
      { term: 'noon', weight: 0.8, isContextOnly: true },
      { term: 'morning', weight: 0.6, isContextOnly: true },
    ],
  },
  {
    categoryId: 'cha-addiction',
    priority: 10,
    rules: [
      { term: 'cups of cha', weight: 5.5 },
      { term: 'cups of tea', weight: 5.5 },
      { term: 'cup of tea', weight: 4 },
      { term: 'cup of cha', weight: 4 },
      { term: 'drank cha', weight: 4.5 },
      { term: 'drank tea', weight: 4.5 },
      { term: 'drinking tea', weight: 4 },
      { term: 'drinking cha', weight: 4 },
      { term: 'cha addiction', weight: 5 },
      { term: 'bhar cha', weight: 5 },
      { term: 'marie biscuit', weight: 3.2 },
      { term: 'dunked biscuit', weight: 3.5 },
      { term: 'cha', weight: 3.5 },
      { term: 'chai', weight: 3.5 },
      { term: 'tea', weight: 3.2 },
      { term: 'bhar', weight: 2.8 },
      { term: 'adda', weight: 1.8, isContextOnly: true },
      { term: 'cup', weight: 0.9, isContextOnly: true },
      { term: 'cups', weight: 0.9, isContextOnly: true },
      { term: 'কাপ চা', weight: 5, isBengali: true },
      { term: 'ভাঁড় চা', weight: 5, isBengali: true },
      { term: 'ভাঁড় চা', weight: 5, isBengali: true },
      { term: 'চা খেয়েছি', weight: 4.8, isBengali: true },
      { term: 'চা খেয়েছি', weight: 4.8, isBengali: true },
      { term: 'চা খেয়েছিলাম', weight: 4.8, isBengali: true },
      { term: 'চা খেয়েছিলাম', weight: 4.8, isBengali: true },
      { term: 'চা খাই', weight: 4, isBengali: true },
      { term: 'চা পান', weight: 4.5, isBengali: true },
      { term: 'চা', weight: 3.4, isBengali: true },
      { term: 'বিস্কুট', weight: 2, isBengali: true, isContextOnly: true },
    ],
  },
  {
    categoryId: 'food-offence',
    priority: 9,
    rules: [
      { term: "ate my friend's food", weight: 6 },
      { term: 'without asking', weight: 2.6, isContextOnly: true },
      { term: 'stole food', weight: 5.5 },
      { term: 'stolen food', weight: 5 },
      { term: 'ate the last', weight: 5 },
      { term: 'finished the', weight: 2.2, isContextOnly: true },
      { term: 'biryani', weight: 4.2 },
      { term: 'biriyani', weight: 4.2 },
      { term: 'momo', weight: 3.5 },
      { term: 'momos', weight: 3.5 },
      { term: 'maggi', weight: 3.5 },
      { term: 'noodles', weight: 3 },
      { term: 'rosogolla', weight: 3.8 },
      { term: 'rasgulla', weight: 3.8 },
      { term: 'mishti', weight: 3.5 },
      { term: 'sweets', weight: 2.8 },
      { term: 'phuchka', weight: 3.6 },
      { term: 'fuchka', weight: 3.6 },
      { term: 'cake', weight: 3.2 },
      { term: 'chocolate', weight: 3.2 },
      { term: 'chips', weight: 3 },
      { term: 'pizza', weight: 3.2 },
      { term: 'burger', weight: 3.2 },
      { term: 'snack', weight: 3 },
      { term: 'snacks', weight: 3 },
      { term: 'tiffin', weight: 3.8 },
      { term: 'lunch', weight: 1.8, isContextOnly: true },
      { term: 'dinner', weight: 1.8, isContextOnly: true },
      { term: 'food', weight: 2.8 },
      { term: 'eat', weight: 2.5 },
      { term: 'ate', weight: 3 },
      { term: 'eating', weight: 2.5 },
      { term: 'eaten', weight: 2.8 },
      { term: 'devoured', weight: 3.5 },
      { term: 'swallowed', weight: 2.8 },
      { term: 'bite', weight: 2.2 },
      { term: 'hungry', weight: 1.4, isContextOnly: true },
      { term: 'kheye', weight: 3.5 },
      { term: 'kheyechi', weight: 3.8 },
      { term: 'kheyechilam', weight: 4 },
      { term: 'khabar', weight: 3.2 },
      { term: 'aloo', weight: 2.2, isContextOnly: true },
      { term: 'বিরিয়ানি', weight: 4.5, isBengali: true },
      { term: 'বিরিয়ানি', weight: 4.5, isBengali: true },
      { term: 'খাবার', weight: 3.4, isBengali: true },
      { term: 'টিফিন', weight: 4, isBengali: true },
      { term: 'মিষ্টি', weight: 3.5, isBengali: true },
      { term: 'রসগোল্লা', weight: 3.8, isBengali: true },
      { term: 'ম্যাগি', weight: 3.5, isBengali: true },
      { term: 'মোমো', weight: 3.5, isBengali: true },
      { term: 'ফুচকা', weight: 3.5, isBengali: true },
      { term: 'চকোলেট', weight: 3.2, isBengali: true },
      { term: 'কেক', weight: 3.2, isBengali: true },
      { term: 'খেয়ে নিয়েছি', weight: 4.2, isBengali: true },
      { term: 'খেয়ে নিয়েছি', weight: 4.2, isBengali: true },
      { term: 'খেয়ে ফেলেছি', weight: 4.2, isBengali: true },
      { term: 'খেয়ে ফেলেছি', weight: 4.2, isBengali: true },
      { term: 'খেয়েছি', weight: 3.2, isBengali: true },
      { term: 'খেয়েছি', weight: 3.2, isBengali: true },
      { term: 'চুরি করে খেয়ে', weight: 5, isBengali: true },
      { term: 'চুরি করে খেয়ে', weight: 5, isBengali: true },
      { term: 'না বলে খেয়ে', weight: 5, isBengali: true },
      { term: 'না বলে খেয়ে', weight: 5, isBengali: true },
    ],
  },
  {
    categoryId: 'attendance-offence',
    priority: 9,
    rules: [
      { term: 'bunked class', weight: 5.5 },
      { term: 'bunked my class', weight: 5.5 },
      { term: 'skipped class', weight: 5.5 },
      { term: 'skipped my class', weight: 5.5 },
      { term: 'skipped lecture', weight: 5.5 },
      { term: 'missed class', weight: 5.2 },
      { term: 'missed my class', weight: 5.2 },
      { term: 'missed lecture', weight: 5 },
      { term: 'missed college', weight: 4.8 },
      { term: 'proxy attendance', weight: 6 },
      { term: 'fake proxy', weight: 5.5 },
      { term: 'give proxy', weight: 5 },
      { term: 'attend class', weight: 4.2, negationMode: 'crimeWhenNegated' },
      { term: 'attend the class', weight: 4.2, negationMode: 'crimeWhenNegated' },
      { term: 'go to class', weight: 4, negationMode: 'crimeWhenNegated' },
      { term: 'go to college', weight: 3.8, negationMode: 'crimeWhenNegated' },
      { term: 'attendance', weight: 3.8 },
      { term: 'roll call', weight: 4 },
      { term: 'bunked', weight: 4.8 },
      { term: 'bunk', weight: 4.5 },
      { term: 'absent', weight: 3.4 },
      { term: 'class', weight: 1.5, isContextOnly: true },
      { term: 'lecture', weight: 1.5, isContextOnly: true },
      { term: 'ক্লাস বাঙ্ক', weight: 5.5, isBengali: true },
      { term: 'ক্লাস মিস', weight: 5, isBengali: true },
      { term: 'ক্লাসে যাইনি', weight: 5.5, isBengali: true },
      { term: 'কলেজে যাইনি', weight: 5, isBengali: true },
      { term: 'ক্লাস করিনি', weight: 5, isBengali: true },
      { term: 'প্রক্সি', weight: 5, isBengali: true },
      { term: 'অ্যাটেনডেন্স', weight: 4, isBengali: true },
      { term: 'হাজিরা', weight: 3.8, isBengali: true },
    ],
  },
  {
    categoryId: 'academic-negligence',
    priority: 8,
    rules: [
      { term: 'one day before the exam', weight: 6 },
      { term: 'night before the exam', weight: 6 },
      { term: 'day before exam', weight: 5.5 },
      { term: 'started studying', weight: 4.5 },
      { term: 'study for the exam', weight: 5.8, negationMode: 'crimeWhenNegated' },
      { term: 'study for exam', weight: 5.8, negationMode: 'crimeWhenNegated' },
      { term: 'study before', weight: 6.2, negationMode: 'crimeWhenNegated' },
      { term: 'submit assignment', weight: 4.5, negationMode: 'crimeWhenNegated' },
      { term: 'do my homework', weight: 4.2, negationMode: 'crimeWhenNegated' },
      { term: 'exam', weight: 3.8 },
      { term: 'exams', weight: 3.8 },
      { term: 'syllabus', weight: 4 },
      { term: 'assignment', weight: 3.8 },
      { term: 'homework', weight: 3.8 },
      { term: 'studying', weight: 3.2 },
      { term: 'studied', weight: 3 },
      { term: 'study', weight: 2.8, negationMode: 'crimeWhenNegated' },
      { term: 'textbook', weight: 2.5 },
      { term: 'notes', weight: 2, isContextOnly: true },
      { term: 'pdf', weight: 1.6, isContextOnly: true },
      { term: 'semester', weight: 2.2, isContextOnly: true },
      { term: 'porashona', weight: 4.2 },
      { term: 'porikkha', weight: 4.2 },
      { term: 'porini', weight: 4 },
      { term: 'পরীক্ষার আগের দিন', weight: 6, isBengali: true },
      { term: 'পরীক্ষার আগের রাতে', weight: 6, isBengali: true },
      { term: 'পড়াশোনা করিনি', weight: 5.5, isBengali: true },
      { term: 'পড়াশোনা করিনি', weight: 5.5, isBengali: true },
      { term: 'পড়াশোনা', weight: 4, isBengali: true },
      { term: 'পড়াশোনা', weight: 4, isBengali: true },
      { term: 'পরীক্ষা', weight: 3.8, isBengali: true },
      { term: 'সিলেবাস', weight: 4, isBengali: true },
      { term: 'অ্যাসাইনমেন্ট', weight: 4, isBengali: true },
      { term: 'নোটস', weight: 2.2, isBengali: true, isContextOnly: true },
    ],
  },
  {
    categoryId: 'social-negligence',
    priority: 10,
    rules: [
      { term: 'left on seen', weight: 6 },
      { term: 'on seen', weight: 5.8 },
      { term: 'on read', weight: 5.8 },
      { term: 'seen for', weight: 5 },
      { term: 'ghosted', weight: 5.2 },
      { term: 'ghosting', weight: 5 },
      { term: 'ignored my friend', weight: 5 },
      { term: 'ignored his call', weight: 5 },
      { term: 'ignored her call', weight: 5 },
      { term: 'ignored the call', weight: 4.8 },
      { term: 'ignored message', weight: 5 },
      { term: 'ignored messages', weight: 5 },
      { term: 'cancelled plan', weight: 4.5 },
      { term: 'canceled plan', weight: 4.5 },
      { term: 'cancelled plans', weight: 4.5 },
      { term: 'forgot birthday', weight: 5 },
      { term: 'reply', weight: 3.8, negationMode: 'crimeWhenNegated' },
      { term: 'replied', weight: 3.4, negationMode: 'crimeWhenNegated' },
      { term: 'respond', weight: 3.4, negationMode: 'crimeWhenNegated' },
      { term: 'call back', weight: 4, negationMode: 'crimeWhenNegated' },
      { term: 'pick up the call', weight: 4.5, negationMode: 'crimeWhenNegated' },
      { term: 'answer the call', weight: 4.2, negationMode: 'crimeWhenNegated' },
      { term: 'reply diini', weight: 5.5 },
      { term: 'reply dini', weight: 5.5 },
      { term: 'seen kore', weight: 5.5 },
      { term: 'seen করে', weight: 5.5, isBengali: true },
      { term: 'সিন করে', weight: 5.5, isBengali: true },
      { term: 'রিপ্লাই দিইনি', weight: 5.8, isBengali: true },
      { term: 'উত্তর দিইনি', weight: 5.2, isBengali: true },
      { term: 'ফোন ধরিনি', weight: 5.2, isBengali: true },
      { term: 'কল ধরিনি', weight: 5.2, isBengali: true },
      { term: 'প্ল্যান ক্যানসেল', weight: 4.5, isBengali: true },
      { term: 'মেসেজ', weight: 2, isBengali: true, isContextOnly: true },
      { term: 'রিপ্লাই', weight: 2.5, isBengali: true, negationMode: 'crimeWhenNegated' },
      { term: 'seen', weight: 3.6 },
    ],
  },
  {
    categoryId: 'digital-addiction',
    priority: 8,
    rules: [
      { term: 'doomscroll', weight: 5.5 },
      { term: 'doomscrolling', weight: 5.5 },
      { term: 'scrolled reels', weight: 5.5 },
      { term: 'scrolling reels', weight: 5.5 },
      { term: 'watching reels', weight: 5 },
      { term: 'watched reels', weight: 5 },
      { term: 'instagram reels', weight: 5 },
      { term: 'youtube shorts', weight: 5 },
      { term: 'reels', weight: 4.2 },
      { term: 'reel', weight: 4 },
      { term: 'shorts', weight: 3.6 },
      { term: 'scroll', weight: 3.5 },
      { term: 'scrolled', weight: 3.8 },
      { term: 'scrolling', weight: 3.8 },
      { term: 'instagram', weight: 3.6 },
      { term: 'social media', weight: 4 },
      { term: 'screen time', weight: 4.2 },
      { term: 'using my phone', weight: 3.5 },
      { term: 'on my phone', weight: 3.2 },
      { term: 'phone', weight: 2.2 },
      { term: 'youtube', weight: 2.8 },
      { term: 'gaming', weight: 3.2 },
      { term: 'video game', weight: 3.4 },
      { term: 'video games', weight: 3.4 },
      { term: 'রিল দেখেছি', weight: 5.2, isBengali: true },
      { term: 'রিল দেখতে', weight: 5, isBengali: true },
      { term: 'রিল', weight: 4, isBengali: true },
      { term: 'স্ক্রল', weight: 4.2, isBengali: true },
      { term: 'ফোন ঘাঁটছি', weight: 4.8, isBengali: true },
      { term: 'ফোন ঘেঁটেছি', weight: 4.8, isBengali: true },
      { term: 'ইনস্টাগ্রাম', weight: 3.8, isBengali: true },
      { term: 'সোশ্যাল মিডিয়া', weight: 4, isBengali: true },
      { term: 'সোশ্যাল মিডিয়া', weight: 4, isBengali: true },
      { term: 'গেম খেলেছি', weight: 3.6, isBengali: true },
      { term: 'ফোন', weight: 1.8, isBengali: true, isContextOnly: true },
    ],
  },
  {
    categoryId: 'entertainment-offence',
    priority: 9,
    rules: [
      { term: 'binge watched', weight: 5.5 },
      { term: 'binge-watched', weight: 5.5 },
      { term: 'binge watching', weight: 5.5 },
      { term: 'binge-watching', weight: 5.5 },
      { term: 'one last episode', weight: 5.5 },
      { term: 'whole season', weight: 5 },
      { term: 'entire season', weight: 5 },
      { term: 'web series', weight: 4.8 },
      { term: 'netflix', weight: 4.2 },
      { term: 'anime', weight: 3.8 },
      { term: 'episode', weight: 3.5 },
      { term: 'episodes', weight: 3.5 },
      { term: 'movie', weight: 3.4 },
      { term: 'movies', weight: 3.4 },
      { term: 'cinema', weight: 3.5 },
      { term: 'series', weight: 3 },
      { term: 'match', weight: 2.2, isContextOnly: true },
      { term: 'ওয়েব সিরিজ', weight: 5, isBengali: true },
      { term: 'ওয়েব সিরিজ', weight: 5, isBengali: true },
      { term: 'সিনেমা দেখেছি', weight: 4.5, isBengali: true },
      { term: 'সিনেমা', weight: 3.8, isBengali: true },
      { term: 'এপিসোড', weight: 3.8, isBengali: true },
      { term: 'সিরিজ', weight: 3.4, isBengali: true },
      { term: 'মুভি', weight: 3.6, isBengali: true },
      { term: 'নেটফ্লিক্স', weight: 4.2, isBengali: true },
    ],
  },
  {
    categoryId: 'time-management',
    priority: 8,
    rules: [
      { term: "i'm coming", weight: 5 },
      { term: 'im coming', weight: 5 },
      { term: 'on the way', weight: 4.8 },
      { term: '5 minutes away', weight: 5.5 },
      { term: 'five minutes away', weight: 5.5 },
      { term: '5 mins away', weight: 5.5 },
      { term: 'almost there', weight: 4.5 },
      { term: 'arrived an hour late', weight: 5.8 },
      { term: 'arrived late', weight: 5 },
      { term: 'reached late', weight: 5 },
      { term: 'running late', weight: 4.5 },
      { term: 'hour late', weight: 4.5 },
      { term: 'always late', weight: 4.5 },
      { term: 'made everyone wait', weight: 4.8 },
      { term: 'came late', weight: 4.8 },
      { term: 'late', weight: 2.6 },
      { term: 'berocchi', weight: 4.5 },
      { term: 'ashchi', weight: 3.5 },
      { term: 'aschi', weight: 3.5 },
      { term: 'deri', weight: 4.2 },
      { term: 'দেরি করে', weight: 4.8, isBengali: true },
      { term: 'দেরি', weight: 4, isBengali: true },
      { term: 'আসছি বলে', weight: 5, isBengali: true },
      { term: 'বেরোচ্ছি বলে', weight: 5, isBengali: true },
      { term: 'পাঁচ মিনিট', weight: 3.5, isBengali: true, isContextOnly: true },
      { term: 'এক ঘণ্টা পর', weight: 4, isBengali: true },
    ],
  },
  {
    categoryId: 'household-offence',
    priority: 8,
    rules: [
      { term: 'wash the dishes', weight: 5, negationMode: 'crimeWhenNegated' },
      { term: 'wash dishes', weight: 5, negationMode: 'crimeWhenNegated' },
      { term: 'clean my room', weight: 5, negationMode: 'crimeWhenNegated' },
      { term: 'clean the room', weight: 5, negationMode: 'crimeWhenNegated' },
      { term: 'fold my clothes', weight: 4.8, negationMode: 'crimeWhenNegated' },
      { term: 'buy groceries', weight: 4.5, negationMode: 'crimeWhenNegated' },
      { term: 'forgot to buy', weight: 4.5 },
      { term: 'left wet towel', weight: 5 },
      { term: 'wet towel', weight: 4.5 },
      { term: 'piled', weight: 2.8, isContextOnly: true },
      { term: 'shirts on my bedroom chair', weight: 5.5 },
      { term: 'clothes on the chair', weight: 5.5 },
      { term: 'clothes on chair', weight: 5 },
      { term: 'bedroom chair', weight: 4.5 },
      { term: 'dirty dishes', weight: 5 },
      { term: 'unwashed dishes', weight: 5 },
      { term: 'laundry', weight: 4 },
      { term: 'dishes', weight: 3.6 },
      { term: 'chore', weight: 3.8 },
      { term: 'chores', weight: 3.8 },
      { term: 'messy room', weight: 4.5 },
      { term: 'water bottles', weight: 3.8 },
      { term: 'water bottle', weight: 3.5 },
      { term: 'bason', weight: 4 },
      { term: 'ghor gochano', weight: 4.8 },
      { term: 'bazaar', weight: 2.8 },
      { term: 'বাসন মাজিনি', weight: 5.5, isBengali: true },
      { term: 'বাসন', weight: 3.8, isBengali: true },
      { term: 'ঘর গোছাইনি', weight: 5.5, isBengali: true },
      { term: 'জামাকাপড়', weight: 3.6, isBengali: true },
      { term: 'জামাকাপড়', weight: 3.6, isBengali: true },
      { term: 'চেয়ারে জামা', weight: 5, isBengali: true },
      { term: 'চেয়ারে জামা', weight: 5, isBengali: true },
      { term: 'ভিজে তোয়ালে', weight: 5, isBengali: true },
      { term: 'ভিজে তোয়ালে', weight: 5, isBengali: true },
      { term: 'বাজার আনিনি', weight: 5, isBengali: true },
      { term: 'জলের বোতল', weight: 4.2, isBengali: true },
    ],
  },
  {
    categoryId: 'procrastination',
    priority: 7,
    rules: [
      { term: 'start from monday', weight: 5.5 },
      { term: 'start on monday', weight: 5.5 },
      { term: 'do it tomorrow', weight: 4.8 },
      { term: 'do it later', weight: 4.5 },
      { term: 'put off', weight: 4.5 },
      { term: 'putting off', weight: 4.5 },
      { term: 'postponed', weight: 4.8 },
      { term: 'postpone', weight: 4.5 },
      { term: 'procrastinated', weight: 5.5 },
      { term: 'procrastinating', weight: 5.5 },
      { term: 'procrastination', weight: 5 },
      { term: 'skipped workout', weight: 4.8 },
      { term: 'skipped gym', weight: 4.8 },
      { term: 'go to the gym', weight: 4, negationMode: 'crimeWhenNegated' },
      { term: 'gym', weight: 3.2 },
      { term: 'workout', weight: 3 },
      { term: 'lazy', weight: 3.2 },
      { term: 'tomorrow', weight: 1.5, isContextOnly: true },
      { term: 'monday', weight: 1.5, isContextOnly: true },
      { term: 'sofa', weight: 2.2 },
      { term: 'couch', weight: 2.2 },
      { term: 'কাল থেকে', weight: 4.5, isBengali: true },
      { term: 'পরে করব', weight: 5, isBengali: true },
      { term: 'সোমবার থেকে', weight: 5.5, isBengali: true },
      { term: 'অলস', weight: 3.8, isBengali: true },
      { term: 'জিম যাইনি', weight: 5, isBengali: true },
      { term: 'গড়িমসি', weight: 5, isBengali: true },
      { term: 'গড়িমসি', weight: 5, isBengali: true },
    ],
  },
];

function normalizeInput(raw: string): string {
  let out = raw
    .trim()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ');
  for (const [bn, ascii] of Object.entries(BENGALI_DIGITS)) {
    out = out.replaceAll(bn, ascii);
  }
  return out;
}

function detectLanguageProfile(text: string): DetectedLanguageProfile {
  const hasBengali = /[\u0980-\u09FF]/.test(text);
  const hasLatin = /[A-Za-z]/.test(text);
  if (hasBengali && hasLatin) return 'mixed';
  if (hasBengali) return 'bengali';

  const lower = text.toLowerCase();
  const tokens = lower.split(/[^a-z]+/).filter(Boolean);
  const romanMatches = tokens.filter((t) => ROMANIZED_MARKERS.includes(t));
  if (romanMatches.length >= 2) return 'romanized-bengali';
  return 'english';
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findTermMatchIndex(
  clauseLower: string,
  term: string,
  isBengali?: boolean
): number {
  const t = term.toLowerCase();
  if (isBengali || /[\u0980-\u09FF]/.test(t)) {
    return clauseLower.indexOf(t);
  }
  const regex = new RegExp(`(?<![a-z0-9])${escapeRegex(t)}(?![a-z0-9])`, 'i');
  const m = regex.exec(clauseLower);
  return m ? m.index : -1;
}

function isClauseNegatedForMatch(
  clauseLower: string,
  matchIndex: number,
  matchedTerm: string
): boolean {
  const safeSanitize = (s: string) =>
    s
      .replace(/\bwithout\s+(?:asking|permission|telling|informing|warning)\b/gi, ' ')
      .replace(/না\s+বলে|অনুমতি\s+ছাড়া|অনুমতি\s+ছাড়া|জানানো\s+ছাড়া|জানানো\s+ছাড়া/g, ' ');

  const prefix = safeSanitize(clauseLower.slice(0, matchIndex)).trim();
  const afterTerm = clauseLower.slice(matchIndex + matchedTerm.length).trim();

  // Handle short trailing Bengali/Banglish negation directly after matched noun/verb
  // e.g. "পড়াশোনা করিনি", "ক্লাস করিনি", "reply diini", "sleep na"
  if (
    /^(?:not|never|ni|na|nei|korini|korni|khaini|kheini|diini|dini|jaini|porini|uthini|shunini|dekhini|pathaini|করিনি|করি\s+নি|খাইনি|খাই\s+নি|দিইনি|দিই\s+নি|যাইনি|যাই\s+নি|পড়িনি|পড়িনি|উঠিনি|শুনিনি|দেখিনি|মাজিনি|গোছাইনি|আনিনি|হয়নি|হয়নি|পারিনি|না)(?![a-z\u0980-\u09FF])/i.test(
      afterTerm
    )
  ) {
    return true;
  }

  for (const neg of NEGATION_TOKENS) {
    if (findTermMatchIndex(prefix, neg) >= 0) {
      return true;
    }
  }
  return false;
}

interface ClauseSegment {
  text: string;
  /** Weight multiplier — e.g. "instead of X" makes X background context rather than primary offence */
  weightMultiplier: number;
  isContrastBackground: boolean;
}

function splitIntoClauses(normalizedLower: string): ClauseSegment[] {
  // Handle "A instead of B" / "A rather than B" / "B এর বদলে A"
  const insteadEnglish = /\b(instead of|rather than)\b/i.exec(normalizedLower);
  if (insteadEnglish && insteadEnglish.index !== undefined) {
    const before = normalizedLower.slice(0, insteadEnglish.index).trim();
    const after = normalizedLower
      .slice(insteadEnglish.index + insteadEnglish[0].length)
      .trim();
    const segments: ClauseSegment[] = [];
    if (before) {
      segments.push({ text: before, weightMultiplier: 1.15, isContrastBackground: false });
    }
    if (after) {
      segments.push({ text: after, weightMultiplier: 0.45, isContrastBackground: true });
    }
    return segments;
  }

  const insteadBengali = /(এর বদলে|বদলে|না করে|বাদ দিয়ে|বাদ দিয়ে)/i.exec(normalizedLower);
  if (insteadBengali && insteadBengali.index !== undefined) {
    const before = normalizedLower.slice(0, insteadBengali.index).trim();
    const after = normalizedLower
      .slice(insteadBengali.index + insteadBengali[0].length)
      .trim();
    const segments: ClauseSegment[] = [];
    if (before) {
      segments.push({ text: before, weightMultiplier: 0.45, isContrastBackground: true });
    }
    if (after) {
      segments.push({ text: after, weightMultiplier: 1.15, isContrastBackground: false });
    }
    return segments;
  }

  // Split contrast conjunctions ("I didn't sleep late, I actually finished homework")
  const rawParts = normalizedLower
    .split(/\s*(?:,|;|\bbut\b|\bhowever\b|\balthough\b|\bthough\b|\byet\b|\bkintu\b|\btobuo\b|কিন্তু|তবুও|অথচ)\s*/i)
    .map((p) => p.trim())
    .filter(Boolean);

  if (rawParts.length === 0) {
    return [{ text: normalizedLower, weightMultiplier: 1, isContrastBackground: false }];
  }

  return rawParts.map((part, idx) => ({
    text: part,
    weightMultiplier: rawParts.length > 1 && idx === rawParts.length - 1 ? 1.1 : 1,
    isContrastBackground: false,
  }));
}

function extractQuantity(normalized: string): ExtractedQuantity | null {
  const unitPattern =
    '(cups?|bhars?|times?|hours?|hrs?|minutes?|mins?|days?|weeks?|months?|episodes?|chapters?|plates?|bites?|shirts?|pieces?|videos?|reels?|shorts?|কাপ|ভাঁড়|ভাঁড়|বার|ঘণ্টা|ঘন্টা|মিনিট|দিন|সপ্তাহ|পর্ব|চ্যাপ্টার|প্লেট|জামা|ভিডিও|রিল)';

  const digitMatch = new RegExp(`(\\d+)\\s*${unitPattern}`, 'i').exec(normalized);
  if (digitMatch) {
    return {
      value: Number(digitMatch[1]),
      unit: digitMatch[2].toLowerCase(),
      raw: digitMatch[0],
    };
  }

  const wordRegex = new RegExp(
    `(${Object.keys(WORD_NUMBERS).join('|')})\\s+${unitPattern}`,
    'i'
  );
  const wordMatch = wordRegex.exec(normalized);
  if (wordMatch) {
    const val = WORD_NUMBERS[wordMatch[1].toLowerCase()];
    if (val) {
      return {
        value: val,
        unit: wordMatch[2].toLowerCase(),
        raw: wordMatch[0],
      };
    }
  }

  return null;
}

function extractTarget(lower: string): string | null {
  const targets: { pattern: RegExp; label: string }[] = [
    { pattern: /(?<![a-z])(?:friend's|friends|friend|bondhur|bondhu)(?![a-z])|বন্ধুর|বন্ধু/i, label: 'friend' },
    { pattern: /(?<![a-z])(?:roommate's|roommate)(?![a-z])|রুমমেট/i, label: 'roommate' },
    { pattern: /(?<![a-z])(?:sister's|sister|didi|bon)(?![a-z])|দিদির|বোনের|দিদি|বোন/i, label: 'sister' },
    { pattern: /(?<![a-z])(?:brother's|brother|dada|bhai)(?![a-z])|দাদার|ভাইয়ের|ভাইয়ের|দাদা|ভাই/i, label: 'brother' },
    { pattern: /(?<![a-z])(?:mom's|mom|mother's|mother|maa|ma)(?![a-z])|মায়ের|মায়ের|মা/i, label: 'mother' },
    { pattern: /(?<![a-z])(?:dad's|dad|father's|father|baba)(?![a-z])|বাবার|বাবা/i, label: 'father' },
    { pattern: /(?<![a-z])(?:teacher's|teacher|professor|sir)(?![a-z])|স্যারের|স্যার|শিক্ষক/i, label: 'teacher' },
    { pattern: /(?<![a-z])(?:boss's|boss|manager)(?![a-z])|বসের|বস/i, label: 'boss' },
    { pattern: /(?<![a-z])(?:relatives|relative|family|pishi|kaku|mashi)(?![a-z])|পরিবার|আত্মীয়|আত্মীয়/i, label: 'family' },
    { pattern: /(?<![a-z])(?:neighbour|neighbor)(?![a-z])|প্রতিবেশী/i, label: 'neighbour' },
  ];

  for (const t of targets) {
    if (t.pattern.test(lower)) return t.label;
  }
  return null;
}

function extractObjectOrActivity(lower: string): string | null {
  const objects: { pattern: RegExp; label: string }[] = [
    { pattern: /(?<![a-z])(?:biryani|biriyani)(?![a-z])|বিরিয়ানি|বিরিয়ানি/i, label: 'biryani' },
    { pattern: /(?<![a-z])momos?(?![a-z])|মোমো/i, label: 'momo' },
    { pattern: /(?<![a-z])maggi(?![a-z])|ম্যাগি/i, label: 'maggi' },
    { pattern: /(?<![a-z])(?:rosogolla|rasgulla)(?![a-z])|রসগোল্লা/i, label: 'rosogolla' },
    { pattern: /(?<![a-z])(?:phuchka|fuchka)(?![a-z])|ফুচকা/i, label: 'phuchka' },
    { pattern: /(?<![a-z])chocolate(?![a-z])|চকোলেট/i, label: 'chocolate' },
    { pattern: /(?<![a-z])cake(?![a-z])|কেক/i, label: 'cake' },
    { pattern: /(?<![a-z])pizza(?![a-z])|পিৎজা/i, label: 'pizza' },
    { pattern: /(?<![a-z])tiffin(?![a-z])|টিফিন/i, label: 'tiffin' },
    { pattern: /(?<![a-z])(?:fridge|refrigerator|frij)(?![a-z])|ফ্রিজ/i, label: 'fridge' },
    { pattern: /(?<![a-z])alarm(?![a-z])|অ্যালার্ম|এলার্ম/i, label: 'alarm' },
    { pattern: /(?<![a-z])(?:cha|chai|tea)(?![a-z])|চা/i, label: 'cha' },
    { pattern: /(?<![a-z])reels?(?![a-z])|রিল/i, label: 'reels' },
    { pattern: /(?<![a-z])netflix(?![a-z])|নেটফ্লিক্স/i, label: 'Netflix' },
    { pattern: /(?<![a-z])(?:web series|সিরিজ)/i, label: 'web series' },
    { pattern: /(?<![a-z])(?:movie|cinema|মুভি|সিনেমা)(?![a-z])/i, label: 'movie' },
    { pattern: /(?<![a-z])(?:dishes|bason)(?![a-z])|বাসন/i, label: 'dishes' },
    { pattern: /(?<![a-z])(?:shirts?|clothes)(?![a-z])|জামাকাপড়|জামাকাপড়|জামা/i, label: 'clothes' },
    { pattern: /(?<![a-z])(?:exam|exams|porikkha)(?![a-z])|পরীক্ষা/i, label: 'exam' },
    { pattern: /(?<![a-z])assignment(?![a-z])|অ্যাসাইনমেন্ট/i, label: 'assignment' },
    { pattern: /(?<![a-z])(?:class|lecture)(?![a-z])|ক্লাস/i, label: 'class' },
    { pattern: /(?<![a-z])(?:gym|workout)(?![a-z])|জিম/i, label: 'workout' },
    { pattern: /(?<![a-z])(?:wet towel|ভিজে তোয়ালে|ভিজে তোয়ালে)/i, label: 'wet towel' },
    { pattern: /(?<![a-z])(?:water bottles?|জলের বোতল)/i, label: 'water bottle' },
    { pattern: /(?<![a-z])(?:socks?|মোজা)/i, label: 'socks' },
  ];

  for (const obj of objects) {
    if (obj.pattern.test(lower)) return obj.label;
  }
  return null;
}

function extractTimeReference(normalized: string): string | null {
  const match =
    /(?:until|till|before|at|after|past|for)\s+(?:(?:\d{1,2}(?::\d{2})?|one|two|three|four|five|six|seven|eight|nine|ten|an|a)\s*(?:am|pm|hrs?|hours?|mins?|minutes?|days?|weeks?|months?)|noon|midnight|morning|night|last night)|\b(?:one day before the exam|night before the exam|before noon|all day|all night)\b|(?:দুপুর\s*\d+\s*টা|রাত\s*\d+\s*টা|রাত\s*\d+\s*টে|সকাল\s*\d+\s*টা|পরীক্ষার আগের দিন|পরীক্ষার আগের রাতে|\d+\s*(?:ঘণ্টা|ঘন্টা|দিন|সপ্তাহ|মিনিট))/i.exec(
      normalized
    );
  return match ? match[0].trim() : null;
}

function extractContext(lower: string): string | null {
  const patterns: { pattern: RegExp; label: string }[] = [
    { pattern: /without asking|না বলে/i, label: 'without asking' },
    { pattern: /instead of studying|পড়াশোনার বদলে|পড়াশোনার বদলে/i, label: 'instead of studying' },
    { pattern: /instead of sleeping|ঘুমানোর বদলে/i, label: 'instead of sleeping' },
    { pattern: /instead of working|কাজের বদলে/i, label: 'instead of working' },
    { pattern: /while still in bed|বিছানায় শুয়ে|বিছানায় শুয়ে/i, label: 'while still in bed' },
    { pattern: /expecting new food|নতুন খাবারের আশায়|নতুন খাবারের আশায়/i, label: 'expecting new food' },
    { pattern: /on seen|on read|seen করে|সিন করে/i, label: 'leaving on seen' },
  ];
  for (const p of patterns) {
    if (p.pattern.test(lower)) return p.label;
  }
  return null;
}

function computeSeverity(params: {
  primaryCategoryId: CrimeCategoryId;
  confidence: number;
  quantity: ExtractedQuantity | null;
  secondaryCount: number;
}): CrimeSeverity {
  const { primaryCategoryId, quantity, secondaryCount } = params;
  let rank =
    STATUTE_REGISTRY[primaryCategoryId].defaultSeverity === 'MAJOR'
      ? 2
      : STATUTE_REGISTRY[primaryCategoryId].defaultSeverity === 'MODERATE'
      ? 1
      : 0;

  if (quantity && quantity.value >= 5) rank += 1;
  if (secondaryCount >= 1) rank += 1;

  if (rank >= 3) return 'LEGENDARY';
  if (rank === 2) return 'MAJOR';
  if (rank === 1) return 'MODERATE';
  return 'MINOR';
}

export function analyzeCrime(rawCrimeInput: string): CrimeAnalysisResult {
  const rawCrime = rawCrimeInput.trim();
  const normalizedCrime = normalizeInput(rawCrime);
  const lower = normalizedCrime.toLowerCase();
  const languageProfile = detectLanguageProfile(normalizedCrime);

  const clauses = splitIntoClauses(lower);
  const scoreMap = new Map<CrimeCategoryId, CategoryScoreBreakdown>();

  for (const statute of ALL_STATUTES) {
    scoreMap.set(statute.categoryId, {
      categoryId: statute.categoryId,
      score: 0,
      matchedEvidence: [],
      negatedEvidence: [],
    });
  }

  for (const ruleSet of CATEGORY_RULES) {
    const entry = scoreMap.get(ruleSet.categoryId)!;
    let hasPrimaryEvidence = false;

    for (const clause of clauses) {
      const matchedTermsInClause = new Set<string>();

      for (const rule of ruleSet.rules) {
        const idx = findTermMatchIndex(clause.text, rule.term, rule.isBengali);
        if (idx === -1) continue;
        // Avoid double-counting overlapping substrings within same clause
        if (
          Array.from(matchedTermsInClause).some(
            (existing) => existing.includes(rule.term) || rule.term.includes(existing)
          )
        ) {
          continue;
        }
        matchedTermsInClause.add(rule.term);

        const negated = isClauseNegatedForMatch(clause.text, idx, rule.term);
        const mult = clause.weightMultiplier;

        if (rule.negationMode === 'crimeWhenNegated') {
          if (negated) {
            entry.score += rule.weight * 1.2 * mult;
            entry.matchedEvidence.push(`not:${rule.term}`);
            if (!rule.isContextOnly) hasPrimaryEvidence = true;
          } else {
            // Positive form ("I studied", "I replied", "I attended class") is NOT this offence
            entry.negatedEvidence.push(rule.term);
          }
          continue;
        }

        if (negated) {
          // Strong negative evidence: mentioning an action you DIDN'T do must NOT convict you for it
          entry.score -= rule.weight * 1.1;
          entry.negatedEvidence.push(`negated:${rule.term}`);
          continue;
        }

        entry.score += rule.weight * mult;
        entry.matchedEvidence.push(rule.term);
        if (!rule.isContextOnly && !clause.isContrastBackground) {
          hasPrimaryEvidence = true;
        }
      }
    }

    // Context-only words (like "friend", "morning", "cup", "class") can never trigger a category alone
    if (!hasPrimaryEvidence && entry.score > 0) {
      entry.score = Math.min(entry.score, 1.4);
    }
  }

  const ranked = [...CATEGORY_RULES]
    .map((ruleSet) => ({
      priority: ruleSet.priority,
      breakdown: scoreMap.get(ruleSet.categoryId)!,
    }))
    .sort((a, b) => {
      const diff = b.breakdown.score - a.breakdown.score;
      if (Math.abs(diff) > 0.05) return diff;
      return b.priority - a.priority;
    });

  const best = ranked[0]?.breakdown;
  const isFallback = !best || best.score < CONFIDENCE_THRESHOLD;
  const primaryCategoryId: CrimeCategoryId = isFallback
    ? 'general-mischief'
    : best.categoryId;

  const secondaryCategoryIds: CrimeCategoryId[] = isFallback
    ? []
    : ranked
        .slice(1)
        .filter(
          (item) =>
            item.breakdown.score >= 2.8 &&
            item.breakdown.matchedEvidence.length > 0 &&
            STATUTE_REGISTRY[primaryCategoryId].relatedSections.includes(
              item.breakdown.categoryId
            )
        )
        .map((item) => item.breakdown.categoryId)
        .slice(0, 2);

  const confidence = isFallback
    ? Math.max(0.2, Math.min(0.45, (best?.score ?? 0) / 5))
    : Math.max(0.5, Math.min(0.99, best.score / 7.5));

  const wordsCount = normalizedCrime.split(/\s+/).filter(Boolean).length;
  const needsClarification =
    isFallback && (normalizedCrime.length < 6 || wordsCount < 2);

  const quantity = extractQuantity(normalizedCrime);
  const target = extractTarget(lower);
  const objectOrActivity = extractObjectOrActivity(lower);
  const timeReference = extractTimeReference(normalizedCrime);
  const context = extractContext(lower);
  const severity = computeSeverity({
    primaryCategoryId,
    confidence,
    quantity,
    secondaryCount: secondaryCategoryIds.length,
  });

  const mainAction =
    rawCrime.length > 0
      ? rawCrime.length > 72
        ? `${rawCrime.slice(0, 69)}...`
        : rawCrime
      : 'committed suspiciously ordinary behaviour';

  return {
    rawCrime,
    normalizedCrime,
    primaryCategoryId,
    secondaryCategoryIds,
    confidence: Number(confidence.toFixed(2)),
    isFallback,
    needsClarification,
    languageProfile,
    details: {
      mainAction,
      subject: 'defendant',
      target,
      objectOrActivity,
      quantity,
      timeReference,
      context,
      severity,
    },
    scores: ranked.map((r) => r.breakdown),
  };
}
