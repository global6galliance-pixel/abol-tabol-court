import { DialogueLineTemplate } from '../dialogueTypes';

export const COURT_ENTRY_DIALOGUE = {
  announcer: [
    {
      id: 'entry-ann-1',
      text: 'সাবধান! সাবধান! মহামান্য Abol Tabol Court এখন বসতে চলেছে!',
      emotion: 'announcing',
      voiceAssetId: 'announcer/entry_order_1',
    },
    {
      id: 'entry-ann-2',
      text: 'শুনুন, শুনুন! Royal Court-এর দরজা খুলে গেছে—হাজির হোন নিজের everyday অপরাধ নিয়ে!',
      emotion: 'excited',
      voiceAssetId: 'announcer/entry_order_2',
    },
    {
      id: 'entry-ann-3',
      text: 'ঘণ্টা বেজে উঠেছে! কলকাতার সবচেয়ে অদ্ভুত বিচারসভা আজ আবার সরগরম—কাঠগড়া প্রস্তুত!',
      emotion: 'announcing',
      voiceAssetId: 'announcer/entry_order_3',
    },
    {
      id: 'entry-ann-4',
      text: 'খবরদার, নাগরিকবৃন্দ! সাধারণ অভ্যাসের ওপর আজ পড়বে মহামান্য আদালতের কড়া নজর!',
      emotion: 'excited',
      voiceAssetId: 'announcer/entry_order_4',
    },
    {
      id: 'entry-ann-5',
      text: 'রাজকীয় আসন পরিষ্কার, হাতুড়ি প্রস্তুত! নতুন মামলার জন্য দরজা খুলে দাও, Gobordhan!',
      emotion: 'announcing',
      voiceAssetId: 'announcer/entry_order_5',
    },
  ] satisfies DialogueLineTemplate[],
  judge: [
    {
      id: 'entry-judge-1',
      text: 'Order! Order! এই আদালতে কোনো অজুহাত চলবে না—সত্যি কথা লিখে ফেলুন!',
      emotion: 'neutral',
      voiceAssetId: 'judge/entry_order_1',
    },
    {
      id: 'entry-judge-2',
      text: 'হুম, কাঠগড়ায় দাঁড়িয়ে পড়ুন। আপনার ছোট্ট habit-টা আজ big case হয়ে যাবে!',
      emotion: 'suspicious',
      voiceAssetId: 'judge/entry_order_2',
    },
    {
      id: 'entry-judge-3',
      text: 'চশমাটা নাকের ডগায় তুলে বসলাম—এবার বলুন, আজ কী অদ্ভুত কাণ্ড ঘটিয়ে এলেন?',
      emotion: 'suspicious',
      voiceAssetId: 'judge/entry_order_3',
    },
    {
      id: 'entry-judge-4',
      text: 'আমার ধৈর্য এমনিতেই কম! সোজা কথায় নিজের কীর্তিকলাপ দপ্তরে জমা দিন!',
      emotion: 'angry',
      voiceAssetId: 'judge/entry_order_4',
    },
    {
      id: 'entry-judge-5',
      text: 'আহ, আরেকজন নিরীহ মুখ নিয়ে হাজির! এই দরবারে নিরীহ বলে কিছু নেই—শুরু করুন!',
      emotion: 'amused',
      voiceAssetId: 'judge/entry_order_5',
    },
  ] satisfies DialogueLineTemplate[],
  bailiff: [
    {
      id: 'entry-bai-1',
      text: 'হুজুর, নতুন আসামিকে Witness Dock-এ দাঁড় করানো হয়েছে!',
      emotion: 'alert',
      voiceAssetId: 'bailiff/entry_ready_1',
    },
    {
      id: 'entry-bai-2',
      text: 'শান্ত থাকুন, এই আদালতে আমার লাঠিটা কিন্তু সব খেয়াল রাখে!',
      emotion: 'neutral',
      voiceAssetId: 'bailiff/entry_ready_2',
    },
    {
      id: 'entry-bai-3',
      text: 'লাইন দিয়ে দাঁড়ান—কোনো ধাক্কাধাক্কি নয়! খাতা-পেন নিয়ে আমি তৈরি, মহারাজ।',
      emotion: 'alert',
      voiceAssetId: 'bailiff/entry_ready_3',
    },
    {
      id: 'entry-bai-4',
      text: 'হুজুর, কাঠগড়ার কাঠটা কালই পালিশ করেছি—আসামি পালাতে গেলে পিছলে পড়বেই!',
      emotion: 'neutral',
      voiceAssetId: 'bailiff/entry_ready_4',
    },
  ] satisfies DialogueLineTemplate[],
  defendant: [
    {
      id: 'entry-def-1',
      text: 'Your Honour, আমি কিন্তু তেমন কিছু করিনি… জাস্ট একটা tiny habit!',
      emotion: 'nervous',
      voiceAssetId: 'defendant/entry_nervous_1',
    },
    {
      id: 'entry-def-2',
      text: 'দোহাই হুজুর, এটা তো সবাই করে! এটাও কি court case হবে?',
      emotion: 'nervous',
      voiceAssetId: 'defendant/entry_nervous_2',
    },
    {
      id: 'entry-def-3',
      text: 'আরে মশাই, একটু চা-টা খেয়ে কথা বলা যায় না? এত সিরিয়াস মুখ কেন সবার!',
      emotion: 'overconfident',
      voiceAssetId: 'defendant/entry_nervous_3',
    },
    {
      id: 'entry-def-4',
      text: 'হুজুর, আমি তো ভাবলাম ছোটখাটো একটা ভুল—এখানে দেখি পুরো রাজদরবার বসে গেছে!',
      emotion: 'shocked',
      voiceAssetId: 'defendant/entry_nervous_4',
    },
    {
      id: 'entry-def-5',
      text: 'সত্যি বলব নাকি একটু ভদ্রভাবে সাজিয়ে বলব—আসলে খুব একটা বড় অপরাধ নয় কিন্তু!',
      emotion: 'pleading',
      voiceAssetId: 'defendant/entry_nervous_5',
    },
  ] satisfies DialogueLineTemplate[],
};

export const JURY_REACTION_LINES = {
  mercy: [
    {
      id: 'jury-mercy-bai-1',
      text: 'হুজুর, জনতা দেখছি আজ নরম হয়ে গেছে—বলছে একটু দয়া করে ছেড়ে দিতে! আশ্চর্য!',
      emotion: 'confused',
      voiceAssetId: 'bailiff/jury_mercy_1',
    },
    {
      id: 'jury-mercy-ann-1',
      text: 'অবিশ্বাস্য মোড়! দর্শক গ্যালারি থেকে {name}-এর জন্য “একটু mercy দিন” রব উঠেছে!',
      emotion: 'excited',
      voiceAssetId: 'announcer/jury_mercy_1',
    },
    {
      id: 'jury-mercy-j-1',
      text: 'হুম, জনতা দয়া চাইছে বটে… কিন্তু এই বেঞ্চের নিয়ম এত সহজে গলে না!',
      emotion: 'suspicious',
      voiceAssetId: 'judge/jury_mercy_1',
    },
  ] satisfies DialogueLineTemplate[],
  doublePunishment: [
    {
      id: 'jury-dbl-bai-1',
      text: 'হুজুর, গ্যালারি থেকে তো “ডবল শাস্তি” স্লোগান উঠছে! আমার হাত-পা চুলকোচ্ছে লিখতে!',
      emotion: 'alert',
      voiceAssetId: 'bailiff/jury_double_1',
    },
    {
      id: 'jury-dbl-ann-1',
      text: 'উত্তাল আদালত! জুরি একবাক্যে দাবি তুলেছে—{name}-কে double punishment দিতে হবে!',
      emotion: 'shocked',
      voiceAssetId: 'announcer/jury_double_1',
    },
    {
      id: 'jury-dbl-j-1',
      text: 'বাহ! দর্শকরা দেখছি আজ একদম আমার মতোই কড়া মেজাজে আছেন! বেশ, মাথায় রাখছি!',
      emotion: 'amused',
      voiceAssetId: 'judge/jury_double_1',
    },
  ] satisfies DialogueLineTemplate[],
  makeInspector: [
    {
      id: 'jury-ins-bai-1',
      text: 'হুজুর, জনতা বলছে আসামিকেই নাকি Inspector বানিয়ে দিতে! তাহলে কি আমার চাকরি থাকবে?',
      emotion: 'nervous',
      voiceAssetId: 'bailiff/jury_inspector_1',
    },
    {
      id: 'jury-ins-ann-1',
      text: 'চমকপ্রদ রায়-প্রস্তাব! জুরি চাইছে {name}-কে এই বিভাগের Official Inspector পদে বসাতে!',
      emotion: 'excited',
      voiceAssetId: 'announcer/jury_inspector_1',
    },
    {
      id: 'jury-ins-j-1',
      text: 'লোহার দ্বারা লোহা কাটা—মন্দ প্রস্তাব নয়! নিজের অপরাধ তদারকি করুক আসামি নিজেই!',
      emotion: 'amused',
      voiceAssetId: 'judge/jury_inspector_1',
    },
  ] satisfies DialogueLineTemplate[],
};

export const VERDICT_DIALOGUE_LINES = {
  judgeIntro: [
    {
      id: 'verdict-judge-1',
      text: 'এই আদালত সব শুনেছে। {sectionCode} অনুযায়ী final verdict: {verdictTitle}!',
      emotion: 'angry',
      voiceAssetId: 'judge/verdict_intro_1',
    },
    {
      id: 'verdict-judge-2',
      text: 'শুনানি শেষ! {sectionCode}-এর অধীনে জনতার রায় ও বেঞ্চের মেজাজ মিলিয়ে ঘোষণা করছি: {verdictTitle}!',
      emotion: 'amused',
      voiceAssetId: 'judge/verdict_intro_2',
    },
    {
      id: 'verdict-judge-3',
      text: 'হাতুড়ি নামল! {name}, আপনার অজুহাতগুলো কাগজের নৌকার মতো ডুবে গেছে—রায়: {verdictTitle}!',
      emotion: 'angry',
      voiceAssetId: 'judge/verdict_intro_3',
    },
    {
      id: 'verdict-judge-4',
      text: 'যথেষ্ট তর্ক হয়েছে! {sectionCode}-এর কলমে আজকের ফয়সালা লিখে দিলাম: {verdictTitle}!',
      emotion: 'suspicious',
      voiceAssetId: 'judge/verdict_intro_4',
    },
    {
      id: 'verdict-judge-5',
      text: 'ইতিহাসের পাতায় থাকল এই মামলা! {name} দোষী সাব্যস্ত—ঘোষণা: {verdictTitle}!',
      emotion: 'shocked',
      voiceAssetId: 'judge/verdict_intro_5',
    },
    {
      id: 'verdict-judge-6',
      text: 'নীরবতা! রাজকীয় সীলমোহর প্রস্তুত—{sectionCode} মামলায় আজকের চূড়ান্ত রায়: {verdictTitle}!',
      emotion: 'neutral',
      voiceAssetId: 'judge/verdict_intro_6',
    },
  ] satisfies DialogueLineTemplate[],
  announcerPunishment: [
    {
      id: 'verdict-ann-1',
      text: 'রাজমোহর পড়ল! {sectionCode} মামলায় আপনার official punishment হলো: {punishment}',
      emotion: 'excited',
      voiceAssetId: 'announcer/verdict_seal_1',
    },
    {
      id: 'verdict-ann-2',
      text: 'Hall of Shame-এ নাম উঠে গেল! Royal Decree অনুযায়ী শাস্তি: {punishment}',
      emotion: 'announcing',
      voiceAssetId: 'announcer/verdict_seal_2',
    },
    {
      id: 'verdict-ann-3',
      text: 'শঙ্খ বাজাও, ঢাক বাজাও! {name}-এর জন্য মহামান্য আদালতের বিশেষ পুরস্কার—অর্থাৎ শাস্তি: {punishment}',
      emotion: 'excited',
      voiceAssetId: 'announcer/verdict_seal_3',
    },
    {
      id: 'verdict-ann-4',
      text: 'খবরের কাগজের প্রথম পাতায় ছাপা হবে! {sectionCode}-এ ধার্য শাস্তি: {punishment}',
      emotion: 'announcing',
      voiceAssetId: 'announcer/verdict_seal_4',
    },
    {
      id: 'verdict-ann-5',
      text: 'লাল কালিতে দাগ পড়ে গেল! আর কোনো আপিল নেই—শাস্তি কার্যকর হোক: {punishment}',
      emotion: 'shocked',
      voiceAssetId: 'announcer/verdict_seal_5',
    },
    {
      id: 'verdict-ann-6',
      text: 'এক ঐতিহাসিক দণ্ডাদেশ! জনতার সামনে পড়ে শোনাচ্ছি—{punishment}',
      emotion: 'announcing',
      voiceAssetId: 'announcer/verdict_seal_6',
    },
  ] satisfies DialogueLineTemplate[],
  defendantShock: [
    {
      id: 'verdict-def-1',
      text: 'Guilty?! {sectionCode}-এ একটা last chance দেওয়া যায় না হুজুর? আমার logic-টা তো দারুণ ছিল!',
      emotion: 'shocked',
      voiceAssetId: 'defendant/verdict_shock_1',
    },
    {
      id: 'verdict-def-2',
      text: 'এইটুকু কাজের জন্য এত বড় Certificate of Guilt?! বাবা রে, পরের বার আর ভুল করব না!',
      emotion: 'shocked',
      voiceAssetId: 'defendant/verdict_shock_2',
    },
    {
      id: 'verdict-def-3',
      text: 'আচ্ছা মেনে নিচ্ছি, একটু বাড়াবাড়ি হয়েছিল… কিন্তু শাস্তিটা একটু বেশিই creative হয়ে গেল না?',
      emotion: 'pleading',
      voiceAssetId: 'defendant/verdict_shock_3',
    },
    {
      id: 'verdict-def-4',
      text: 'ওরে বাপরে! বন্ধুদের এই সার্টিফিকেট দেখালে ওরা তো আমাকে পাড়ার মিটিংয়েও ডাকবে না!',
      emotion: 'nervous',
      voiceAssetId: 'defendant/verdict_shock_4',
    },
    {
      id: 'verdict-def-5',
      text: 'ঠিক আছে, পরাজয় মেনে নিলাম—কিন্তু পরের সপ্তাহে যদি আমি আবার একই ভুল করি, তখন কী হবে?',
      emotion: 'overconfident',
      voiceAssetId: 'defendant/verdict_shock_5',
    },
    {
      id: 'verdict-def-6',
      text: 'মহারাজ, অন্তত একটা চায়ের কূপন তো দিন! এই রায়ের ধাক্কা সামলাতে কষ্ট হচ্ছে!',
      emotion: 'pleading',
      voiceAssetId: 'defendant/verdict_shock_6',
    },
  ] satisfies DialogueLineTemplate[],
};

export const COURT_CLOSING_LINES = {
  bailiff: [
    {
      id: 'close-bai-1',
      text: 'হুজুর, {sectionCode}-এর নথি লাল ফিতে দিয়ে বেঁধে ফেললাম। আসুন {name}, দণ্ড পালনের দিকে এগোন!',
      emotion: 'alert',
      voiceAssetId: 'bailiff/close_1',
    },
    {
      id: 'close-bai-2',
      text: 'মহারাজ, সব কিছু খাতায় তোলা শেষ। পরের আসামি ডাকব, নাকি একটু জিরিয়ে নেবেন?',
      emotion: 'neutral',
      voiceAssetId: 'bailiff/close_2',
    },
    {
      id: 'close-bai-3',
      text: 'শাস্তিটা কিন্তু বেশ খাসা হয়েছে—আমার খাতাটাও হাসছে! আসুন citizen, দরজা ওইদিকে।',
      emotion: 'confused',
      voiceAssetId: 'bailiff/close_3',
    },
    {
      id: 'close-bai-4',
      text: 'হুজুর, আদালতের মর্যাদা অক্ষুণ্ণ রইল। কেউ আর {sectionCode} নিয়ে ফাজলামি করার সাহস পাবে না!',
      emotion: 'alert',
      voiceAssetId: 'bailiff/close_4',
    },
  ] satisfies DialogueLineTemplate[],
  judge: [
    {
      id: 'close-judge-1',
      text: 'আজকের মতো এই অধিবেশন সমাপ্ত! মাথা ঠান্ডা রেখে বাড়ি যান, আর নতুন কোনো কাণ্ড করবেন না!',
      emotion: 'neutral',
      voiceAssetId: 'judge/close_1',
    },
    {
      id: 'close-judge-2',
      text: 'Court adjourned! মনে রাখবেন, {sectionCode}-এর চোখ সবসময় আপনার ওপর রয়েছে!',
      emotion: 'suspicious',
      voiceAssetId: 'judge/close_2',
    },
    {
      id: 'close-judge-3',
      text: 'উঠে পড়ুন সবাই—পরের মামলা না আসা পর্যন্ত আমার গরম চা ঠান্ডা হওয়া চাই না!',
      emotion: 'amused',
      voiceAssetId: 'judge/close_3',
    },
    {
      id: 'close-judge-4',
      text: 'রায় কার্যকর হোক! আবার কোনো বেমক্কা অভ্যাস নিয়ে ফিরে এলে দ্বিগুণ জরিমানা!',
      emotion: 'angry',
      voiceAssetId: 'judge/close_4',
    },
  ] satisfies DialogueLineTemplate[],
  announcer: [
    {
      id: 'close-ann-1',
      text: 'ইতি, আজকের Abol Tabol Court-এর ঐতিহাসিক পর্ব! সার্টিফিকেট সংগ্রহ করে যান, {name}!',
      emotion: 'announcing',
      voiceAssetId: 'announcer/close_1',
    },
    {
      id: 'close-ann-2',
      text: 'এই ছিল আজকের সরাসরি রাজকীয় প্রতিবেদন! পরের নাটকীয় মামলার জন্য প্রস্তুত থাকুন!',
      emotion: 'excited',
      voiceAssetId: 'announcer/close_2',
    },
  ] satisfies DialogueLineTemplate[],
};

export const CUSTOM_DEFENCE_LINES = {
  defendant: [
    {
      id: 'custom-def-1',
      text: 'Your Honour, আমার নিজের কথায় বলছি: {customDefence}',
      emotion: 'pleading',
      voiceAssetId: 'defendant/custom_1',
    },
    {
      id: 'custom-def-2',
      text: 'হুজুর, আগে থেকে সাজানো অজুহাত নয়—আসল কারণটা শুনুন: {customDefence}',
      emotion: 'nervous',
      voiceAssetId: 'defendant/custom_2',
    },
    {
      id: 'custom-def-3',
      text: 'মহারাজ, মন দিয়ে শুনলে বুঝবেন আমি নির্দোষ: {customDefence}',
      emotion: 'overconfident',
      voiceAssetId: 'defendant/custom_3',
    },
  ] satisfies DialogueLineTemplate[],
  bailiff: [
    {
      id: 'custom-bai-1',
      text: 'হুজুর, আসামি একেবারে নিজের ভাষায় সাফাই গাইছে—খাতায় শব্দে শব্দে লিখে নিলাম!',
      emotion: 'confused',
      voiceAssetId: 'bailiff/custom_1',
    },
    {
      id: 'custom-bai-2',
      text: 'মহারাজ, এমন অপ্রত্যাশিত যুক্তি তো বইয়ের পাতাতেও নেই! কী যে লিখব বুঝতে পারছি না!',
      emotion: 'alert',
      voiceAssetId: 'bailiff/custom_2',
    },
    {
      id: 'custom-bai-3',
      text: 'হুজুর, আসামির নিজের বানানো যুক্তিটা শুনে আমার ভ্রুটা কপালে উঠে গেছে!',
      emotion: 'nervous',
      voiceAssetId: 'bailiff/custom_3',
    },
  ] satisfies DialogueLineTemplate[],
  judge: [
    {
      id: 'custom-judge-1',
      text: 'হুম! আপনি বলছেন {customDefence} — শুনতে বেশ মজার, কিন্তু {sectionCode} এতে গলবে না!',
      emotion: 'suspicious',
      voiceAssetId: 'judge/custom_1',
    },
    {
      id: 'custom-judge-2',
      text: 'নিজের মুখেই ফাঁসলেন! {customDefence}—এটা কি আত্মপক্ষ সমর্থন, নাকি আরও বড় স্বীকারোক্তি?',
      emotion: 'angry',
      voiceAssetId: 'judge/custom_2',
    },
    {
      id: 'custom-judge-3',
      text: 'চমৎকার গল্প বানাতে পারেন দেখছি! তবে {customDefence} বলে এই আদালতের চোখ এড়ানো যাবে না!',
      emotion: 'facepalm',
      voiceAssetId: 'judge/custom_3',
    },
  ] satisfies DialogueLineTemplate[],
};
