import { CrimeAnalysisResult } from './crimeAnalyzer';
import {
  CrimeCategoryId,
  DefenceOption,
  DefenceTone,
  StatuteDefinition,
} from './statutes';

export interface DefenceBuildContext {
  rawCrime: string;
  quotedCrime: string;
  shortAction: string;
  target: string | null;
  targetPossessive: string | null;
  targetBn: string | null;
  objectItem: string | null;
  quantity: string | null;
  timeRef: string | null;
  contextRef: string | null;
  sectionCode: string;
  isNegated: boolean;
}

export interface DefenceStrategyBlueprint {
  id: string;
  strategyLabel: string;
  tone: DefenceTone;
  aggravationLevel: DefenceOption['aggravationLevel'];
  dialogueAnchorId: string;
  buildArgument: (ctx: DefenceBuildContext) => string;
  buildJudgeReaction: (ctx: DefenceBuildContext) => string;
  buildSpokenPlea: (ctx: DefenceBuildContext) => string;
  buildSpokenJudgeRebuttal: (ctx: DefenceBuildContext) => string;
}

const TARGET_BN_MAP: Record<string, string> = {
  friend: 'বন্ধুর',
  friends: 'বন্ধুদের',
  roommate: 'রুমমেটের',
  flatmate: 'ফ্ল্যাটমেটের',
  sister: 'বোনের',
  brother: 'ভাইয়ের',
  mother: 'মায়ের',
  mom: 'মায়ের',
  mum: 'মায়ের',
  father: 'বাবার',
  dad: 'বাবার',
  parents: 'মা-বাবার',
  teacher: 'স্যারের',
  professor: 'স্যারের',
  sir: 'স্যারের',
  boss: 'বসের',
  manager: 'ম্যানেজারের',
  colleague: 'সহকর্মীর',
  family: 'পরিবারের',
  neighbour: 'প্রতিবেশীর',
  neighbor: 'প্রতিবেশীর',
  partner: 'সঙ্গীর',
  wife: 'স্ত্রীর',
  husband: 'স্বামীর',
  cousin: 'কাজিনের',
  aunt: 'মাসির',
  uncle: 'কাকার',
  grandma: 'ঠাকুমার',
  grandmother: 'ঠাকুমার',
};

function cleanQuoted(rawCrime: string): string {
  const cleaned = rawCrime.trim().replace(/^["']|["']$/g, '');
  return cleaned.length > 84 ? `${cleaned.slice(0, 81)}...` : cleaned;
}

function cleanShortAction(rawCrime: string): string {
  const cleaned = rawCrime
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/[.!?।]+$/, '');
  const stripped = cleaned.replace(/^i\s+/i, '').trim();
  if (!stripped) return cleaned || 'that everyday habit';
  return stripped.length > 68 ? `${stripped.slice(0, 65)}...` : stripped;
}

function toTargetPossessive(target: string | null): string | null {
  if (!target) return null;
  const trimmed = target.trim();
  if (!trimmed) return null;
  if (/[\u0980-\u09FF]/.test(trimmed)) return `${trimmed}-এর`;
  return trimmed.endsWith('s') ? `${trimmed}’` : `${trimmed}’s`;
}

function toTargetBn(target: string | null): string | null {
  if (!target) return null;
  const key = target.trim().toLowerCase().replace(/['’]s$/, '');
  if (TARGET_BN_MAP[key]) return TARGET_BN_MAP[key];
  if (/[\u0980-\u09FF]/.test(target)) {
    return target.endsWith('র') || target.endsWith('এর') ? target : `${target}-এর`;
  }
  return `${target}-এর`;
}

function formatEnglishPhrase(item: string | null, fallback: string): string {
  const clean = (item ?? '').trim();
  return clean.length > 0 ? clean : fallback;
}

export function buildDefenceContext(
  statute: StatuteDefinition,
  analysis: CrimeAnalysisResult,
  rawCrime: string
): DefenceBuildContext {
  const { target, objectOrActivity, quantity, timeReference, context } =
    analysis.details;
  const isNegated = analysis.scores.some((s) =>
    s.negatedEvidence.some((n) => n.startsWith('negated:'))
  );

  return {
    rawCrime: rawCrime.trim(),
    quotedCrime: cleanQuoted(rawCrime),
    shortAction: cleanShortAction(rawCrime),
    target: target ? target.trim() : null,
    targetPossessive: toTargetPossessive(target),
    targetBn: toTargetBn(target),
    objectItem: objectOrActivity ? objectOrActivity.trim() : null,
    quantity: quantity ? quantity.raw.trim() : null,
    timeRef: timeReference ? timeReference.trim() : null,
    contextRef: context ? context.trim() : null,
    sectionCode: statute.sectionCode,
    isNegated,
  };
}

function fnv1aHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Authoritative category-specific defence strategy registry across all 14 categories.
 * Every category owns 5 distinct comedic personalities and reasoning styles—zero shared
 * generic excuse templates.
 */
export const DEFENCE_STRATEGY_POOL: Record<
  CrimeCategoryId,
  DefenceStrategyBlueprint[]
> = {
  'sleep-negligence': [
    {
      id: 'sleep-bio-clock',
      strategyLabel: 'Biological Clock Confusion',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'time-research',
      buildArgument: (ctx) =>
        ctx.timeRef
          ? `"My internal biological clock switched to another time zone, so staying asleep ${ctx.timeRef} felt like 7:00 AM, Your Honour!"`
          : `"My internal biological clock silently updated its timezone overnight—I genuinely thought morning had not started yet!"`,
      buildJudgeReaction: (ctx) =>
        ctx.timeRef
          ? `Another time zone?! Unless your bedroom migrated to Reykjavik overnight, staying in bed ${ctx.timeRef} is still Daylight Larceny under ${ctx.sectionCode}!`
          : `So your brain runs on unverified international time while Kolkata trams are already clanging? This Bench rejects imaginary jet lag!`,
      buildSpokenPlea: (ctx) =>
        ctx.timeRef
          ? `Your Honour, আমার biological clock-টা নাকি অন্য time zone-এ চলে গেছিল—তাই ${ctx.timeRef} পর্যন্ত ঘুমোনোটা সকাল বলে মনে হয়েছিল!`
          : `হুজুর, আমার biological clock রাতে চুপচাপ time zone পাল্টে ফেলেছিল—তাই বুঝতেই পারিনি সকাল হয়ে গেছে!`,
      buildSpokenJudgeRebuttal: (ctx) =>
        ctx.timeRef
          ? `অন্য time zone?! আপনার খাটটা কি রাতে উড়ে লন্ডনে চলে গেছিল? ${ctx.timeRef} অবধি ঘুমোনো ${ctx.sectionCode}-এ পরিষ্কার Time Theft!`
          : `পাড়ার কাক ডাকছে, দুধওয়ালা চলে গেল, আর আপনার নাকি biological clock কনফিউজড? এই যুক্তি আদালতে টিকবে না!`,
    },
    {
      id: 'sleep-cycle-trap',
      strategyLabel: 'Unexpected Sleep Cycle',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'dream-unfinished',
      buildArgument: () =>
        `"I only closed my eyes for a quick power nap, and an unscheduled deep-sleep cycle hijacked my entire brain!"`,
      buildJudgeReaction: () =>
        `A power nap does not swallow half a calendar day! The moment your eyes shut, you signed an illegal lease with the mattress!`,
      buildSpokenPlea: () =>
        `মহারাজ, আমি জাস্ট একটু power nap নিতে চেয়েছিলাম—হঠাৎ একটা গভীর sleep cycle আমাকে মাঝপথে আটকে দিল!`,
      buildSpokenJudgeRebuttal: () =>
        `Power nap-এর নাম করে অর্ধেক দিন গায়েব? ওটা power nap নয়, ওটা পূর্ণাঙ্গ শীতঘুম!`,
    },
    {
      id: 'sleep-blanket-conspiracy',
      strategyLabel: 'Blanket Conspiracy',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'bed-detained',
      buildArgument: (ctx) =>
        `"The fan hum and the blanket formed a high-gravity cocoon${ctx.timeRef ? ` ${ctx.timeRef}` : ''}—physically escaping was impossible!"`,
      buildJudgeReaction: () =>
        `Blaming innocent cotton and ceiling-fan aerodynamics! Bailiff Gobordhan, issue a stern warning to that bolster pillow immediately!`,
      buildSpokenPlea: () =>
        `Your Honour, দোষ আমার নয়—পাখার হাওয়া আর লেপ মিলে এমন gravity তৈরি করেছিল যে বেরোনো অসম্ভব ছিল!`,
      buildSpokenJudgeRebuttal: () =>
        `লেপ আর পাখার নামে conspiracy মামলা? Bailiff, ওই পাশবালিশটাকে এখনই আদালতে হাজির করো!`,
    },
    {
      id: 'sleep-diplomatic-dream',
      strategyLabel: 'Diplomatic Dream Protocol',
      tone: 'diplomatic',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'dream-unfinished',
      buildArgument: () =>
        `"Waking up mid-dream would have ruined a critical summit where I was finally winning an argument!"`,
      buildJudgeReaction: () =>
        `Even if you were debating the King of Pigeons in your pillowcase, winning imaginary arguments does not excuse missing daylight!`,
      buildSpokenPlea: () =>
        `হুজুর, স্বপ্নের মধ্যে একটা ভীষণ জরুরি তর্কে আমি জিততে চলেছিলাম—মাঝপথে উঠে পড়লে protocol ভেঙে যেত!`,
      buildSpokenJudgeRebuttal: () =>
        `স্বপ্নের তর্কে জেতার জন্য বাস্তবের সকাল নষ্ট? এই আদালতে কাল্পনিক কূটনীতির কোনো ছাড় নেই!`,
    },
    {
      id: 'sleep-light-research',
      strategyLabel: 'Daylight Perception Study',
      tone: 'baffled',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'time-research',
      buildArgument: (ctx) =>
        `"I kept the curtains closed and was testing whether morning actually exists if nobody observes it${ctx.timeRef ? ` (${ctx.timeRef})` : ''}."`,
      buildJudgeReaction: () =>
        `Schrödinger’s morning?! The sun rose, the milkman waited, and your neighbours survived without your philosophical approval!`,
      buildSpokenPlea: () =>
        `মহারাজ, আমি পর্দা টেনে দেখছিলাম—কেউ না তাকালে সকালটা সত্যিই শুরু হয় কি না!`,
      buildSpokenJudgeRebuttal: () =>
        `শোবার ঘরে বসে quantum সকাল পরীক্ষা? সূর্য কিন্তু আপনার অনুমতির জন্য বসে থাকেনি!`,
    },
  ],

  'alarm-negligence': [
    {
      id: 'alarm-malfunction',
      strategyLabel: 'Alarm Malfunction Claim',
      tone: 'technical',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'alarm-never-rang',
      buildArgument: (ctx) =>
        ctx.quantity
          ? `"I swear all ${ctx.quantity} suffered a synchronized audio glitch—my phone betrayed me, Your Honour!"`
          : `"My alarm suffered a mysterious silent glitch; it looked set, it promised loyalty, and then abandoned me!"`,
      buildJudgeReaction: (ctx) =>
        `A phone glitch?! Our Court Clock Inspector checked your logs—${ctx.quantity ? `all ${ctx.quantity}` : 'your alarm'} rang faithfully while your hand performed surgical mute operations!`,
      buildSpokenPlea: (ctx) =>
        ctx.quantity
          ? `Your Honour, সত্যি বলছি ${ctx.quantity}-ই একসাথে silent glitch করেছিল—আমার ফোনের দোষ!`
          : `হুজুর, আমার alarm clock-টা বিশ্বাসঘাতকতা করেছে—সেট করেও আওয়াজটা ঠিকমতো হয়নি!`,
      buildSpokenJudgeRebuttal: () =>
        `ফোন গ্লিচ?! আমাদের ঘড়ি-পরিদর্শক দেখেছেন, alarm প্রাণপণে ডেকেছে আর আপনি ঘুমের ঘোরে ওটাকে চুপ করিয়েছেন!`,
    },
    {
      id: 'alarm-snooze-confusion',
      strategyLabel: 'Snooze Reflex Confusion',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'snooze-reflex',
      buildArgument: () =>
        `"My half-asleep thumb confused the huge Snooze button for 'Accept Responsibility'—an honest UI design flaw!"`,
      buildJudgeReaction: () =>
        `Blaming software interface design for thumb laziness! Even a rotary landline telephone could not rescue that morning!`,
      buildSpokenPlea: () =>
        `মহারাজ, আধো ঘুমে আমার বুড়ো আঙুল Snooze বাটনটাকে 'উঠে পড়ো' বাটন ভেবে চেপে ফেলেছে—pure UI confusion!`,
      buildSpokenJudgeRebuttal: () =>
        `নিজের আলসেমির দোষ অ্যাপ ডিজাইনের ঘাড়ে? Snooze আর Stop-এর পার্থক্য বোঝার মতো জ্ঞান সবার থাকা উচিত!`,
    },
    {
      id: 'alarm-competing-alarms',
      strategyLabel: 'Competing Alarms Argument',
      tone: 'diplomatic',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'alarm-never-rang',
      buildArgument: (ctx) =>
        `"I trusted my backup alarm${ctx.quantity ? ` among ${ctx.quantity}` : ''}, so silencing the earlier ones was strictly strategic delegation!"`,
      buildJudgeReaction: () =>
        `Strategic delegation between five alarms that all ended up muted?! That is not delegation—that is a coordinated mutiny!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি তো backup alarm-এর ওপর ভরসা রেখে আগেরটা বন্ধ করেছিলাম—ওটা ছিল strategic planning!`,
      buildSpokenJudgeRebuttal: () =>
        `পরপর সব alarm বন্ধ করাকে কি strategic delegation বলে? ওটা তো সময়ানুবর্তিতার বিরুদ্ধে বিদ্রোহ!`,
    },
    {
      id: 'alarm-rude-tone',
      strategyLabel: 'Ringtone Aggression Plea',
      tone: 'audacious',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'alarm-rude',
      buildArgument: () =>
        `"The ringtone screamed at me without polite greeting, so I muted it to protect my morning mental peace."`,
      buildJudgeReaction: () =>
        `Did you expect the alarm to serve you Darjeeling tea and whisper poetry?! It was doing its constitutional duty!`,
      buildSpokenPlea: () =>
        `হুজুর, alarm-টার ringtone এত কর্কশ ছিল যে সকালের শান্তি বাঁচাতে বাধ্য হয়ে ওটাকে থামিয়েছি!`,
      buildSpokenJudgeRebuttal: () =>
        `alarm কি আপনাকে রবীন্দ্রসঙ্গীত শুনিয়ে কফি বানিয়ে দেবে? কড়া আওয়াজ করাই তো ওর চাকরি!`,
    },
    {
      id: 'alarm-distant-phone',
      strategyLabel: 'Pre-Dawn Muscle Memory',
      tone: 'baffled',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'snooze-reflex',
      buildArgument: () =>
        `"I honestly do not recall touching the phone—my subconscious ninja turned it off while my conscience was still asleep."`,
      buildJudgeReaction: () =>
        `A subconscious ninja disabling alarms! Next you will claim sleepwalking ghosts changed your ringtone volume to zero!`,
      buildSpokenPlea: () =>
        `মহারাজ, আমার সত্যি মনে নেই কখন ফোনটা বন্ধ করলাম—অচেতন অবস্থায় হাতটা নিজে থেকেই কাজ করে ফেলেছে!`,
      buildSpokenJudgeRebuttal: () =>
        `অচেতন অবস্থায় ঠিক Dismiss বাটন খুঁজে বের করে ফেললেন? আপনার হাতের নিশানা তো অদ্ভুত রকমের ভালো!`,
    },
  ],

  'food-offence': [
    {
      id: 'food-ownership-mixup',
      strategyLabel: 'Ownership Misunderstanding',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'tax-collection',
      buildArgument: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'that dish');
        const owner = ctx.targetPossessive ? `${ctx.targetPossessive} ` : 'the unattended ';
        return `"With zero name-tags or wax seals on ${owner}${item}, I honestly thought it belonged to the community!"`;
      },
      buildJudgeReaction: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'food');
        return `Since when does ${ctx.targetPossessive ? `${ctx.targetPossessive} ` : 'somebody else’s '}${item} require a passport and notarised title deed? Hands off unlabelled snacks!`;
      },
      buildSpokenPlea: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'খাবারটা');
        return `Your Honour, ${ctx.targetBn ?? 'কারোর'} নাম লেখা ছিল না—তাই সত্যিই ভেবেছিলাম ${item} সবার জন্য রাখা!`;
      },
      buildSpokenJudgeRebuttal: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'খাবার');
        return `নাম লেখা না থাকলেই যে ${item} জাতীয় সম্পত্তি হয়ে যায়, এই আইন কোন সংবিধানে পেলেন?`;
      },
    },
    {
      id: 'food-mistaken-identity',
      strategyLabel: 'Mistaken Food Identity',
      tone: 'baffled',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'food-called-me',
      buildArgument: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'snack');
        return `"From the lighting angle in the room, that ${item} looked identically like the portion I meant to buy yesterday!"`;
      },
      buildJudgeReaction: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'dish');
        return `Mistaken identity—and yet you kept eating the ${item} until only crumbs and silence remained? Most suspicious!`;
      },
      buildSpokenPlea: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'জিনিসটা');
        return `মহারাজ, ঘরের আলোয় ${item} হুবহু আমার নিজের খাবারের মতো দেখাচ্ছিল—পুরোটাই ভুল বোঝাবুঝি!`;
      },
      buildSpokenJudgeRebuttal: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'খাবারটা');
        return `ভুল বোঝাবুঝিতে প্রথম কামড় মানা যায়—কিন্তু প্লেট খালি হওয়া অবধি ${item} চিনতে পারলেন না?!`;
      },
    },
    {
      id: 'food-urgent-hunger',
      strategyLabel: 'Emergency Hunger Plea',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'quality-check',
      buildArgument: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'bite');
        return `"My blood sugar declared a state of emergency; taking that ${item} was strictly a medical survival reflex!"`;
      },
      buildJudgeReaction: (ctx) => {
        const owner = ctx.targetPossessive ? `${ctx.targetPossessive} ` : 'another citizen’s ';
        return `A medical emergency cured exclusively by ${owner}best portion?! The Royal Physician laughs into his stethoscope!`;
      },
      buildSpokenPlea: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'খাবারটা');
        return `হুজুর, খিদের জ্বালায় মাথা ঘুরছিল—স্রেফ প্রাণ বাঁচানোর তাগিদে ${item} একটু মুখে দিয়েছি!`;
      },
      buildSpokenJudgeRebuttal: (ctx) => {
        return `প্রাণ বাঁচাতে ${ctx.targetBn ?? 'অন্যের'} সবচেয়ে ভালো অংশটাই খেতে হলো? জল খেয়েও তো অপেক্ষা করা যেত!`;
      },
    },
    {
      id: 'food-poison-check',
      strategyLabel: 'Quality & Safety Inspection',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'quality-check',
      buildArgument: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'food');
        return `"I risked my own stomach testing the ${item} for excessive spice and suspicious staleness out of pure loyalty!"`;
      },
      buildJudgeReaction: () =>
        `How breathtakingly heroic—finishing the evidence cleanly so nobody else could ever judge the spice level!`,
      buildSpokenPlea: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'খাবারটা');
        return `Your Honour, আমি তো বন্ধুত্বের খাতিরে চেক করছিলাম ${item} ঠিকঠাক আছে কি না—pure quality check!`;
      },
      buildSpokenJudgeRebuttal: () =>
        `বাহ, কী মহান আত্মত্যাগ! চেক করতে করতে পুরো প্লেটটাই উধাও করে দিলেন?`,
    },
    {
      id: 'food-friendship-gst',
      strategyLabel: 'Friendship Tax Code',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'tax-collection',
      buildArgument: (ctx) => {
        const owner = ctx.targetPossessive ? `${ctx.targetPossessive} ` : 'a companion’s ';
        return `"I merely collected the customary Friendship GST on ${owner}order—every hostel treats one bite as statutory duty."`;
      },
      buildJudgeReaction: () =>
        `You levied 82% unauthorised GST without issuing a receipt! Even the Royal Treasury is outraged by that rate!`,
      buildSpokenPlea: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'খাবারটার');
        return `মহারাজ, ওটা কোনো চুরি নয়—${ctx.targetBn ?? 'বন্ধুদের'} ${item} ওপর সামান্য Friendship GST নিয়েছি!`;
      },
      buildSpokenJudgeRebuttal: () =>
        `কোনো রসিদ ছাড়াই সোজা আশি শতাংশ GST? এমন কর-ব্যবস্থা তো রাজদরবারেও নেই!`,
    },
  ],

  'academic-negligence': [
    {
      id: 'acad-syllabus-confusion',
      strategyLabel: 'Syllabus Confusion',
      tone: 'baffled',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'pdf-wouldnt-open',
      buildArgument: () =>
        `"Three separate WhatsApp groups circulated three different syllabuses—I waited for the official plot twist before reading!"`,
      buildJudgeReaction: () =>
        `And while waiting for syllabus clarity, you opened zero textbooks and memorized zero chapter titles? Case rejected!`,
      buildSpokenPlea: () =>
        `Your Honour, ক্লাসের গ্রুপে তিন রকম syllabus ঘুরছিল—সঠিকটা জানার অপেক্ষায় পড়া শুরু করতে পারিনি!`,
      buildSpokenJudgeRebuttal: () =>
        `তিন রকম syllabus-এর মধ্যে একটাও খুলে দেখেননি? কনফিউশন তো ভালো, কিন্তু বই না খোলাটা অপরাধ!`,
    },
    {
      id: 'acad-study-strategy',
      strategyLabel: 'Study Strategy Excuse',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'selective-wisdom',
      buildArgument: (ctx) =>
        `"I avoided studying too early${ctx.timeRef ? ` (${ctx.timeRef})` : ''} so my memory stays fresh with zero ancient-chapter clutter!"`,
      buildJudgeReaction: () =>
        `Fresh memory works best when facts actually enter the brain before the question paper arrives!`,
      buildSpokenPlea: () =>
        `হুজুর, আগে পড়লে পরীক্ষার সময় ভুলে যাওয়ার ভয় থাকে—তাই fresh memory ধরে রাখতে দেরি করেছি!`,
      buildSpokenJudgeRebuttal: () =>
        `আরে মশাই, মাথায় কিছু ঢোকালে তবে তো ভুলবেন! ফাঁকা মাথা কি খুব fresh থাকে?`,
    },
    {
      id: 'acad-distractions',
      strategyLabel: 'Academic Distraction Chain',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'pdf-wouldnt-open',
      buildArgument: () =>
        `"I sat down to study, cleaned my desk for focus, reorganized my highlighters, and suddenly the exam was tomorrow!"`,
      buildJudgeReaction: () =>
        `Sparkling desk, rainbow-sorted pens, empty mind—the Royal Scholar’s Association calls that decorative avoidance!`,
      buildSpokenPlea: () =>
        `মহারাজ, পড়তে বসেছিলাম—কিন্তু টেবিল গোছাতে আর highlighter সাজাতেই পুরো সময়টা বেরিয়ে গেল!`,
      buildSpokenJudgeRebuttal: () =>
        `টেবিল ঝকঝকে আর খাতা ফাঁকা? পড়ার প্রস্তুতি নিতেই যদি পরীক্ষা চলে আসে, তবে লিখবেন কী?`,
    },
    {
      id: 'acad-pressure-alchemy',
      strategyLabel: 'Deadline-Pressure Alchemy',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'diamond-pressure',
      buildArgument: () =>
        `"History proves diamonds form only under extreme overnight pressure—I was cultivating peak academic brilliance!"`,
      buildJudgeReaction: () =>
        `Googling 'important questions to skip' before sunrise produces panic, not diamonds! Overruled!`,
      buildSpokenPlea: () =>
        `Your Honour, চাপ না থাকলে নাকি হিরে তৈরি হয় না—তাই আমি শেষ রাতের pressure-এ ভরসা রেখেছিলাম!`,
      buildSpokenJudgeRebuttal: () =>
        `হিরে?! পরীক্ষার আগের রাতে 'কোন chapter বাদ দেওয়া যায়' সার্চ করাকে হিরে নয়, আতঙ্ক বলে!`,
    },
    {
      id: 'acad-missing-notes',
      strategyLabel: 'Borrowed Notes Betrayal',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'pdf-wouldnt-open',
      buildArgument: () =>
        `"I had budgeted three full days around a classmate’s promised notes, which arrived blurry, sideways, and missing Unit 2!"`,
      buildJudgeReaction: () =>
        `Delegating your semester to someone else’s upside-down PDF scans violates Academic Self-Defence!`,
      buildSpokenPlea: () =>
        `হুজুর, এক বন্ধুর নোটের ভরসায় ছিলাম—শেষ মুহূর্তে যে PDF এল, সেটা উল্টো আর ঝাপসা!`,
      buildSpokenJudgeRebuttal: () =>
        `অন্যের নোটের আশায় বসে থাকা মানে নিজের বিপদ নিজে ডেকে আনা! বইটা কিন্তু সোজাই ছিল!`,
    },
  ],

  'attendance-offence': [
    {
      id: 'att-timetable-mixup',
      strategyLabel: 'Timetable Misunderstanding',
      tone: 'baffled',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'wrong-room',
      buildArgument: () =>
        `"I read Tuesday’s timetable on the wrong weekday and sincerely concluded I had a free morning!"`,
      buildJudgeReaction: () =>
        `Reading the wrong day’s schedule does not teleport the lecturer out of the classroom! Roll-call remains violated!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি ভুল করে অন্য দিনের routine দেখে ফেলেছিলাম—ভেবেছিলাম আজ ছুটি!`,
      buildSpokenJudgeRebuttal: () =>
        `ভুল routine দেখলে তো ক্লাসের ঘণ্টা থেমে থাকে না! খাতায় আপনার নামটাই শুধু চুপ ছিল!`,
    },
    {
      id: 'att-transport-excuse',
      strategyLabel: 'Transit Conspiracy',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'wrong-room',
      buildArgument: () =>
        `"Every bus looked mysteriously full and the traffic signal turned personal—the universe blocked the campus gate!"`,
      buildJudgeReaction: () =>
        `Odd that transit conspired exclusively against your morning lecture while canteen tea arrived effortlessly!`,
      buildSpokenPlea: () =>
        `হুজুর, রাস্তার জ্যাম আর বাসের ভিড় এমনভাবে আটকে দিয়েছিল যে পৌঁছাতেই পারিনি—পুরোটাই transport issue!`,
      buildSpokenJudgeRebuttal: () =>
        `জ্যাম শুধু ক্লাসের রাস্তাতেই থাকে, অথচ ক্যান্টিনে পৌঁছাতে কোনো জ্যাম লাগে না—বড়ই রহস্যজনক!`,
    },
    {
      id: 'att-percentage-math',
      strategyLabel: 'Attendance Math Dispute',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'attendance-buffer',
      buildArgument: () =>
        `"According to my personal Excel sheet, I still had 1.4 permissible absences safely banked above the cutoff!"`,
      buildJudgeReaction: () =>
        `Spreadsheet bravery vanishes the second one unexpected holiday ruins your decimal math! Motion denied!`,
      buildSpokenPlea: () =>
        `মহারাজ, আমার হিসাব অনুযায়ী attendance percentage-এ এখনও একটু নিরাপদ জায়গা বাকি ছিল!`,
      buildSpokenJudgeRebuttal: () =>
        `এমন হিসেব কষে ক্লাস কামাই করলে যেদিন সত্যি জরুরি কাজ পড়বে, সেদিন আর কোনো মার্জিন থাকবে না!`,
    },
    {
      id: 'att-astral-presence',
      strategyLabel: 'Astral Presence Argument',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'proxy-misunderstanding',
      buildArgument: () =>
        `"Though my body was elsewhere, my academic spirit sat attentively in the third row taking mental notes!"`,
      buildJudgeReaction: () =>
        `The register records flesh-and-blood students, not ghostly scholars haunting the back bench!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি সশরীরে না থাকলেও আমার মনটা পুরোপুরি ক্লাসের ভেতরেই বসে ছিল!`,
      buildSpokenJudgeRebuttal: () =>
        `হাজিরা খাতায় মানুষের নাম ওঠে, ভূত বা অদৃশ্য মনের নয়! এই যুক্তি একদমই চলবে না!`,
    },
    {
      id: 'att-canteen-detour',
      strategyLabel: 'Accidental Canteen Detour',
      tone: 'diplomatic',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'wrong-room',
      buildArgument: () =>
        `"I stepped out solely to ask a classmate for yesterday’s notes and somehow ended up discussing geopolitics over tea!"`,
      buildJudgeReaction: () =>
        `A two-minute note request turned into a full-period tea conference! Bailiff, log that corridor detour!`,
      buildSpokenPlea: () =>
        `হুজুর, আমি তো জাস্ট নোট চাইতে বেরিয়েছিলাম—কথায় কথায় কখন যে ক্লাস পেরিয়ে গেল বুঝতেই পারিনি!`,
      buildSpokenJudgeRebuttal: () =>
        `নোট নিতে গিয়ে চা আর আড্ডার মহাসভা বসিয়ে দিলেন? ক্যান্টিনের আওয়াজ কিন্তু বাইরেও শোনা গেছে!`,
    },
  ],

  'digital-addiction': [
    {
      id: 'dig-notification-trap',
      strategyLabel: 'Notification Distraction',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'checking-notifications',
      buildArgument: (ctx) =>
        `"I only unlocked my screen to dismiss one urgent notification—then ${ctx.quantity ?? 'countless'} videos ambushed my thumb!"`,
      buildJudgeReaction: () =>
        `Clearing one notification takes three seconds, not an entire nocturnal shift staring at glowing pixels!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি শুধু একটা notification সরানোর জন্য ফোন তুলেছিলাম—তারপর স্ক্রিনটাই আমাকে আটকে ফেলল!`,
      buildSpokenJudgeRebuttal: () =>
        `একটা notification সরাতে তিন সেকেন্ড লাগে, ঘণ্টার পর ঘণ্টা reel দেখা লাগে না!`,
    },
    {
      id: 'dig-screentime-denial',
      strategyLabel: 'Screen-Time Confusion',
      tone: 'baffled',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'checking-notifications',
      buildArgument: (ctx) =>
        `"My screen-time tracker clearly miscounted—it felt like five quiet minutes${ctx.timeRef ? `, nowhere near ${ctx.timeRef}` : ''}!"`,
      buildJudgeReaction: () =>
        `The battery drained, your eyes dried out, and the clock moved forward! Your phone clock does not lie for fun!`,
      buildSpokenPlea: () =>
        `মহারাজ, আমার মনে হয় screen-time হিসাবটাই ভুল—আমার কাছে তো জাস্ট পাঁচ মিনিট মনে হয়েছিল!`,
      buildSpokenJudgeRebuttal: () =>
        `ফোনের চার্জ শেষ হয়ে গেল, রাত গড়িয়ে গেল—তবু পাঁচ মিনিট? ঘড়ি কিন্তু মিথ্যে বলছে না!`,
    },
    {
      id: 'dig-app-design',
      strategyLabel: 'Algorithmic Hostage Plea',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'algorithm-trapped',
      buildArgument: () =>
        `"The app deliberately removed natural stopping points—billion-dollar engineers designed a trap against my single sleepy thumb!"`,
      buildJudgeReaction: () =>
        `A billion-dollar trap still surrenders instantly to the humble power button! Try pressing it next time!`,
      buildSpokenPlea: () =>
        `হুজুর, অ্যাপের algorithm এমনভাবে বানানো যে আমার নিরীহ বুড়ো আঙুলকে রীতিমতো hostage করে ফেলেছিল!`,
      buildSpokenJudgeRebuttal: () =>
        `এত বড় algorithm-এর একটা ছোট্ট শত্রু আছে—নাম 'Lock Button'! ওটা চাপার সাহস হলো না?`,
    },
    {
      id: 'dig-time-check',
      strategyLabel: 'Clock-Check Detour',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'checking-notifications',
      buildArgument: () =>
        `"I picked up the device purely to verify tomorrow’s time, accidentally opened the feed, and lost diplomatic immunity!"`,
      buildJudgeReaction: () =>
        `Every citizen in Bengal knows 'checking the time' is the gateway crime to three hours of cat videos!`,
      buildSpokenPlea: () =>
        `Your Honour, সত্যি বলছি কটা বাজে দেখতেই ফোন নিয়েছিলাম—তারপর কীভাবে যে feed খুলে গেল জানি না!`,
      buildSpokenJudgeRebuttal: () =>
        `সময় দেখতে ফোন হাতে নিয়ে শেষে বিড়ালের ভিডিও দেখা? এই গল্প এই আদালত বহুবার শুনেছে!`,
    },
    {
      id: 'dig-meme-research',
      strategyLabel: 'Cultural Trend Research',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'cultural-research',
      buildArgument: () =>
        `"Staying informed on fast-moving internet culture is essential civic awareness—I was conducting unpaid social research!"`,
      buildJudgeReaction: () =>
        `Unpaid late-night scrolling is not civic research, citizen—it is digital chaos with dark circles under your eyes!`,
      buildSpokenPlea: () =>
        `মহারাজ, আধুনিক meme আর trend না জানলে আড্ডায় টিকব কী করে? আমি একটু cultural research করছিলাম!`,
      buildSpokenJudgeRebuttal: () =>
        `রাত জেগে scroll করাকে cultural research বলে না—ওটাকে পরিষ্কার screen addiction বলে!`,
    },
  ],

  'time-management': [
    {
      id: 'time-schedule-conflict',
      strategyLabel: 'Scheduling Conflict',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'bengali-standard-time',
      buildArgument: () =>
        `"Two equally urgent tasks collided in the exact same fifteen-minute window, forcing an unscheduled delay!"`,
      buildJudgeReaction: () =>
        `If getting ready collided with finding your own wallet, that is not a scheduling conflict—that is poor rehearsal!`,
      buildSpokenPlea: () =>
        `Your Honour, দুটো জরুরি কাজ একসাথে পড়ে যাওয়ায় সময়ের হিসাবটা একটু এদিক-ওদিক হয়ে গেছে!`,
      buildSpokenJudgeRebuttal: () =>
        `নিজের ঘর থেকে বেরোতে না পারাটাকে কি scheduling conflict বলে? ওটা পরিকল্পনার অভাব!`,
    },
    {
      id: 'time-optimistic-math',
      strategyLabel: 'Unrealistic Planning',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'traffic-jam',
      buildArgument: () =>
        `"I genuinely calculated travel time assuming zero red lights, zero elevators, and Olympic-speed shoelace tying!"`,
      buildJudgeReaction: () =>
        `You promised a five-minute miracle using fictional physics! Friend Minutes still contain only sixty seconds!`,
      buildSpokenPlea: () =>
        `হুজুর, আমি ভেবেছিলাম রাস্তায় কোনো সিগন্যাল পড়বে না আর চোখের পলকে পৌঁছে যাব—অতিরিক্ত আশাবাদী ছিলাম!`,
      buildSpokenJudgeRebuttal: () =>
        `রাস্তায় সিগন্যাল থাকবে না এমন ধরে হিসাব করলে তো দেরি হবেই! ঘড়ি কিন্তু আশা দিয়ে চলে না!`,
    },
    {
      id: 'time-estimate-failure',
      strategyLabel: 'Time Estimation Failure',
      tone: 'baffled',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'traffic-jam',
      buildArgument: () =>
        `"‘Almost there’ referred strictly to my emotional closeness to the venue, not my literal GPS coordinates!"`,
      buildJudgeReaction: () =>
        `Emotional proximity does not sit at a café table ordering singara while friends stare at an empty chair!`,
      buildSpokenPlea: () =>
        `মহারাজ, 'এই তো পৌঁছে গেছি' বলতে আমি মনের দূরত্ব বুঝিয়েছিলাম—রাস্তার দূরত্ব নয়!`,
      buildSpokenJudgeRebuttal: () =>
        `মনের দূরত্ব দিয়ে তো আর সময় মাপা যায় না! বন্ধুরা কিন্তু রাস্তার মোড়ে সত্যিকারের অপেক্ষায় ছিল!`,
    },
    {
      id: 'time-bst',
      strategyLabel: 'Bengali Standard Time',
      tone: 'audacious',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'bengali-standard-time',
      buildArgument: () =>
        `"I was merely honouring the ancient cultural flexibility of Bengali Standard Time—punctuality felt aggressively abrupt!"`,
      buildJudgeReaction: () =>
        `Do not drag Bengal’s proud heritage into your sock-hunting incompetence! Overruled with royal disdain!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি তো শুধু Bengali Standard Time মেনেই একটু দেরি করেছি—একদম কাঁটায় কাঁটায় আসাটা awkward লাগে!`,
      buildSpokenJudgeRebuttal: () =>
        `নিজের দেরি ঢাকার জন্য Bengali Standard Time-এর নাম নেবেন না! ওটা আমাদের ঐতিহ্য নয়, অজুহাত!`,
    },
    {
      id: 'time-dramatic-entrance',
      strategyLabel: 'Dramatic Entrance Protocol',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'dramatic-entrance',
      buildArgument: () =>
        `"Protagonists never arrive before the crowd gathers—I delayed slightly to preserve cinematic suspense!"`,
      buildJudgeReaction: () =>
        `Cinematic heroes arrive with trumpets; you arrived panting, blaming your slippers, and apologising twice!`,
      buildSpokenPlea: () =>
        `হুজুর, গল্পের হিরোরা কখনও আগে আসে না—একটু dramatic entry করার জন্যই সামান্য দেরি হয়েছে!`,
      buildSpokenJudgeRebuttal: () =>
        `হিরোরা ঘোড়ায় চড়ে আসে, আর আপনি হাঁপাতে হাঁপাতে অজুহাত নিয়ে এলেন! এটা সিনেমা নয়, আদালত!`,
    },
  ],

  'social-negligence': [
    {
      id: 'soc-comm-mixup',
      strategyLabel: 'Communication Mix-Up',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'forgot-to-send',
      buildArgument: (ctx) =>
        `"I assumed ${ctx.targetPossessive ? `${ctx.targetPossessive} ` : 'the '}update was purely rhetorical—I stayed silent out of deep respect for dramatic pauses!"`,
      buildJudgeReaction: () =>
        `Three days of dramatic pause is not politeness—it is diplomatic ghosting!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি ভেবেছিলাম মেসেজটার উত্তর না দিলেও চলবে—পুরোটাই communication misunderstanding!`,
      buildSpokenJudgeRebuttal: () =>
        `মেসেজ খুলে দেখেও চুপ থাকাকে কি ভদ্রতা বলে? ওটা তো পরিষ্কার Blue-Tick অবহেলা!`,
    },
    {
      id: 'soc-missed-message',
      strategyLabel: 'Buried Notification Excuse',
      tone: 'baffled',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'forgot-to-send',
      buildArgument: (ctx) =>
        `"The message got buried beneath seventeen family good-morning forwards before my thumbs could rescue it${ctx.timeRef ? ` (${ctx.timeRef})` : ''}!"`,
      buildJudgeReaction: () =>
        `Wait—how did a blue tick appear on a supposedly buried message?! Evidence strongly contradicts the rescue story!`,
      buildSpokenPlea: () =>
        `হুজুর, গ্রুপের এত good morning মেসেজের ভিড়ে আসল মেসেজটা একদম চাপা পড়ে গিয়েছিল!`,
      buildSpokenJudgeRebuttal: () =>
        `চাপা পড়ে গেলে মেসেজটা Seen হলো কী করে? নীল টিক কিন্তু সব সাক্ষ্য দিয়ে দিয়েছে!`,
    },
    {
      id: 'soc-battery-dead',
      strategyLabel: 'Social Battery Excuse',
      tone: 'earnest',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'social-battery-dead',
      buildArgument: () =>
        `"My social battery unexpectedly plummeted to 2%; sending a full sentence required energy reserves I lacked!"`,
      buildJudgeReaction: () =>
        `Yet you still found 98% battery to send laughing emojis inside three meme groups?! Objection overruled!`,
      buildSpokenPlea: () =>
        `মহারাজ, আমার social battery হঠাৎ একদম ২%-এ নেমে গিয়েছিল—কথা লেখার মতো শক্তিই ছিল না!`,
      buildSpokenJudgeRebuttal: () =>
        `অথচ গ্রুপ চ্যাটে meme-এ হাসতে কিন্তু পুরো শক্তি ছিল? আপনার ব্যাটারির হিসাবটা ভারি সন্দেহজনক!`,
    },
    {
      id: 'soc-telepathic-reply',
      strategyLabel: 'Mental Reply Claim',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'mentally-replied',
      buildArgument: () =>
        `"I drafted a warm, eloquent reply entirely inside my mind—my fingers merely forgot to export it to the chat!"`,
      buildJudgeReaction: (ctx) =>
        `Until your forehead sprouts a WhatsApp antenna, mental replies remain legally invisible under ${ctx.sectionCode}!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি মনে মনে দারুণ একটা উত্তর দিয়ে দিয়েছিলাম—আঙুল দিয়ে Send করাটাই শুধু বাকি ছিল!`,
      buildSpokenJudgeRebuttal: () =>
        `মনের ভেতর উত্তর দিলে অন্য মানুষ শুনবে কী করে? টেলিপ্যাথি এখনো এই আদালতের আইনে আসেনি!`,
    },
    {
      id: 'soc-unsent-draft',
      strategyLabel: 'Unsent Draft Tragedy',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'forgot-to-send',
      buildArgument: () =>
        `"I typed the entire thoughtful paragraph, got momentarily distracted, and closed the app without pressing Send!"`,
      buildJudgeReaction: () =>
        `Unsent drafts belong to folklore—neglected friends cannot read good intentions trapped inside your keyboard cache!`,
      buildSpokenPlea: () =>
        `হুজুর, পুরো উত্তরটা লিখে রেখেছিলাম—ভুল করে Send না চেপেই অ্যাপটা বন্ধ করে ফেলেছি!`,
      buildSpokenJudgeRebuttal: () =>
        `এই 'লিখেছিলাম কিন্তু Send করিনি' গল্প কলকাতার প্রতিটি চায়ের দোকানে অচল!`,
    },
  ],

  'household-offence': [
    {
      id: 'house-chore-dispute',
      strategyLabel: 'Chore Allocation Dispute',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'organized-chaos',
      buildArgument: () =>
        `"I was genuinely waiting for official confirmation on whose shift that chore belonged to—jurisdiction was unclear!"`,
      buildJudgeReaction: () =>
        `Unclear jurisdiction does not excuse letting household chores achieve geological age! Pick up a sponge!`,
      buildSpokenPlea: () =>
        `Your Honour, কাজটা আসলে কার পালা ছিল তা নিয়ে বাড়িতে একটু confusion ছিল—তাই হাত দিইনি!`,
      buildSpokenJudgeRebuttal: () =>
        `পালা নিয়ে ভাবতে ভাবতে ঘরটা তো জাদুঘর হয়ে গেল! দায়িত্ব এড়িয়ে যাওয়া চলবে না!`,
    },
    {
      id: 'house-responsibility-mixup',
      strategyLabel: 'Responsibility Mix-Up',
      tone: 'baffled',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'organized-chaos',
      buildArgument: (ctx) => {
        const item = formatEnglishPhrase(ctx.objectItem, 'chore');
        return `"I thought the ${item} was deliberately left there for soaking or airing out—touching it seemed disrespectful!"`;
      },
      buildJudgeReaction: () =>
        `Three days of 'soaking' is no longer soaking—it is establishing a permanent kitchen colony!`,
      buildSpokenPlea: () =>
        `মহারাজ, আমি ভেবেছিলাম ওটা ইচ্ছা করেই ভিজিয়ে বা ছড়িয়ে রাখা হয়েছে—ঘাঁটলে যদি বকা খাই!`,
      buildSpokenJudgeRebuttal: () =>
        `ভিজিয়ে রাখার নাম করে কয়েক দিন ফেলে রাখাটাকে কি যত্ন বলে? বাড়ির শান্তি তো ভেঙে পড়ল!`,
    },
    {
      id: 'house-domestic-negotiation',
      strategyLabel: 'Batch-Efficiency Theory',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'future-efficiency',
      buildArgument: () =>
        `"Cleaning everything in one grand weekend sprint saves both water and emotional momentum—pure domestic engineering!"`,
      buildJudgeReaction: () =>
        `Waiting until the sink or chair hits mountain elevation is not conservation—it is rebellion against tidy living!`,
      buildSpokenPlea: () =>
        `হুজুর, একবারে সব পরিষ্কার করলে জল আর সময় দুটোই বাঁচে—আমি আসলে efficiency বাড়াচ্ছিলাম!`,
      buildSpokenJudgeRebuttal: () =>
        `কাজ জমিয়ে পাহাড় বানানোকে efficiency বলে না! ওটা মা-বাবার ধৈর্য পরীক্ষা!`,
    },
    {
      id: 'house-ecosystem',
      strategyLabel: 'Chair Ecosystem Plea',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'chair-ecosystem',
      buildArgument: () =>
        `"Every item sits in a delicate, functional ecosystem—tidying it would destroy my invisible filing architecture!"`,
      buildJudgeReaction: () =>
        `That pile is seconds away from requesting its own postal pin code! Fold it before the Bench faints!`,
      buildSpokenPlea: () =>
        `Your Honour, ওটা এলোমেলো নয়—ওটা একটা delicate ecosystem, সরিয়ে ফেললে কিছু খুঁজে পাব না!`,
      buildSpokenJudgeRebuttal: () =>
        `জামাকাপড়ের স্তূপকে ecosystem বলছেন? আর দুদিন থাকলে ওটাকে UNESCO heritage ঘোষণা করতে হবে!`,
    },
    {
      id: 'house-organized-chaos',
      strategyLabel: 'Organized Chaos Doctrine',
      tone: 'earnest',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'organized-chaos',
      buildArgument: () =>
        `"To outsiders it looks messy, yet my brain maintains an exact mental map of where everything is resting!"`,
      buildJudgeReaction: () =>
        `Even a pirate map fails when you spend twenty minutes hunting for one matching sock!`,
      buildSpokenPlea: () =>
        `মহারাজ, বাইরে থেকে অগোছালো মনে হলেও আমি ঠিক জানি কোন জিনিসটা কোথায় আছে—organized chaos!`,
      buildSpokenJudgeRebuttal: () =>
        `নিজের মোজাই খুঁজে পান না, আবার organized chaos? এই তত্ত্ব আদালত খারিজ করল!`,
    },
  ],

  procrastination: [
    {
      id: 'proc-deadline-math',
      strategyLabel: 'Deadline Miscalculation',
      tone: 'baffled',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'waiting-monday',
      buildArgument: (ctx) =>
        ctx.quantity
          ? `"I miscounted the calendar and assumed ${ctx.quantity} was practically a whole lifetime away!"`
          : `"I seriously misread the calendar and assumed there was an extra hidden week between today and the deadline!"`,
      buildJudgeReaction: () =>
        `The calendar contains zero secret bonus weeks—every single day you postponed stayed stubbornly real!`,
      buildSpokenPlea: (ctx) =>
        `Your Honour, ক্যালেন্ডার দেখে ভেবেছিলাম এখনও হাতে অনেক সময় আছে—${ctx.quantity ? `${ctx.quantity} ` : ''}হিসাবটা একটু গুলিয়ে গেছে!`,
      buildSpokenJudgeRebuttal: () =>
        `ক্যালেন্ডারে তো কোনো লুকানো বাড়তি সপ্তাহ নেই! সময় ঠিকই এগিয়েছে, শুধু কাজটাই এগোয়নি!`,
    },
    {
      id: 'proc-prep-excuse',
      strategyLabel: 'Preparation Ritual Excuse',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'mood-alignment',
      buildArgument: () =>
        `"I wasn’t avoiding the task—I was building the perfect folder, playlist, and mindset to start smoothly!"`,
      buildJudgeReaction: () =>
        `Color-coded folders and inspiring playlists accomplish exactly zero percent of an actual overdue task!`,
      buildSpokenPlea: () =>
        `হুজুর, আমি কাজটা এড়াইনি—সঠিক playlist আর সুন্দর পরিবেশ গুছিয়ে তবেই শুরু করতে চেয়েছিলাম!`,
      buildSpokenJudgeRebuttal: () =>
        `পরিবেশ গোছাতে গোছাতেই deadline পেরিয়ে গেল? প্রস্তুতির নামে অলসতা চলবে না!`,
    },
    {
      id: 'proc-strategic-delay',
      strategyLabel: 'Strategic Postponement',
      tone: 'diplomatic',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'energy-saving',
      buildArgument: () =>
        `"Delaying the task gave it time to mature—I wanted to approach it with fresh perspective and calmer nerves!"`,
      buildJudgeReaction: () =>
        `Tasks do not age like fine pickles! Leaving them untouched only multiplies guilt and overdue sighs!`,
      buildSpokenPlea: () =>
        `মহারাজ, একটু পিছিয়ে রাখলে নাকি মাথা ঠান্ডা রেখে আরও ভালো কাজ করা যায়—তাই strategic delay করেছি!`,
      buildSpokenJudgeRebuttal: () =>
        `কাজ তো আচার নয় যে রোদে ফেলে রাখলে পাকবে! পিছিয়ে দিলে শুধু চিন্তাটাই বাড়ে!`,
    },
    {
      id: 'proc-monday-science',
      strategyLabel: 'Monday Launch Protocol',
      tone: 'technical',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'waiting-monday',
      buildArgument: () =>
        `"Everybody knows self-improvement and serious work are legally permitted to start only on a crisp fresh Monday!"`,
      buildJudgeReaction: () =>
        `The year offers fifty-two Mondays and you have dodged nearly all of them! Next excuse, citizen!`,
      buildSpokenPlea: () =>
        `Your Honour, আসল কাজ সবসময় নতুন সোমবার থেকেই শুরু করা উচিত—মাঝ-সপ্তাহে মন বসে না!`,
      buildSpokenJudgeRebuttal: () =>
        `বছরে বায়ান্নটা সোমবার থাকে, তার মধ্যে ক’টা কাজে লাগিয়েছেন? এই সোমবার-তত্ত্ব বাতিল!`,
    },
    {
      id: 'proc-energy-saving',
      strategyLabel: 'Kinetic Energy Reserve',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'energy-saving',
      buildArgument: () =>
        `"I was conserving peak kinetic energy today so Future-Me could unleash an unstoppable burst of productivity!"`,
      buildJudgeReaction: () =>
        `Future-You just sent a complaint letter to this Bench saying Present-You dumps everything on their desk!`,
      buildSpokenPlea: () =>
        `হুজুর, আমি শক্তি সঞ্চয় করছিলাম যাতে ভবিষ্যতের 'আমি' এক ঝটকায় সব কাজ শেষ করতে পারে!`,
      buildSpokenJudgeRebuttal: () =>
        `ভবিষ্যতের 'আপনি' নিজেই এই আদালতে নালিশ করেছেন—তাঁর ওপর সব চাপিয়ে দেওয়াটা ভারি অন্যায়!`,
    },
  ],

  'entertainment-offence': [
    {
      id: 'ent-episode-excuse',
      strategyLabel: 'Short-Episode Misjudgment',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'autoplay-trap',
      buildArgument: (ctx) =>
        `"I promised myself strictly one quick episode${ctx.quantity ? `—then ${ctx.quantity} happened` : ''} because the runtime looked innocently short!"`,
      buildJudgeReaction: () =>
        `'Just one episode' is the most frequently violated treaty in modern Bengal! Overruled!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি তো শুধু একটা ছোট্ট episode দেখতে বসেছিলাম—কখন যে পরপর এতগুলো হয়ে গেল বুঝিনি!`,
      buildSpokenJudgeRebuttal: () =>
        `'আর একটা episode'-এর ফাঁদ থেকে কেউ আজ অবধি বেরোতে পারেনি, অথচ আপনি আবারও তাতে পা দিলেন!`,
    },
    {
      id: 'ent-marathon-ambush',
      strategyLabel: 'Unexpected Marathon Ambush',
      tone: 'baffled',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'autoplay-trap',
      buildArgument: () =>
        `"The platform’s countdown fired up the next episode before my remote could find its dignity—a full marathon ambushed me!"`,
      buildJudgeReaction: () =>
        `Autoplay counts down for five entire seconds! That is plenty of time to blink, stand up, and close the lid!`,
      buildSpokenPlea: () =>
        `মহারাজ, আমি কিছু ভাবার আগেই Autoplay নিজে থেকেই পরের পর্ব চালিয়ে দিল—হঠাৎ পুরো marathon হয়ে গেল!`,
      buildSpokenJudgeRebuttal: () =>
        `Autoplay পুরো পাঁচ সেকেন্ড সময় দেয়! সেই পাঁচ সেকেন্ডে রিমোটটাকে খুঁজে পেলেন না?`,
    },
    {
      id: 'ent-plot-distraction',
      strategyLabel: 'Unresolved Plot Emergency',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'cliffhanger-fault',
      buildArgument: () =>
        `"The writers dropped a ruthless cliffhanger at minute 42—stopping without knowing who betrayed whom was emotionally cruel!"`,
      buildJudgeReaction: () =>
        `Television writers do not control your calendar! Pause the mystery and rescue your neglected responsibilities!`,
      buildSpokenPlea: () =>
        `হুজুর, ঠিক শেষ মুহূর্তে এমন cliffhanger দিল যে উত্তর না জেনে বন্ধ করাটা অসম্ভব ছিল!`,
      buildSpokenJudgeRebuttal: () =>
        `পরিচালক cliffhanger দেবেনই—তাই বলে কি নিজের সব কাজ ছেড়ে পর্দায় আটকে থাকবেন?`,
    },
    {
      id: 'ent-screenplay-study',
      strategyLabel: 'Screenplay Research Claim',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'story-analysis',
      buildArgument: () =>
        `"I wasn’t loafing around—I was studying dramatic pacing, cinematography, and subtle plot foreshadowing!"`,
      buildJudgeReaction: () =>
        `Wrapped inside a blanket with snacks within arm’s reach? Nice try, Professor Couch!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি নিছক মজা করছিলাম না—আমি গল্পের pacing আর screenplay structure লক্ষ্য করছিলাম!`,
      buildSpokenJudgeRebuttal: () =>
        `মুড়ি আর কম্বল নিয়ে screenplay গবেষণা? এই আদালতে এমন অধ্যাপকের জায়গা নেই!`,
    },
    {
      id: 'ent-spoiler-prevention',
      strategyLabel: 'Spoiler-Defence Strategy',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'cliffhanger-fault',
      buildArgument: () =>
        `"Friends were seconds away from spoiling the ending in the group chat—finishing immediately was self-protection!"`,
      buildJudgeReaction: () =>
        `Mute the group chat instead of sacrificing your entire afternoon to spoiler paranoia!`,
      buildSpokenPlea: () =>
        `মহারাজ, বন্ধুরা গ্রুপে spoiler দিয়ে দেওয়ার আগেই বাধ্য হয়ে পুরোটা দেখে শেষ করেছি—pure self-defence!`,
      buildSpokenJudgeRebuttal: () =>
        `গ্রুপটাকে mute করে দিলেই তো হতো! Spoiler বাঁচাতে গিয়ে নিজের পুরো দিনটাই নষ্ট করলেন?`,
    },
  ],

  'cha-addiction': [
    {
      id: 'cha-necessity',
      strategyLabel: 'Essential Tea Necessity',
      tone: 'technical',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'brain-fuel',
      buildArgument: (ctx) =>
        `"My cognitive engine refuses to ignite without tea${ctx.quantity ? `—${ctx.quantity} was strictly minimum startup fuel` : ''}!"`,
      buildJudgeReaction: () =>
        `A machine needs seconds to boot—you consume half a kettle and three philosophical debates just to open one file!`,
      buildSpokenPlea: (ctx) =>
        `Your Honour, চা ছাড়া আমার মগজ একদম চালু হয় না—${ctx.quantity ? `${ctx.quantity} ` : ''}ছিল নিছক startup fuel!`,
      buildSpokenJudgeRebuttal: () =>
        `কম্পিউটার দশ সেকেন্ডে চালু হয়, আর আপনার চালু হতে একটা গোটা চায়ের দোকান লাগে?`,
    },
    {
      id: 'cha-social-duty',
      strategyLabel: 'Social Tea Obligation',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'biscuit-rescue',
      buildArgument: () =>
        `"Refusing a round of fresh cha with company violates sacred Bengali hospitality—I took each cup purely for diplomacy!"`,
      buildJudgeReaction: () =>
        `Hospitality permits one polite cup, not a relentless championship streak before lunch!`,
      buildSpokenPlea: () =>
        `হুজুর, কেউ ভালোবেসে চা সাধলে তো না বলা যায় না—বাংলার ভদ্রতা রক্ষার্থেই কাপটা হাতে নিয়েছি!`,
      buildSpokenJudgeRebuttal: () =>
        `ভদ্রতা দেখাতে এক কাপ চলে—তাই বলে পরপর এত কাপ গিলে ফেললে তো ভাঁড়ের পাহাড় জমে যাবে!`,
    },
    {
      id: 'cha-energy-arg',
      strategyLabel: 'Energy & Focus Argument',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'hydration',
      buildArgument: () =>
        `"Every cup was scheduled purely to sustain calm productivity—the caffeine had noble intentions!"`,
      buildJudgeReaction: () =>
        `Noble intentions rarely leave your desk covered in clay cups and zero completed tasks!`,
      buildSpokenPlea: () =>
        `মহারাজ, কাজে মন বসানোর জন্যই একটু শক্তি দরকার ছিল—চা-টা স্রেফ focus-এর জন্য খেয়েছি!`,
      buildSpokenJudgeRebuttal: () =>
        `চা খেয়ে শক্তি বাড়ল কি না জানি না, কিন্তু আপনার টেবিলে ভাঁড়ের সংখ্যা নিশ্চিতভাবেই বেড়েছে!`,
    },
    {
      id: 'cha-biscuit-rescue',
      strategyLabel: 'Biscuit Rescue Operation',
      tone: 'audacious',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'biscuit-rescue',
      buildArgument: () =>
        `"My Marie biscuit broke mid-dip, so I needed another cup to calibrate the dipping physics properly!"`,
      buildJudgeReaction: () =>
        `Every citizen mourns a fallen biscuit, yet using biscuit grief to justify extra rounds is shameless!`,
      buildSpokenPlea: () =>
        `Your Honour, বিস্কুটটা ভেঙে চায়ের ভেতর পড়ে গিয়েছিল—ঠিকমতো ডোবানোর হিসাব মেলাতে আরেক কাপ লেগেছে!`,
      buildSpokenJudgeRebuttal: () =>
        `বিস্কুট ডোবার শোক আমরা বুঝি, কিন্তু সেই দুঃখে বারবার নতুন চা খাওয়াটা বাড়াবাড়ি!`,
    },
    {
      id: 'cha-hydration-science',
      strategyLabel: 'Hydration Science Claim',
      tone: 'baffled',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'hydration',
      buildArgument: () =>
        `"Tea is largely boiled water with aromatic leaves—legally speaking, I was diligently staying hydrated!"`,
      buildJudgeReaction: () =>
        `By that bold logic, rasmalai counts as dairy farming! Drink plain water before the Bench faints!`,
      buildSpokenPlea: () =>
        `হুজুর, চায়ে তো বেশিরভাগই জল—তাই বিজ্ঞানের ভাষায় আমি নিজেকে hydrated রাখছিলাম!`,
      buildSpokenJudgeRebuttal: () =>
        `সেই যুক্তিতে তো রসমালাইকেও দুধ খাওয়া বলা যাবে! এখনই এক গ্লাস সাদা জল খান!`,
    },
  ],

  'fridge-staring': [
    {
      id: 'frg-availability',
      strategyLabel: 'Food Availability Check',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'standards-dropped',
      buildArgument: (ctx) =>
        `"Opening the fridge${ctx.quantity ? ` ${ctx.quantity}` : ' repeatedly'} was strictly a hopeful check to see if any forgotten snack hid behind the milk!"`,
      buildJudgeReaction: () =>
        `No secret biryani grows behind the milk carton between visits! Try the bazaar instead of the hinges!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি বারবার দেখছিলাম দুধের বোতলের পেছনে কোনো পুরোনো ভালো খাবার লুকিয়ে আছে কি না!`,
      buildSpokenJudgeRebuttal: () =>
        `পাঁচ মিনিটের মধ্যে বোতলের পেছনে নতুন কোনো বিরিয়ানি জন্মায় না! বাজার না করলে ওটা ফাঁকাই থাকবে!`,
    },
    {
      id: 'frg-temperature',
      strategyLabel: 'Temperature Audit Plea',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'checking-light',
      buildArgument: () =>
        `"I was conducting a careful cooling inspection—verifying the door seal and cold airflow stayed consistent!"`,
      buildJudgeReaction: () =>
        `Repeatedly letting warm kitchen air inside defeats the very cooling audit you claim to perform!`,
      buildSpokenPlea: () =>
        `হুজুর, আমি শুধু চেক করছিলাম ফ্রিজে ঠান্ডাটা ঠিকমতো আছে কি না—pure temperature audit!`,
      buildSpokenJudgeRebuttal: () =>
        `বারবার দরজা খুলে বাইরের গরম হাওয়া ঢোকালে ঠান্ডা থাকবে কী করে? আপনার audit-ই তো আসল অপরাধ!`,
    },
    {
      id: 'frg-inventory-audit',
      strategyLabel: 'Repeated Inventory Check',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'standards-dropped',
      buildArgument: () =>
        `"Each inspection was simply a reassessment—lowering my culinary expectations one visit at a time!"`,
      buildJudgeReaction: () =>
        `By your final visit you were negotiating seriously with half a lemon and an ancient jar of pickle!`,
      buildSpokenPlea: () =>
        `মহারাজ, নতুন খাবার খুঁজছিলাম না—প্রতিবার নিজের খিদের চাহিদা একটু করে নামিয়ে দেখছিলাম কী খাওয়া যায়!`,
      buildSpokenJudgeRebuttal: () =>
        `চাহিদা নামাতে নামাতে শেষে তো একটা শুকনো লেবু আর আচারের শিশির দিকে তাকিয়ে রইলেন!`,
    },
    {
      id: 'frg-light-bulb',
      strategyLabel: 'Interior Light Verification',
      tone: 'baffled',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'checking-light',
      buildArgument: () =>
        `"I merely wanted to confirm the tiny interior bulb still clicked off cleanly—electrical safety first!"`,
      buildJudgeReaction: () =>
        `Every household in Calcutta recognizes that excuse from a mile away, and every mother sees right through it!`,
      buildSpokenPlea: () =>
        `Your Honour, আমি জাস্ট দেখছিলাম দরজা বন্ধ করলে ভেতরের ছোট্ট লাইটটা ঠিকমতো নিভে যায় কি না!`,
      buildSpokenJudgeRebuttal: () =>
        `এই 'লাইট নেভে কি না দেখছি' অজুহাতটা বাড়ির সবাই মুখস্থ জানে! নতুন কিছু বলুন!`,
    },
    {
      id: 'frg-spawn-glitch',
      strategyLabel: 'Kitchen Matrix Glitch',
      tone: 'audacious',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'spawn-glitch',
      buildArgument: () =>
        `"My optimistic subconscious hoped a culinary respawn glitch would drop fresh sweets onto the middle shelf!"`,
      buildJudgeReaction: () =>
        `This is a real kitchen, not a video game server! Nothing spawns until a human buys groceries!`,
      buildSpokenPlea: () =>
        `হুজুর, আমি আশা করছিলাম ফ্রিজের ভেতর হঠাৎ কোনো magic glitch হয়ে নতুন মিষ্টি চলে আসবে!`,
      buildSpokenJudgeRebuttal: () =>
        `ওটা রান্নাঘরের ফ্রিজ, ভিডিও গেমের সার্ভার নয়! বাজারে না গেলে ওখানে কিছু spawn হবে না!`,
    },
  ],

  'general-mischief': [
    {
      id: 'gen-contextual-harmless',
      strategyLabel: 'Harmless Intent Plea',
      tone: 'earnest',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'seemed-harmless',
      buildArgument: (ctx) =>
        ctx.isNegated
          ? `"Read my statement carefully, Your Honour: “${ctx.quotedCrime}”—I am literally explaining what I did NOT do!"`
          : `"I swear “${ctx.shortAction}” felt completely harmless and utterly logical right before it entered this courtroom!"`,
      buildJudgeReaction: (ctx) =>
        ctx.isNegated
          ? `A fair point on the record—the Bench refuses to punish a negated act, though your dramatic phrasing still earned a raised eyebrow!`
          : `Even the mildest mischief sounds suspicious once printed in giant letters on a Royal Docket! Explain “${ctx.shortAction}” further!`,
      buildSpokenPlea: (ctx) =>
        ctx.isNegated
          ? `Your Honour, আমার কথাটা মন দিয়ে শুনুন—${ctx.quotedCrime}! আমি তো বলছি কাজটা করিনি!`
          : `Your Honour, বিশ্বাস করুন—${ctx.shortAction} করার সময় ব্যাপারটা একদমই নিরীহ মনে হয়েছিল!`,
      buildSpokenJudgeRebuttal: (ctx) =>
        ctx.isNegated
          ? `ঠিক আছে, যেটা করেননি তার জন্য শাস্তি দিচ্ছি না—কিন্তু এত নাটকীয়ভাবে বলার কী দরকার ছিল?`
          : `নিরীহ মনে হলেও আদালতের নথিতে উঠলে সবকিছুই গুরুতর হয়ে যায়! এই যুক্তিতে মুক্তি মিলবে না!`,
    },
    {
      id: 'gen-curiosity',
      strategyLabel: 'Everyday Experiment Claim',
      tone: 'technical',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'mercury-retrograde',
      buildArgument: (ctx) =>
        ctx.isNegated
          ? `"I kept a strict distance from the act in “${ctx.quotedCrime}” purely to test how calm an ordinary day feels!"`
          : `"I treated “${ctx.shortAction}” as a low-budget personal experiment in human curiosity—zero mischief intended!"`,
      buildJudgeReaction: (ctx) =>
        `Curious experiments without Royal Lab clearance still keep Gobordhan busy! State your findings before the Bench!`,
      buildSpokenPlea: (ctx) =>
        ctx.isNegated
          ? `মহারাজ, আমি সচেতনভাবেই এই কাজটা থেকে দূরে ছিলাম—জাস্ট দেখছিলাম সাধারণ দিন কেমন কাটে!`
          : `মহারাজ, আমি তো শুধু কৌতূহল থেকে পরীক্ষা করছিলাম—${ctx.shortAction} করলে কী হয়!`,
      buildSpokenJudgeRebuttal: () =>
        `কোনো অনুমতি ছাড়া ব্যক্তিগত পরীক্ষা? এই আদালতে অদ্ভুত কৌতূহলেরও জবাব দিতে হয়!`,
    },
    {
      id: 'gen-precedent',
      strategyLabel: 'Neighbourhood Precedent',
      tone: 'diplomatic',
      aggravationLevel: 'Mild Contempt',
      dialogueAnchorId: 'peer-pressure',
      buildArgument: (ctx) =>
        `"Ask anyone on my street—${ctx.isNegated ? 'declaring what you avoided' : `“${ctx.shortAction}”`} happens at least twice every week!"`,
      buildJudgeReaction: () =>
        `If the whole neighbourhood marched into Rabindra Sarobar looking for Wi-Fi, would you march first? Motion denied!`,
      buildSpokenPlea: () =>
        `হুজুর, পাড়ার সবাই সপ্তাহে অন্তত দুবার এমন করে—আমি একা কোনো নতুন অপরাধ করিনি!`,
      buildSpokenJudgeRebuttal: () =>
        `পাড়ার সবাই ভুল করলে আপনিও করবেন? এই যুক্তি দাদুর আমলেও চলেনি, আজও চলবে না!`,
    },
    {
      id: 'gen-horoscope',
      strategyLabel: 'Cosmic Impulse Defence',
      tone: 'audacious',
      aggravationLevel: 'Suspiciously Philosophical',
      dialogueAnchorId: 'mercury-retrograde',
      buildArgument: () =>
        `"My morning horoscope firmly advised following spontaneous instincts—I merely obeyed the stars on record!"`,
      buildJudgeReaction: () =>
        `Your horoscope meant drink water and call your mother, not improvise questionable weekday adventures!`,
      buildSpokenPlea: () =>
        `Your Honour, আমার রাশিফলে আজ লেখা ছিল মনের কথা শুনে কাজ করতে—তাই তারাদের কথাই শুনেছি!`,
      buildSpokenJudgeRebuttal: () =>
        `রাশিফলে জল খেতে বলেছিল, আদালতে মামলা বাঁধাতে বলেনি! তারাদের ওপর দোষ চাপানো বন্ধ করুন!`,
    },
    {
      id: 'gen-overthinking',
      strategyLabel: 'Polite Overthinking Plea',
      tone: 'baffled',
      aggravationLevel: 'Maximum Outrage',
      dialogueAnchorId: 'seemed-harmless',
      buildArgument: (ctx) =>
        `"In hindsight, “${ctx.shortAction}” sounded far wiser inside my head than it does read aloud by a Royal Announcer!"`,
      buildJudgeReaction: () =>
        `Everything sounds noble inside your own head until Shyamal bellows it through the mahogany courtroom!`,
      buildSpokenPlea: () =>
        `মহারাজ, মাথার ভেতর ভাবতে ভাবতে আইডিয়াটা দারুণ লেগেছিল—এখানে জোরে শুনে নিজেরই কেমন লাগছে!`,
      buildSpokenJudgeRebuttal: () =>
        `নিজের মনের ভেতর সব কিছুই দারুণ লাগে—কিন্তু রাজদরবারে পড়লে আসল সত্যটা বেরিয়ে পড়ে!`,
    },
  ],
};

/**
 * Selects 3 distinct, contrasting, context-aware DefenceOptions for a trial case.
 * - Uses deterministic hashing of category + normalized confession + factual details so
 *   different confessions inside the same category rotate to distinct strategy subsets.
 * - Always aims for 3 distinct aggravation/tone profiles so the user gets genuine variety.
 * - Never invents facts that were not present in the submitted confession.
 */
export function buildTrialDefences(
  statute: StatuteDefinition,
  analysis: CrimeAnalysisResult,
  rawCrime: string,
  variationSeed = 0
): DefenceOption[] {
  const pool =
    DEFENCE_STRATEGY_POOL[statute.categoryId] ??
    DEFENCE_STRATEGY_POOL['general-mischief'];
  const ctx = buildDefenceContext(statute, analysis, rawCrime);

  const seedStr = `${statute.categoryId}|${analysis.normalizedCrime}|${ctx.target ?? ''}|${ctx.objectItem ?? ''}|${ctx.quantity ?? ''}|${variationSeed}`;
  const hash = fnv1aHash(seedStr);

  // Deterministically shuffle pool using LCG derived from the hash
  const ranked = pool
    .map((bp, idx) => {
      const itemHash = fnv1aHash(`${hash}:${bp.id}:${idx}`);
      return { bp, sortKey: itemHash };
    })
    .sort((a, b) => a.sortKey - b.sortKey)
    .map((item) => item.bp);

  // Pick 3 strategies preferring distinct aggravation levels and tones
  const picked: DefenceStrategyBlueprint[] = [];
  const usedTones = new Set<DefenceTone>();
  const usedAggravations = new Set<DefenceOption['aggravationLevel']>();

  for (const bp of ranked) {
    if (picked.length >= 3) break;
    if (!usedAggravations.has(bp.aggravationLevel) && !usedTones.has(bp.tone)) {
      picked.push(bp);
      usedAggravations.add(bp.aggravationLevel);
      usedTones.add(bp.tone);
    }
  }
  for (const bp of ranked) {
    if (picked.length >= 3) break;
    if (!picked.some((p) => p.id === bp.id) && !usedTones.has(bp.tone)) {
      picked.push(bp);
      usedTones.add(bp.tone);
    }
  }
  for (const bp of ranked) {
    if (picked.length >= 3) break;
    if (!picked.some((p) => p.id === bp.id)) {
      picked.push(bp);
    }
  }

  return picked.map((bp) => ({
    id: bp.id,
    strategyLabel: bp.strategyLabel,
    tone: bp.tone,
    aggravationLevel: bp.aggravationLevel,
    dialogueAnchorId: bp.dialogueAnchorId,
    argument: bp.buildArgument(ctx),
    judgeReaction: bp.buildJudgeReaction(ctx),
    spokenPlea: bp.buildSpokenPlea(ctx),
    spokenJudgeRebuttal: bp.buildSpokenJudgeRebuttal(ctx),
  }));
}
