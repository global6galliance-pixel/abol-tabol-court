import { DialogueLineTemplate } from './dialogueTypes';

export const RECORDED_COURT_ENTRY_DIALOGUE = {
  announcer: [
    { id: 'recorded-A01', text: "শুনুন! শুনুন! শুনুন! মহামান্য মহারাজের রাজকীয় আদালত এখন বসতে চলেছে! সকলে সাবধান!", emotion: 'announcing', voiceAssetId: 'announcer/A01' },
    { id: 'recorded-A02', text: "রাজ্যের সর্বশ্রেষ্ঠ বিচারক, ন্যায়বিচারের মূর্ত প্রতীক, মহামান্য বিচারপতি মহারাজ আসছেন! সকলে সম্মান প্রদর্শন করুন!", emotion: 'excited', voiceAssetId: 'announcer/A02' },
  ],
  judge: [
    { id: 'recorded-J01', text: "আদালতে শৃঙ্খলা বজায় রাখুন! এই মহামান্য আদালতে যা কিছু বলা হবে, তা অত্যন্ত গুরুত্ব সহকারে বিবেচনা করা হবে!", emotion: 'angry', voiceAssetId: 'judge/J01' },
    { id: 'recorded-J02', text: "ওই যে অভিযুক্ত! সামনে আসুন! আদালত কি আপনাকে আলাদা করে আমন্ত্রণ জানাবে নাকি?", emotion: 'angry', voiceAssetId: 'judge/J02' },
  ],
  bailiff: [
    { id: 'recorded-B01', text: "আদালত বসতে চলেছে! সবাই চুপচাপ নিজের নিজের জায়গায় দাঁড়ান!", emotion: 'alert', voiceAssetId: 'bailiff/B01' },
    { id: 'recorded-B02', text: "অভিযুক্তকে কাঠগড়ায় হাজির করা হোক!", emotion: 'alert', voiceAssetId: 'bailiff/B02' },
  ],
  defendant: [
    { id: 'recorded-D01', text: "মহামান্য... আমি কি একটু কিছু বলতে পারি?", emotion: 'nervous', voiceAssetId: 'defendant/D01' },
  ],
} satisfies Record<string, DialogueLineTemplate[]>;

// Exact, pre-recorded lines assigned to the later trial stages.
export const RECORDED_ANNOUNCEMENT_DIALOGUE = {
  announcer: [
    { id: 'recorded-A03', text: "আজকের এই বিশেষ আদালতে এক অতি গুরুতর... না না, অত্যন্ত অদ্ভুত মামলার শুনানি শুরু হতে চলেছে!", emotion: 'announcing', voiceAssetId: 'announcer/A03' },
    { id: 'recorded-A04', text: "এবার কাঠগড়ায় হাজির করা হচ্ছে আজকের অভিযুক্তকে! দেখা যাক, তাঁর কীর্তিকলাপের রহস্য কতটা গভীর!", emotion: 'announcing', voiceAssetId: 'announcer/A04' },
    { id: 'recorded-A05', text: "মহামান্য আদালত অভিযুক্তের বিরুদ্ধে একাধিক অদ্ভুত অভিযোগ পেশ করতে চলেছে! সকলে মনোযোগ দিন!", emotion: 'announcing', voiceAssetId: 'announcer/A05' },
  ],
  judge: [
    { id: 'recorded-J03', text: "বেশ! এবার নিজের মুখে বলুন তো, ঠিক কী কাণ্ড ঘটিয়েছেন আপনি?", emotion: 'suspicious', voiceAssetId: 'judge/J03' },
    { id: 'recorded-J04', text: "এক মিনিট! এক মিনিট! আপনি সত্যিই এই কাজ করেছেন? নিজের কানকেও যেন বিশ্বাস করতে পারছি না!", emotion: 'shocked', voiceAssetId: 'judge/J04' },
    { id: 'recorded-J05', text: "বাহ! অসাধারণ! এমন কাণ্ড তো এই আদালতেও রোজ রোজ দেখা যায় না!", emotion: 'amused', voiceAssetId: 'judge/J05' },
  ],
  defendant: [
    { id: 'recorded-D02', text: "আসলে ব্যাপারটা ঠিক যেমন দেখাচ্ছে, তেমনটা কিন্তু নয়!", emotion: 'nervous', voiceAssetId: 'defendant/D02' },
    { id: 'recorded-D03', text: "না না! আমি ইচ্ছে করে কিছু করিনি! সবটাই ভুল বোঝাবুঝি!", emotion: 'pleading', voiceAssetId: 'defendant/D03' },
    { id: 'recorded-D04', text: "আমি ভেবেছিলাম এতে আর এমন কী হবে! এত বড় ব্যাপার হয়ে যাবে বুঝতেই পারিনি!", emotion: 'shocked', voiceAssetId: 'defendant/D04' },
  ],
  bailiff: [
    { id: 'recorded-B03', text: "আদালতের মধ্যে এত হইচই কেন? এটা কোনও পাড়ার আড্ডা নয়!", emotion: 'angry', voiceAssetId: 'bailiff/B03' },
    { id: 'recorded-B04', text: "বেশি চালাকি করবেন না! সবকিছু কিন্তু আদালতের নজরে রয়েছে!", emotion: 'suspicious', voiceAssetId: 'bailiff/B04' },
  ],
} satisfies Record<string, DialogueLineTemplate[]>;

export const RECORDED_DEFENCE_DIALOGUE = {
  announcer: [{ id: 'recorded-A06', text: "এবার অভিযুক্ত নিজের সাফাই পেশ করার সুযোগ পাবেন! তবে মনে রাখবেন, অজুহাত আর যুক্তি এক জিনিস নয়!", emotion: 'announcing', voiceAssetId: 'announcer/A06' }],
  defendant: [{ id: 'recorded-D06', text: "মহামান্য, শেষবারের মতো বলছি... আমাকে একটা সুযোগ দিন! আমি আর এমন করব না!", emotion: 'pleading', voiceAssetId: 'defendant/D06' }],
  bailiff: [{ id: 'recorded-B05', text: "একটু দাঁড়ান! এমন অজুহাতও যে কেউ দিতে পারে, সেটা আজ প্রথম দেখলাম!", emotion: 'confused', voiceAssetId: 'bailiff/B05' }],
  judge: [
    { id: 'recorded-J06', text: "আপনার বক্তব্য শোনা গেল। কিন্তু মনে রাখবেন, এই আদালতে অজুহাতের চেয়ে যুক্তির দাম অনেক বেশি!", emotion: 'suspicious', voiceAssetId: 'judge/J06' },
    { id: 'recorded-J07', text: "এ কী শুনছি আমি! এমন অদ্ভুত যুক্তি নিয়ে আপনি আদালতে হাজির হয়েছেন?", emotion: 'shocked', voiceAssetId: 'judge/J07' },
    { id: 'recorded-J08', text: "সাবধান! আদালতের ধৈর্যেরও একটা সীমা আছে। এবার সোজাসুজি উত্তর দিন!", emotion: 'angry', voiceAssetId: 'judge/J08' },
  ],
} satisfies Record<string, DialogueLineTemplate[]>;

export const RECORDED_CHARGE_REACTION_DIALOGUE: Record<string, DialogueLineTemplate[]> = {
  defendant: [{ id: 'recorded-D05', text: "তিন তিনটে অভিযোগ! মহামান্য, আমি কি একাই আজকের সব সমস্যার কারণ?", emotion: 'shocked', voiceAssetId: 'defendant/D05' }],
  bailiff: RECORDED_ANNOUNCEMENT_DIALOGUE.bailiff,
};

export const RECORDED_JURY_REACTION_LINES = {
  mercy: [{ id: 'recorded-S01', text: "এক মুহূর্ত! আদালতে এক নতুন তথ্য প্রকাশ পেয়েছে! এই মামলায় এবার কী মোড় আসতে চলেছে, তা জানতে সকলে অপেক্ষা করুন!", emotion: 'excited', voiceAssetId: 'announcer/S01' },
{ id: 'recorded-S02', text: "মহামান্য আদালতের সামনে এবার পেশ করা হচ্ছে গুরুত্বপূর্ণ প্রমাণ! অভিযুক্তের ভাগ্য কি এবার নির্ধারিত হয়ে যাবে?", emotion: 'announcing', voiceAssetId: 'announcer/S02' },
{ id: 'recorded-S03', text: "আদালত কক্ষে নেমে এসেছে গভীর নীরবতা! সকলের চোখ এখন মহামান্য বিচারপতির দিকে!", emotion: 'announcing', voiceAssetId: 'announcer/S03' },
{ id: 'recorded-B06', text: "এবার মহামান্য বিচারপতি চূড়ান্ত রায় ঘোষণা করবেন!", emotion: 'announcing', voiceAssetId: 'bailiff/B06' }],
  doublePunishment: [{ id: 'recorded-S01', text: "এক মুহূর্ত! আদালতে এক নতুন তথ্য প্রকাশ পেয়েছে! এই মামলায় এবার কী মোড় আসতে চলেছে, তা জানতে সকলে অপেক্ষা করুন!", emotion: 'excited', voiceAssetId: 'announcer/S01' },
{ id: 'recorded-S02', text: "মহামান্য আদালতের সামনে এবার পেশ করা হচ্ছে গুরুত্বপূর্ণ প্রমাণ! অভিযুক্তের ভাগ্য কি এবার নির্ধারিত হয়ে যাবে?", emotion: 'announcing', voiceAssetId: 'announcer/S02' },
{ id: 'recorded-S03', text: "আদালত কক্ষে নেমে এসেছে গভীর নীরবতা! সকলের চোখ এখন মহামান্য বিচারপতির দিকে!", emotion: 'announcing', voiceAssetId: 'announcer/S03' },
{ id: 'recorded-B06', text: "এবার মহামান্য বিচারপতি চূড়ান্ত রায় ঘোষণা করবেন!", emotion: 'announcing', voiceAssetId: 'bailiff/B06' }],
  makeInspector: [{ id: 'recorded-S01', text: "এক মুহূর্ত! আদালতে এক নতুন তথ্য প্রকাশ পেয়েছে! এই মামলায় এবার কী মোড় আসতে চলেছে, তা জানতে সকলে অপেক্ষা করুন!", emotion: 'excited', voiceAssetId: 'announcer/S01' },
{ id: 'recorded-S02', text: "মহামান্য আদালতের সামনে এবার পেশ করা হচ্ছে গুরুত্বপূর্ণ প্রমাণ! অভিযুক্তের ভাগ্য কি এবার নির্ধারিত হয়ে যাবে?", emotion: 'announcing', voiceAssetId: 'announcer/S02' },
{ id: 'recorded-S03', text: "আদালত কক্ষে নেমে এসেছে গভীর নীরবতা! সকলের চোখ এখন মহামান্য বিচারপতির দিকে!", emotion: 'announcing', voiceAssetId: 'announcer/S03' },
{ id: 'recorded-B06', text: "এবার মহামান্য বিচারপতি চূড়ান্ত রায় ঘোষণা করবেন!", emotion: 'announcing', voiceAssetId: 'bailiff/B06' }],
} satisfies Record<string, DialogueLineTemplate[]>;

export const RECORDED_VERDICT_DIALOGUE_LINES = {
  judgeIntro: [{ id: 'recorded-V04', text: "অতএব, এই মহামান্য আদালতের রায় অনুযায়ী... আপনি দোষী! আপনার কাণ্ডকারখানা সত্যিই নজিরবিহীন!", emotion: 'angry', voiceAssetId: 'judge/V04' }],
  announcerPunishment: [{ id: 'recorded-A07', text: "সব বক্তব্য, যুক্তি এবং অদ্ভুত কাণ্ডকারখানা বিবেচনা করে এবার আসছে মহামান্য আদালতের চূড়ান্ত রায়!", emotion: 'announcing', voiceAssetId: 'announcer/A07' }],
  defendantShock: [{ id: 'recorded-D06', text: "মহামান্য, শেষবারের মতো বলছি... আমাকে একটা সুযোগ দিন! আমি আর এমন করব না!", emotion: 'pleading', voiceAssetId: 'defendant/D06' }],
} satisfies Record<string, DialogueLineTemplate[]>;

export const RECORDED_COURT_CLOSING_LINES = {
  bailiff: [],
  judge: [],
  announcer: [{ id: 'recorded-S04', text: "শুনানি শেষ! সমস্ত বক্তব্য পেশ করা হয়েছে! এবার আর কোনও অজুহাত নয়, সিদ্ধান্তের অপেক্ষা!", emotion: 'announcing', voiceAssetId: 'announcer/S04' }],
} satisfies Record<string, DialogueLineTemplate[]>;

export const RECORDED_CATEGORY_DIALOGUE: Record<string, { announcer: DialogueLineTemplate; judge: DialogueLineTemplate }> = {
  'sleep-negligence': {
    announcer: { id: 'recorded-C01', text: "প্রথম অভিযোগ! ঘুমের প্রতি অতিরিক্ত আসক্তি! দিনের আলোকে অবহেলা করে দীর্ঘক্ষণ নিদ্রায় মগ্ন থাকার গুরুতর অভিযোগ উঠেছে!", emotion: 'announcing', voiceAssetId: 'announcer/C01' },
    judge: { id: 'recorded-J09', text: "দুপুর পর্যন্ত ঘুম! সূর্য ওঠে, সূর্য ডোবে, আর আপনার ঘুমের কোনও বিরাম নেই!", emotion: 'angry', voiceAssetId: 'judge/J09' },
  },
  'alarm-negligence': {
    announcer: { id: 'recorded-C02', text: "দ্বিতীয় অভিযোগ! অ্যালার্মের বারবার আহ্বান উপেক্ষা! প্রযুক্তির প্রতি এমন অবমাননা আদালত মোটেই মেনে নেবে না!", emotion: 'announcing', voiceAssetId: 'announcer/C02' },
    judge: { id: 'recorded-J10', text: "অ্যালার্ম বেজেছে, বন্ধ হয়েছে, আবার বেজেছে... কিন্তু আপনার ঘুমের রাজ্যে কোনও পরিবর্তন হয়নি!", emotion: 'angry', voiceAssetId: 'judge/J10' },
  },
  'food-offence': {
    announcer: { id: 'recorded-C03', text: "খাদ্যসংক্রান্ত অপরাধ! অন্যের খাবারের উপর অননুমোদিত নজর এবং সুযোগ বুঝে ভোজনের অভিযোগে অভিযুক্ত!", emotion: 'announcing', voiceAssetId: 'announcer/C03' },
    judge: { id: 'recorded-J11', text: "অন্যের খাবারের দিকে নজর দেওয়া, তারপর সুযোগ বুঝে সাবাড় করে দেওয়া! এ তো রীতিমতো খাদ্যসম্পত্তির উপর আক্রমণ!", emotion: 'angry', voiceAssetId: 'judge/J11' },
  },
  'academic-negligence': {
    announcer: { id: 'recorded-C04', text: "শিক্ষাক্ষেত্রে চরম অবহেলা! বই-খাতা উপস্থিত থাকলেও পড়াশোনার কোনও কার্যকর প্রমাণ পাওয়া যায়নি!", emotion: 'announcing', voiceAssetId: 'announcer/C04' },
    judge: { id: 'recorded-J12', text: "বই খোলা হয়েছে, খাতা খোলা হয়েছে, কিন্তু পড়াশোনার সঙ্গে আপনার কোনও পরিচয়ই হলো না!", emotion: 'angry', voiceAssetId: 'judge/J12' },
  },
  'attendance-offence': {
    announcer: { id: 'recorded-C05', text: "উপস্থিতির খাতায় অনিয়ম! ক্লাসের সঙ্গে অভিযুক্তের সম্পর্ক ক্রমশ রহস্যজনক হয়ে উঠেছে!", emotion: 'announcing', voiceAssetId: 'announcer/C05' },
    judge: { id: 'recorded-J13', text: "ক্লাসে অনুপস্থিত থাকার এমন ধারাবাহিকতা! আপনার উপস্থিতির চেয়ে অনুপস্থিতিই বেশি বিশ্বস্ত!", emotion: 'angry', voiceAssetId: 'judge/J13' },
  },
  'digital-addiction': {
    announcer: { id: 'recorded-C06', text: "ডিজিটাল জগতের প্রতি অতিরিক্ত আসক্তি! মোবাইল ফোনের সঙ্গে এমন নিবিড় সম্পর্কের কারণ জানতে চায় এই আদালত!", emotion: 'announcing', voiceAssetId: 'announcer/C06' },
    judge: { id: 'recorded-J14', text: "মোবাইলের সঙ্গে আপনার সম্পর্ক দেখে তো মনে হচ্ছে, পৃথিবীর বাকি সবকিছু আপনার কাছে অপ্রয়োজনীয়!", emotion: 'angry', voiceAssetId: 'judge/J14' },
  },
  'time-management': {
    announcer: { id: 'recorded-C07', text: "সময়ের অপব্যবহার! গুরুত্বপূর্ণ কাজ ফেলে রেখে সময়কে অবহেলা করার অভিযোগ উঠেছে অভিযুক্তের বিরুদ্ধে!", emotion: 'announcing', voiceAssetId: 'announcer/C07' },
    judge: { id: 'recorded-J15', text: "সময়কে অবহেলা করতে করতে আজ সময়ই আপনার বিরুদ্ধে সাক্ষী দিতে এসেছে!", emotion: 'angry', voiceAssetId: 'judge/J15' },
  },
  'social-negligence': {
    announcer: { id: 'recorded-C08', text: "সামাজিক যোগাযোগে অবহেলা! পরিচিত মানুষের বার্তার উত্তর না দিয়ে অদৃশ্য থাকার অভিযোগ!", emotion: 'announcing', voiceAssetId: 'announcer/C08' },
    judge: { id: 'recorded-J16', text: "মানুষের সঙ্গে কথা বলার সময় নেই, কিন্তু ফোনের স্ক্রিনের সঙ্গে ঘণ্টার পর ঘণ্টা কাটাতে অসুবিধা নেই!", emotion: 'angry', voiceAssetId: 'judge/J16' },
  },
  'household-offence': {
    announcer: { id: 'recorded-C09', text: "গৃহস্থালির দায়িত্ব এড়িয়ে চলা! বাড়ির কাজ দেখলেই অভিযুক্তের রহস্যজনক অন্তর্ধানের অভিযোগ!", emotion: 'announcing', voiceAssetId: 'announcer/C09' },
    judge: { id: 'recorded-J17', text: "বাড়ির কাজ দেখলেই আপনার এমন অদৃশ্য হয়ে যাওয়ার ক্ষমতা! বাহ, কী অসাধারণ কৌশল!", emotion: 'angry', voiceAssetId: 'judge/J17' },
  },
  'procrastination': {
    announcer: { id: 'recorded-C10', text: "কাজ পিছিয়ে দেওয়ার অভ্যাস! আজকের কাজ কাল, আর কালকের কাজ অনির্দিষ্ট ভবিষ্যতের জন্য তুলে রাখার অভিযোগ!", emotion: 'announcing', voiceAssetId: 'announcer/C10' },
    judge: { id: 'recorded-J18', text: "আজ নয়, কাল নয়, পরশু নয়... আপনার কাজগুলো কি তবে পরের জন্মের জন্য তুলে রাখা হয়েছে?", emotion: 'angry', voiceAssetId: 'judge/J18' },
  },
  'entertainment-offence': {
    announcer: { id: 'recorded-C11', text: "বিনোদনের নামে অতিরিক্ত সময় ব্যয়! আসল কাজ ফেলে রেখে আনন্দে মগ্ন থাকার অভিযোগ!", emotion: 'announcing', voiceAssetId: 'announcer/C11' },
    judge: { id: 'recorded-J19', text: "বিনোদনের নামে এত সময় ব্যয় করেছেন যে, আসল কাজগুলো আজ আদালতে নালিশ জানাতে এসেছে!", emotion: 'angry', voiceAssetId: 'judge/J19' },
  },
  'cha-addiction': {
    announcer: { id: 'recorded-C12', text: "চায়ের প্রতি অস্বাভাবিক আকর্ষণ! প্রতি মুহূর্তে চায়ের দাবি জানিয়ে রাজ্যের চা-সম্পদের উপর চাপ সৃষ্টি করার অভিযোগ!", emotion: 'announcing', voiceAssetId: 'announcer/C12' },
    judge: { id: 'recorded-J20', text: "চায়ের কাপের প্রতি এমন আনুগত্য! মনে হচ্ছে চা না পেলে আপনার রাজ্যশাসনই বন্ধ হয়ে যাবে!", emotion: 'angry', voiceAssetId: 'judge/J20' },
  },
  'fridge-staring': {
    announcer: { id: 'recorded-C13', text: "ফ্রিজের সামনে অকারণ নজরদারি! বারবার দরজা খুলে খাবারের পরিস্থিতি পরীক্ষা করার অভিযোগ!", emotion: 'announcing', voiceAssetId: 'announcer/C13' },
    judge: { id: 'recorded-J21', text: "বারবার ফ্রিজ খুলে তাকাচ্ছেন! খাবার কি আপনার দিকে তাকিয়ে নিজে থেকেই বেরিয়ে আসবে?", emotion: 'angry', voiceAssetId: 'judge/J21' },
  },
  'general-mischief': {
    announcer: { id: 'recorded-C14', text: "সাধারণ বিশৃঙ্খলা এবং অদ্ভুত আচরণ! অভিযুক্তের কাণ্ডকারখানায় রাজ্যের স্বাভাবিক জীবনযাত্রা বিপর্যস্ত!", emotion: 'announcing', voiceAssetId: 'announcer/C14' },
    judge: { id: 'recorded-J22', text: "আপনার কাণ্ডকারখানার কোনও নির্দিষ্ট ব্যাখ্যা নেই! তবে বিশৃঙ্খলা সৃষ্টিতে আপনার প্রতিভা অস্বীকার করার উপায় নেই!", emotion: 'angry', voiceAssetId: 'judge/J22' },
  },
};

// Outcome-specific lines are retained in the library but not auto-selected yet;
// the verdict engine does not currently guarantee these exact sentencing outcomes.
export const RESERVED_VERDICT_RECORDINGS: DialogueLineTemplate[] = [
{ id: 'recorded-V01', text: "এই আদালত সমস্ত দিক বিবেচনা করে আপনাকে সামান্য শাস্তি প্রদান করছে। আশা করি, এবার থেকে একটু বুদ্ধি খাটাবেন!", emotion: 'angry', voiceAssetId: 'judge/V01' },
{ id: 'recorded-V02', text: "আপনার অপরাধের গুরুত্ব বিবেচনা করে আদালত নির্দেশ দিচ্ছে, আপনাকে কিছু সময় জনকল্যাণমূলক কাজে ব্যয় করতে হবে!", emotion: 'angry', voiceAssetId: 'judge/V02' },
{ id: 'recorded-V03', text: "এইবারের মতো সতর্ক করে ছেড়ে দেওয়া হলো। কিন্তু মনে রাখবেন, পরেরবার এই আদালত এতটা দয়ালু নাও হতে পারে!", emotion: 'angry', voiceAssetId: 'judge/V03' }
];