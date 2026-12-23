import { CategoryDialoguePack } from '../dialogueTypes';

export const CATEGORY_PACKS_PART_1: Record<string, CategoryDialoguePack> = {
  'sleep-negligence': {
    announcerIntro: [
      {
        id: 'sleep-ann-1',
        text: 'মহামান্য আদালতে হাজির করা হচ্ছে এক ভয়ংকর Time Thief! {crimeNote} নিয়ে গোটা পাড়া স্তব্ধ!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/sleep_intro_1',
      },
      {
        id: 'sleep-ann-2',
        text: 'Breaking News! সূর্য উঠে গেলেও {name} তখনও লেপ মুড়ি দিয়ে ঘুমের রাজ্যে ছিলেন—{crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/sleep_intro_2',
      },
      {
        id: 'sleep-ann-3',
        text: 'সকালবেলায় কাকেরা ডেকে হয়রান, দুধওয়ালা ফিরে গেল—অথচ {name} তখনও নাক ডেকেই যাচ্ছেন: {crimeNote}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/sleep_intro_3',
      },
      {
        id: 'sleep-ann-4',
        text: 'শুনুন, শুনুন! আজকের মামলার প্রধান আসামি বিছানার প্রতি অতিরিক্ত ভালোবাসা দেখিয়ে ধরা পড়েছেন—{crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/sleep_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'sleep-chg-1',
        text: 'দপ্তরের নথি খুলছি! {sectionCode} — “{actTitle}” অনুযায়ী {name}-এর বিরুদ্ধে আনুষ্ঠানিক অভিযোগ দায়ের হলো!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/sleep_chg_1',
      },
      {
        id: 'sleep-chg-2',
        text: 'সকালের রোদ চুরির গুরুতর মামলা! {sectionCode}-এর পাতা থেকে সরাসরি পড়ে শোনাচ্ছি চার্জশিট!',
        emotion: 'excited',
        voiceAssetId: 'announcer/sleep_chg_2',
      },
      {
        id: 'sleep-chg-3',
        text: 'মনোযোগ দিন! {timeNote} পর্যন্ত বিছানায় অবস্থান করার কারণে {sectionCode} ধারায় বিচার শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/sleep_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'sleep-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী আপনি morning sunlight চুরি করেছেন! {crimeNote}—এর কী জবাব দেবেন?',
        emotion: 'shocked',
        voiceAssetId: 'judge/sleep_charge_1',
      },
      {
        id: 'sleep-judge-q2',
        text: 'অবিশ্বাস্য! সকাল গড়িয়ে গেল আর আপনি পাশ ফিরে ঘুমোলেন? আমার ধৈর্য পরীক্ষা করবেন না—speak up!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/sleep_charge_2',
      },
      {
        id: 'sleep-judge-q3',
        text: 'বাহ, দারুণ! গোটা শহর কাজে বেরিয়ে গেল, আর আপনি বালিশ জড়িয়ে মহা-সম্মেলন করছেন? কারণটা বলুন!',
        emotion: 'angry',
        voiceAssetId: 'judge/sleep_charge_3',
      },
      {
        id: 'sleep-judge-q4',
        text: 'আমার বয়সেও আমি সূর্যের আগে উঠি! আর আপনি {timeNote} ঘুমোলেন? {sectionCode} কী বলে জানেন?',
        emotion: 'suspicious',
        voiceAssetId: 'judge/sleep_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'sleep-def-c1',
        text: 'Your Honour, আমি শুধু আর একটু চোখ বন্ধ করেছিলাম! সত্যি বলছি, সময় কখন বেরিয়ে গেল বুঝিনি!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/sleep_plea_1',
      },
      {
        id: 'sleep-def-c2',
        text: 'হুজুর, আমি তো উঠতে যাচ্ছিলাম… কিন্তু বালিশটা একদম leave করতে চাইল না!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/sleep_plea_2',
      },
      {
        id: 'sleep-def-c3',
        text: 'মহারাজ, আজকাল সকালগুলো কেমন যেন তাড়াতাড়ি চলে আসে—আমি একটুও দোষী নই!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/sleep_plea_3',
      },
      {
        id: 'sleep-def-c4',
        text: 'আসলে কাল রাতে খুব ক্লান্ত ছিলাম হুজুর… একটু বেশি ঘুমিয়ে পড়েছি, মাফ করে দিন!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/sleep_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'sleep-bai-c1',
        text: 'হুজুর, আসামির সেই “আর একটু” ঘুম অনেকক্ষণ গড়িয়ে গেছে! আমার পকেট ঘড়িও লজ্জা পেয়ে থেমে গেছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/sleep_comment_1',
      },
      {
        id: 'sleep-bai-c2',
        text: 'মহারাজ, আমি কি তাহলে ওই পাশবালিশটাকেও witness হিসেবে কাঠগড়ায় ডাকব?',
        emotion: 'confused',
        voiceAssetId: 'bailiff/sleep_comment_2',
      },
      {
        id: 'sleep-bai-c3',
        text: 'সত্যি বলতে হুজুর, আসামির চোখে এখনও একটু ঘুমের ছাপ লেগে আছে—জল ছিটিয়ে দেব নাকি?',
        emotion: 'alert',
        voiceAssetId: 'bailiff/sleep_comment_3',
      },
      {
        id: 'sleep-bai-c4',
        text: 'লিখে রাখলাম, মহারাজ! {sectionCode}-এ সকাল হারানোর এমন নিখুঁত কেস কমই দেখেছি!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/sleep_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'sleep-bai-max-1',
          text: 'হুজুর, স্বপ্নের নাকি কূটনৈতিক গুরুত্ব ছিল! ওটা কি বিদেশ মন্ত্রকে পাঠিয়ে দেব?',
          emotion: 'nervous',
          voiceAssetId: 'bailiff/sleep_max_1',
        },
        {
          id: 'sleep-bai-max-2',
          text: 'মহারাজ, আসামির কথা শুনে আমার লাঠিটাও কাঁপছে—এমন আজব যুক্তি তো কখনও শুনিনি!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/sleep_max_2',
        },
      ],
      philosophical: [
        {
          id: 'sleep-bai-phil-1',
          text: 'মহারাজ, বিছানার gravity নিয়ে আসামি যে theory দিল, তাতে আমারও একটু ঘুম-ঘুম পাচ্ছে!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/sleep_phil_1',
        },
        {
          id: 'sleep-bai-phil-2',
          text: 'হুজুর, তাহলে কি মাধ্যাকর্ষণ শক্তির নামেও একটা সমন জারি করতে হবে?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/sleep_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'sleep-bai-mild-1',
          text: 'হুজুর, রিসার্চের নামে খাতায় কিন্তু একফোঁটা ঘুমের দাগ পাওয়া গেছে… ভারি সন্দেহজনক!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/sleep_mild_1',
        },
        {
          id: 'sleep-bai-mild-2',
          text: 'মহারাজ, এমন বৈজ্ঞানিক গবেষণা করলে তো আমার বাড়ির বিড়ালও নোবেল পেয়ে যেত!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/sleep_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'bed-detained': [
        {
          id: 'sleep-def-bed-1',
          text: 'হুজুর, দোষ আমার না—বিছানাটা আমাকে ছাড়তেই চাইছিল না! Pure gravitational force!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/sleep_bed_excuse',
          archetype: 'blame-circumstance',
        },
        {
          id: 'sleep-def-bed-2',
          text: 'Your Honour, লেপ আর বালিশ মিলে ষড়যন্ত্র করে আমাকে আটকে রেখেছিল—আমি নিরুপায়!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/sleep_bed_excuse_2',
          archetype: 'absurd-creative',
        },
      ],
      'time-research': [
        {
          id: 'sleep-def-res-1',
          text: 'Your Honour, আমি ঘুমোচ্ছিলাম না—আমি time perception নিয়ে deep scientific research করছিলাম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/sleep_research_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'sleep-def-res-2',
          text: 'মহারাজ, চোখ বন্ধ করে সময়ের গতি মাপাটা আমার ব্যক্তিগত পরীক্ষা ছিল—এটা অলসতা নয়!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/sleep_research_excuse_2',
          archetype: 'technical-philosophical',
        },
      ],
      'dream-unfinished': [
        {
          id: 'sleep-def-drm-1',
          text: 'Your Honour, একটা জরুরি diplomatic dream চলছিল—মাঝপথে উঠলে protocol ভেঙে যেত!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/sleep_dream_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'sleep-def-drm-2',
          text: 'হুজুর, স্বপ্নের ক্লাইম্যাক্সে পৌঁছে গেছিলাম—না দেখে উঠে পড়াটা কি উচিত হতো?',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/sleep_dream_excuse_2',
          archetype: 'innocent',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'bed-detained': [
        {
          id: 'sleep-j-bed-1',
          text: 'Objection! বিছানারও কি কোনো legal responsibility আছে নাকি? Bailiff, ওই পাশবালিশটাকে এখনই arrest করো!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/sleep_bed_rebuttal',
        },
        {
          id: 'sleep-j-bed-2',
          text: 'বাহ! তুলো আর চাদরের ঘাড়ে দোষ চাপাচ্ছেন? বৃহস্পতির চেয়েও ভারী আপনার ওই তোশকটা নাকি?',
          emotion: 'angry',
          voiceAssetId: 'judge/sleep_bed_rebuttal_2',
        },
      ],
      'time-research': [
        {
          id: 'sleep-j-res-1',
          text: 'Research?! নোটবুকে লালার দাগ নিয়ে research?! আইনস্টাইনও দুপুরে ঘুমোননি—আপনার degree বাতিল!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/sleep_research_rebuttal',
        },
        {
          id: 'sleep-j-res-2',
          text: 'ঘুমের মধ্যে বিজ্ঞানের চর্চা! তাহলে তো পাড়ার অলস কুকুরটাও পদার্থবিদ! চুপ করুন!',
          emotion: 'angry',
          voiceAssetId: 'judge/sleep_research_rebuttal_2',
        },
      ],
      'dream-unfinished': [
        {
          id: 'sleep-j-drm-1',
          text: 'Diplomatic dream?! বালিশের তলায় পায়রার প্রধানমন্ত্রী treaty সই না করলে এই summit আমি মানছি না!',
          emotion: 'angry',
          voiceAssetId: 'judge/sleep_dream_rebuttal',
        },
        {
          id: 'sleep-j-drm-2',
          text: 'স্বপ্নের ক্লাইম্যাক্স! আপনার বাস্তব জীবনের ক্লাইম্যাক্সটা কিন্তু এখন আমার হাতুড়ির তলায়!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/sleep_dream_rebuttal_2',
        },
      ],
    },
  },

  'alarm-negligence': {
    announcerIntro: [
      {
        id: 'alarm-ann-1',
        text: 'সাবধান! এক নিরীহ alarm clock-এর প্রতি চরম অবিচার—{crimeNote}! কাঠগড়ায় {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/alarm_intro_1',
      },
      {
        id: 'alarm-ann-2',
        text: 'Breaking News! ভোরবেলায় কর্তব্যরত alarm-কে নিষ্ঠুরভাবে চুপ করানোর অভিযোগে হাজির {name}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/alarm_intro_2',
      },
      {
        id: 'alarm-ann-3',
        text: 'শোকসংবাদ! একটা বিশ্বস্ত ঘড়ি গলা ফাটিয়ে ডেকেও বাঁচাতে পারল না {name}-এর রুটিন—{crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/alarm_intro_3',
      },
      {
        id: 'alarm-ann-4',
        text: 'শুনুন! ঘড়ির কাঁটা কাঁপছে, রিংটোন কাঁদছে—আজকের তাজা মামলা: {crimeNote}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/alarm_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'alarm-chg-1',
        text: 'আনুষ্ঠানিক ঘোষণা! {sectionCode} — “{actTitle}” অনুযায়ী নিরীহ ঘড়ি অবহেলার বিচার শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/alarm_chg_1',
      },
      {
        id: 'alarm-chg-2',
        text: 'অভিযোগপত্র পাঠ করছি: snooze বোতামে অত্যাচার চালানোর দায়ে {sectionCode} ধারা প্রযোজ্য!',
        emotion: 'excited',
        voiceAssetId: 'announcer/alarm_chg_2',
      },
      {
        id: 'alarm-chg-3',
        text: 'রাজার দপ্তর থেকে নির্দেশ এল—{name}-এর বিরুদ্ধে {sectionCode}-এ কঠোর শুনানি হবে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/alarm_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'alarm-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী নিরীহ alarm-কে snooze বা ignore করা গুরুতর অপরাধ! কেন করলেন?',
        emotion: 'angry',
        voiceAssetId: 'judge/alarm_charge_1',
      },
      {
        id: 'alarm-judge-q2',
        text: 'alarm clock বেচারা প্রাণপণে ডাকল, আর আপনি নির্দয়ভাবে বন্ধ করে দিলেন? মনটা কি পাথরের নাকি?',
        emotion: 'suspicious',
        voiceAssetId: 'judge/alarm_charge_2',
      },
      {
        id: 'alarm-judge-q3',
        text: 'নিজেই সময় ঠিক করলেন, নিজেই আবার সেটাকে চুপ করিয়ে দিলেন—এটা কী ধরনের নাটক, শুনতে চাই!',
        emotion: 'angry',
        voiceAssetId: 'judge/alarm_charge_3',
      },
      {
        id: 'alarm-judge-q4',
        text: 'আমার আমলে একটা পেতলের ঘড়ি বাজলেই সারা বাড়ি উঠে পড়ত! আর আপনার ফোনের এত দুরবস্থা?',
        emotion: 'shocked',
        voiceAssetId: 'judge/alarm_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'alarm-def-c1',
        text: 'Your Honour, ঘুমের ঘোরে হাতটা নিজে থেকেই snooze-এ চলে গিয়েছিল—আমি কিচ্ছু বুঝতে পারিনি!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/alarm_plea_1',
      },
      {
        id: 'alarm-def-c2',
        text: 'হুজুর, আমি তো ওই শব্দটাকে স্বপ্নের ব্যাকগ্রাউন্ড মিউজিক ভেবে উপভোগ করছিলাম!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/alarm_plea_2',
      },
      {
        id: 'alarm-def-c3',
        text: 'আরে মহারাজ, সকালে হঠাৎ অমন চিৎকার করলে হার্টফেল হবে না? আমি শুধু ভলিউম কমিয়েছিলাম!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/alarm_plea_3',
      },
      {
        id: 'alarm-def-c4',
        text: 'সত্যি বলছি, আর একবারও ignore করব না—আজকের মতো ঘড়িটাকে শান্ত হতে বলুন!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/alarm_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'alarm-bai-c1',
        text: 'হুজুর, ফোনটাকে আজ Witness Box-এ ডেকে আনা উচিত—বেচারা ভীষণ অপমানিত হয়েছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/alarm_comment_1',
      },
      {
        id: 'alarm-bai-c2',
        text: 'মহারাজ, আমার ঘরের পুরোনো অ্যালার্মটাও এই খবর শুনে ভয়ে টিকটিক করা বন্ধ করে দিয়েছে!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/alarm_comment_2',
      },
      {
        id: 'alarm-bai-c3',
        text: 'খাতায় নোট করলাম: আসামি snooze বাটনটাকে তবলার মতো ব্যবহার করেছেন!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/alarm_comment_3',
      },
      {
        id: 'alarm-bai-c4',
        text: 'হুজুর, {sectionCode} অনুযায়ী ঘড়ির ব্যাটারিও তো ক্ষতিপূরণ দাবি করতে পারে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/alarm_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'alarm-bai-max-1',
          text: 'হুজুর, আসামি বলছে alarm-টাই নাকি বাজেনি! আমি কি ফোনের আওয়াজটা পরীক্ষা করব?',
          emotion: 'alert',
          voiceAssetId: 'bailiff/alarm_max_1',
        },
        {
          id: 'alarm-bai-max-2',
          text: 'এত বড় মিথ্যে! ঘড়িটা বেচারা কেঁদেই ফেলত কথা বলতে পারলে!',
          emotion: 'nervous',
          voiceAssetId: 'bailiff/alarm_max_2',
        },
      ],
      philosophical: [
        {
          id: 'alarm-bai-phil-1',
          text: 'মহারাজ, ringtone নাকি emotionally disrespectful ছিল—এমন অভিযোগ তো আগে দেখিনি!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/alarm_phil_1',
        },
        {
          id: 'alarm-bai-phil-2',
          text: 'হুজুর, তবে কি কাল থেকে সকালবেলায় রবীন্দ্রসংগীত বাজিয়ে ডাকতে হবে?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/alarm_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'alarm-bai-mild-1',
          text: 'হুজুর, snooze টেপাকে নাকি “self-defence” বলছে—কিন্তু আক্রমণটা কে করল?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/alarm_mild_1',
        },
        {
          id: 'alarm-bai-mild-2',
          text: 'মহারাজ, ঘুমের মধ্যে হাত যদি এতটাই বুদ্ধিমান হয়, তবে নিজে উঠে চা বানায় না কেন?',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/alarm_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'alarm-never-rang': [
        {
          id: 'alarm-def-never-1',
          text: 'Your Honour, সত্যি বলছি—সেদিন আমার alarm-টা একদমই বাজেনি!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/alarm_never_excuse',
          archetype: 'blame-circumstance',
        },
        {
          id: 'alarm-def-never-2',
          text: 'হুজুর, নিশ্চয়ই ফোনের স্পিকারের গলা বসে গিয়েছিল—আমি একেবারে নির্দোষ!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/alarm_never_excuse_2',
          archetype: 'innocent',
        },
      ],
      'snooze-reflex': [
        {
          id: 'alarm-def-ref-1',
          text: 'হুজুর, আমার হাতটা pure self-defence-এ snooze বাটনে পড়ে গিয়েছিল!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/alarm_reflex_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'alarm-def-ref-2',
          text: 'Your Honour, ওটা আমার চেতন মনের কাজ নয়—আঙুলের পুরোনো অভ্যাসমাত্র!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/alarm_reflex_excuse_2',
          archetype: 'nervous-admission',
        },
      ],
      'alarm-rude': [
        {
          id: 'alarm-def-rude-1',
          text: 'Your Honour, ওই ringtone-টা সকালে বড্ড rude শোনাচ্ছিল—একদম emotionally disrespectful!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/alarm_rude_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'alarm-def-rude-2',
          text: 'মহারাজ, ভদ্রভাবে না ডাকলে কি কারও ঘুম ভাঙে? ওটা খুবই কর্কশ আওয়াজ ছিল!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/alarm_rude_excuse_2',
          archetype: 'blame-other',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'alarm-never-rang': [
        {
          id: 'alarm-j-never-1',
          text: 'Nonsense! ফরেনসিক ঘড়ি বিশেষজ্ঞ দেখেছেন আপনার alarm বেজে বেজে শেষে হতাশায় চুপ করেছে! Order!',
          emotion: 'angry',
          voiceAssetId: 'judge/alarm_never_rebuttal',
        },
        {
          id: 'alarm-j-never-2',
          text: 'ফোন বাজেনি নাকি আপনিই বালিশ চাপা দিয়ে তার মুখ বন্ধ করেছিলেন? এই গল্প এখানে চলবে না!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/alarm_never_rebuttal_2',
        },
      ],
      'snooze-reflex': [
        {
          id: 'alarm-j-ref-1',
          text: 'একটা ছোট্ট ঘড়ির শব্দের বিরুদ্ধে self-defence?! এরপর তো বলবেন সকালের রোদ আপনাকে ambush করেছে!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/alarm_reflex_rebuttal',
        },
        {
          id: 'alarm-j-ref-2',
          text: 'আঙুল আপনার নিয়ন্ত্রণে নেই? তবে তো খাতায় সই করার আগেও সাবধান থাকতে হবে!',
          emotion: 'angry',
          voiceAssetId: 'judge/alarm_reflex_rebuttal_2',
        },
      ],
      'alarm-rude': [
        {
          id: 'alarm-j-rude-1',
          text: 'Disrespectful?! ওটা নিজের সাংবিধানিক দায়িত্ব পালন করছিল! পছন্দ না হলে সুর বদলান, ঘড়ি খুন করবেন না!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/alarm_rude_rebuttal',
        },
        {
          id: 'alarm-j-rude-2',
          text: 'সকালের ডাক কি সানাই বাজিয়ে হবে? আমি তো চিল্লালেও আপনার ঘুম ভাঙত না!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/alarm_rude_rebuttal_2',
        },
      ],
    },
  },

  'food-offence': {
    announcerIntro: [
      {
        id: 'food-ann-1',
        text: 'সাবধান! {targetNote} {objectNote} নিয়ে ভয়ংকর culinary ঘটনা! হাজির করা হচ্ছে {name}-কে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/food_intro_1',
      },
      {
        id: 'food-ann-2',
        text: 'আজকের মামলা শুনে পেট আর মন দুটোই কেঁপে উঠবে! {crimeNote}—এ এক চরম রসনাতত্ত্বিক অপরাধ!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/food_intro_2',
      },
      {
        id: 'food-ann-3',
        text: 'জরুরি খাদ্য সতর্কতা! চোখের পলকে গায়েব হয়ে গেছে {targetNote} {objectNote}—অভিযুক্ত {name}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/food_intro_3',
      },
      {
        id: 'food-ann-4',
        text: 'খাবারের প্লেটে বড়সড় ডাকাতি! বিস্তারিত শুনতে থাকুন: {crimeNote}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/food_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'food-chg-1',
        text: 'ভোজনরসিক আদালত! {sectionCode} — “{actTitle}” অনুযায়ী {objectNote} সংক্রান্ত অভিযোগ পড়া হচ্ছে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/food_chg_1',
      },
      {
        id: 'food-chg-2',
        text: 'অনুমতি ছাড়া {targetNote} {objectNote} চেখে দেখার দায়ে {sectionCode} ধারা জারি হলো!',
        emotion: 'excited',
        voiceAssetId: 'announcer/food_chg_2',
      },
      {
        id: 'food-chg-3',
        text: 'খাদ্য দপ্তরের ফাইল বলছে—এটা সাধারণ ক্ষুধা নয়, {sectionCode}-এর গুরুতর লঙ্ঘন!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/food_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'food-judge-q1',
        text: 'Order! {objectNote} নিয়ে {sectionCode}-এ গুরুতর অভিযোগ! {crimeNote}—কী বলবেন?',
        emotion: 'angry',
        voiceAssetId: 'judge/food_charge_1',
      },
      {
        id: 'food-judge-q2',
        text: 'একটুকুও লজ্জা নেই? প্লেট খালি করে বলছেন শুধু taste করেছিলেন? জবাব দিন!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/food_charge_2',
      },
      {
        id: 'food-judge-q3',
        text: 'অন্যের খাবারের ওপর এই সূক্ষ্ম হামলা! আপনার হাত কি অনুমতি নিতে ভুলে গিয়েছিল?',
        emotion: 'angry',
        voiceAssetId: 'judge/food_charge_3',
      },
      {
        id: 'food-judge-q4',
        text: 'উফ, খাবারের নাম শুনে আমারও খিদে পাচ্ছে—মানে, চুপ করুন! আগে সাফাই দিন!',
        emotion: 'shocked',
        voiceAssetId: 'judge/food_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'food-def-c1',
        text: 'Your Honour, আমি কিন্তু চুরি করিনি! জাস্ট একটু taste করছিলাম, বিশ্বাস করুন!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/food_plea_1',
      },
      {
        id: 'food-def-c2',
        text: 'হুজুর, {objectNote}-এর গন্ধটা এত ভালো ছিল যে হাত আপনাআপনিই এগিয়ে গেল—আমি innocent!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/food_plea_2',
      },
      {
        id: 'food-def-c3',
        text: 'আরে মহারাজ, খাবার নষ্ট হওয়া তো পাপ! আমি শুধু সমাজসেবা করছিলাম!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/food_plea_3',
      },
      {
        id: 'food-def-c4',
        text: 'সত্যি বলছি, এক চামচ খেয়ে থামতে চেয়েছিলাম… কিন্তু চামচটা বড্ড বেয়াড়া ছিল!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/food_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'food-bai-c1',
        text: 'হুজুর, বাটিতে এখন শুধু দুটো crumbs আর অশ্রুজল পড়ে আছে… {sectionCode}-এর বড় case!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/food_comment_1',
      },
      {
        id: 'food-bai-c2',
        text: 'মহারাজ, {objectNote}-এর কথা শুনে আমার নিজেরও পেট ডাকছে… সরি, আবার গম্ভীর হচ্ছি!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/food_comment_2',
      },
      {
        id: 'food-bai-c3',
        text: 'হুজুর, প্রমাণ হিসেবে একটা খালি চামচ বাজেয়াপ্ত করেছি—খোলসটাও বেশ চকচকে!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/food_comment_3',
      },
      {
        id: 'food-bai-c4',
        text: 'আসল মালিক {targetNote} মুখটা দেখলে সত্যিই মায়া লাগে, মহারাজ!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/food_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'food-bai-max-1',
          text: 'হুজুর, অন্যের প্রাণ বাঁচাতেই নাকি সব {objectNote} খেয়ে টেস্ট করেছে! কী মহান ত্যাগ!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/food_max_1',
        },
        {
          id: 'food-bai-max-2',
          text: 'মহারাজ, এমনভাবে নিজের পেট ভরে অন্যকে রক্ষা করার নিয়ম তো আমাদের খাতায় নেই!',
          emotion: 'nervous',
          voiceAssetId: 'bailiff/food_max_2',
        },
      ],
      philosophical: [
        {
          id: 'food-bai-phil-1',
          text: 'কিন্তু মহারাজ, {objectNote} কি সত্যি বাংলায় কথা বলে? আমি তো কখনও শুনিনি!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/food_phil_1',
        },
        {
          id: 'food-bai-phil-2',
          text: 'হুজুর, খাবার যদি সত্যি ডাকে, তবে আমার টিফিনবক্সটা তো রোজ আমাকে গান শোনাত!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/food_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'food-bai-mild-1',
          text: 'হুজুর, ১৮ পার্সেন্ট GST বলে কি এতটা {objectNote} তুলে নেওয়া যায়?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/food_mild_1',
        },
        {
          id: 'food-bai-mild-2',
          text: 'মহারাজ, আমার হিসেবে আসামি কোনো রসিদও দেয়নি—পুরো বেআইনি কর আদায়!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/food_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'quality-check': [
        {
          id: 'food-def-qual-1',
          text: 'Your Honour, আমি শুধু check করছিলাম {objectNote}-এ কোনো problem আছে কিনা—Pure duty!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/food_quality_excuse',
          archetype: 'innocent',
        },
        {
          id: 'food-def-qual-2',
          text: 'হুজুর, আমি নিজের ঝুঁকি নিয়ে নুন-ঝাল ঠিক আছে কিনা পরীক্ষা করেছি—এটা তো উপকার!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/food_quality_excuse_2',
          archetype: 'absurd-creative',
        },
      ],
      'food-called-me': [
        {
          id: 'food-def-call-1',
          text: 'হুজুর, {objectNote}-টা ঠান্ডা হয়ে যাচ্ছিল আর আমাকে ডেকে বলল, “প্লিজ খেয়ে নাও!” আমি না বলতে পারিনি!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/food_called_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'food-def-call-2',
          text: 'Your Honour, প্লেটের দিকে তাকিয়ে আমার মনটা গলে গেল—ওই খাবারটা ভীষণ একা লাগছিল!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/food_called_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
      'tax-collection': [
        {
          id: 'food-def-gst-1',
          text: 'Your Honour, ওটা তো standard Friendship GST—১৮% tax আর একটু handling charge!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/food_gst_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'food-def-gst-2',
          text: 'মহারাজ, {targetNote} খাবার থেকে এক-দুটো কামড় নেওয়াটা তো অলিখিত সংবিধান!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/food_gst_excuse_2',
          archetype: 'overconfident',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'quality-check': [
        {
          id: 'food-j-qual-1',
          text: 'বাহ! সুরক্ষার নাম করে ভালো অংশগুলো নিজেই সাফ করে দিলেন? Unbelievable audacity!',
          emotion: 'angry',
          voiceAssetId: 'judge/food_quality_rebuttal',
        },
        {
          id: 'food-j-qual-2',
          text: 'গুণমান পরীক্ষা করতে হলে একটুখানি মুখে দেয়—প্লেটটা চকচকে করে মুছে ফেলে না!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/food_quality_rebuttal_2',
        },
      ],
      'food-called-me': [
        {
          id: 'food-j-call-1',
          text: 'এখন দেখি খাবারও বাংলায় বক্তৃতা দেয়! থামুন, শুনতে শুনতে আমার নিজেরও খিদে পেয়ে যাচ্ছে! Order!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/food_called_rebuttal',
        },
        {
          id: 'food-j-call-2',
          text: 'খাবারের ডাকে সাড়া দিয়েছেন? তবে আমার এই হাতুড়ির ডাকেও সাড়া দিতে প্রস্তুত থাকুন!',
          emotion: 'angry',
          voiceAssetId: 'judge/food_called_rebuttal_2',
        },
      ],
      'tax-collection': [
        {
          id: 'food-j-gst-1',
          text: 'Invoice ছাড়াই এত heavy Friendship GST?! Royal Treasury-ও এমন tax বসায় না!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/food_gst_rebuttal',
        },
        {
          id: 'food-j-gst-2',
          text: 'অলিখিত সংবিধান! আজ আমি লিখিত রায়ে আপনার ওই কর আদায়ের শখ ঘুচিয়ে দেব!',
          emotion: 'angry',
          voiceAssetId: 'judge/food_gst_rebuttal_2',
        },
      ],
    },
  },

  'academic-negligence': {
    announcerIntro: [
      {
        id: 'exam-ann-1',
        text: 'শুনুন, শুনুন! শেষ মুহূর্তে পুরো syllabus জয় করার অসম্ভব mission-এ ধরা পড়েছেন {name}—{crimeNote}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/exam_intro_1',
      },
      {
        id: 'exam-ann-2',
        text: 'বইয়ের পাতায় ধুলো জমে গেছে, আর হঠাৎ emergency পড়াশোনা শুরু—{crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/exam_intro_2',
      },
      {
        id: 'exam-ann-3',
        text: 'শিক্ষা দপ্তরে হাহাকার! সারা মাস ঘুমিয়ে পরীক্ষার আগে হঠাৎ মশাল হাতে হাজির {name}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/exam_intro_3',
      },
      {
        id: 'exam-ann-4',
        text: 'হাইলাইটার কাঁপছে, খাতা ভয়ে পালাচ্ছে—আজকের মামলার মূল কথা: {crimeNote}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/exam_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'exam-chg-1',
        text: 'পাঠ্যপুস্তক সুরক্ষা আইনে মামলা! {sectionCode} — “{actTitle}” অনুযায়ী অভিযোগ শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/exam_chg_1',
      },
      {
        id: 'exam-chg-2',
        text: 'অভিযোগ: {objectNote} সংক্রান্ত চরম অবহেলা ও শেষ রাতের জাদুবিদ্যা চর্চা—{sectionCode}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/exam_chg_2',
      },
      {
        id: 'exam-chg-3',
        text: 'বেঞ্চ প্রস্তুত! নোটবুকগুলোর পক্ষ থেকে {name}-এর বিরুদ্ধে {sectionCode} ধারা পাঠ করা হচ্ছে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/exam_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'exam-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী মস্তিষ্কের ওপর এই last-minute অত্যাচার একদম illegal! কী বলবেন?',
        emotion: 'angry',
        voiceAssetId: 'judge/exam_charge_1',
      },
      {
        id: 'exam-judge-q2',
        text: 'শেষ রাতে “important chapters to skip” খোঁজা কি কোনো academic strategy? Explain!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/exam_charge_2',
      },
      {
        id: 'exam-judge-q3',
        text: 'বই খুলে শুধু সূচিপত্র দেখে আত্মবিশ্বাস জন্মায় কী করে? এই আদালত যুক্তিসংগত উত্তর চায়!',
        emotion: 'angry',
        voiceAssetId: 'judge/exam_charge_3',
      },
      {
        id: 'exam-judge-q4',
        text: 'আমাদের সময় একটাই মোটা বই মুখস্থ করতাম—আর আপনি পিডিএফ জমিয়েই পণ্ডিত হয়ে যাচ্ছেন?',
        emotion: 'facepalm',
        voiceAssetId: 'judge/exam_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'exam-def-c1',
        text: 'Your Honour, আমি ইচ্ছে করে দেরি করিনি! বই খুললেই কেন জানি খুব ঘুম পায়!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/exam_plea_1',
      },
      {
        id: 'exam-def-c2',
        text: 'হুজুর, একটা last chance দিন! এবার সত্যি সময়মতো notes বানাব!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/exam_plea_2',
      },
      {
        id: 'exam-def-c3',
        text: 'মহারাজ, সব কিছু একবারে পড়লে মাথায় বেশ ভালোই জমে থাকে—ওটাই আমার গোপন ট্রিক!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/exam_plea_3',
      },
      {
        id: 'exam-def-c4',
        text: 'আমি তো পড়তেই বসেছিলাম… তারপর সিলেবাসের দৈর্ঘ্য দেখে মনটা একটু বসে গেল!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/exam_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'exam-bai-c1',
        text: 'হুজুর, আসামির ডেস্কটপে নাকি “Final_Final_Notes” নামে খালি একটা folder পড়ে আছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/exam_comment_1',
      },
      {
        id: 'exam-bai-c2',
        text: 'মহারাজ, আমার নিজেরও ছোটবেলার অঙ্ক পরীক্ষার কথা মনে পড়ে হাত-পা কাঁপছে!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/exam_comment_2',
      },
      {
        id: 'exam-bai-c3',
        text: 'আসামির কলমটা আজ পর্যন্ত কালি শেষ করেনি—ওটাকে নতুন অবস্থাতেই বাজেয়াপ্ত করেছি!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/exam_comment_3',
      },
      {
        id: 'exam-bai-c4',
        text: 'হুজুর, সিলেবাসের পাতাগুলো দেখে মনে হচ্ছে ওগুলো কেউ আজও ভাঁজ ভাঙেনি!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/exam_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'exam-bai-max-1',
          text: 'হুজুর, pressure-এই নাকি হীরে তৈরি হয়! কিন্তু খাতায় তো শুধু আতঙ্কের ছবি দেখা যাচ্ছে!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/exam_max_1',
        },
        {
          id: 'exam-bai-max-2',
          text: 'মহারাজ, চাপ বাড়লে আমার তো কেবল চা খেতে ইচ্ছে করে, হীরে তো কখনও বানাইনি!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/exam_max_2',
        },
      ],
      philosophical: [
        {
          id: 'exam-bai-phil-1',
          text: 'মহারাজ, syllabus বাদ দেওয়াকে বলে “minimalism”—এটা তো দারুণ নতুন শব্দ শিখলাম!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/exam_phil_1',
        },
        {
          id: 'exam-bai-phil-2',
          text: 'হুজুর, অর্ধেক আইন বাদ দিয়ে বিচার করলে আমার কাজটাও তো অনেক সহজ হয়ে যেত!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/exam_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'exam-bai-mild-1',
          text: 'হুজুর, বন্ধু নাকি উল্টো PDF পাঠিয়েছে—মাথা ঘুরিয়ে পড়ার নতুন পদ্ধতি নাকি?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/exam_mild_1',
        },
        {
          id: 'exam-bai-mild-2',
          text: 'মহারাজ, অন্যের নোটসের ভরসায় যুদ্ধ জয়ের চেষ্টা—একেবারে ঝুঁকিপূর্ণ ব্যাপার!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/exam_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'diamond-pressure': [
        {
          id: 'exam-def-dia-1',
          text: 'Your Honour, আসল diamond তো extreme deadline pressure-এই তৈরি হয়! ওটা আমার technique!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/exam_diamond_excuse',
          archetype: 'overconfident',
        },
        {
          id: 'exam-def-dia-2',
          text: 'হুজুর, শেষ মুহূর্তের অ্যাড্রিনালিনেই আমার মস্তিষ্ক সবচেয়ে দ্রুত চলে!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/exam_diamond_excuse_2',
          archetype: 'technical-philosophical',
        },
      ],
      'pdf-wouldnt-open': [
        {
          id: 'exam-def-pdf-1',
          text: 'হুজুর, আমার বন্ধু আগেই notes পাঠাবে বলেছিল—শেষে উল্টো PDF পাঠাল!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/exam_pdf_excuse',
          archetype: 'blame-other',
        },
        {
          id: 'exam-def-pdf-2',
          text: 'Your Honour, ফাইলটা এমনভাবে স্ক্যান করা ছিল যে পড়তে গিয়ে ঘাড় ব্যথা হয়ে গেল!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/exam_pdf_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
      'selective-wisdom': [
        {
          id: 'exam-def-min-1',
          text: 'Your Honour, আমি ফাঁকি দিইনি—আমি strategic syllabus minimalism practice করছিলাম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/exam_minimalism_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'exam-def-min-2',
          text: 'মহারাজ, সব পড়ার চেয়ে বাছাই করে পড়াটা তো অনেক বেশি স্মার্ট কাজ!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/exam_minimalism_excuse_2',
          archetype: 'overconfident',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'diamond-pressure': [
        {
          id: 'exam-j-dia-1',
          text: 'Diamond?! ভোররাতে Chapter 1 দেখে ঘামাকে diamond বলে না—ওটাকে বলে compressed panic! Objection overruled!',
          emotion: 'angry',
          voiceAssetId: 'judge/exam_diamond_rebuttal',
        },
        {
          id: 'exam-j-dia-2',
          text: 'চাপে কয়লাও গুঁড়ো হয়ে যায়! শেষ রাতে মুখস্থ করা জ্ঞান পরীক্ষার হলে বাষ্প হয়ে উড়ে যায়!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/exam_diamond_rebuttal_2',
        },
      ],
      'pdf-wouldnt-open': [
        {
          id: 'exam-j-pdf-1',
          text: 'আর সেই উল্টো PDF পেয়ে আপনি cover page দেখে নুডুলস বানাতে চলে গেলেন?! Case আরও strong হলো!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/exam_pdf_rebuttal',
        },
        {
          id: 'exam-j-pdf-2',
          text: 'নিজের নোটস না বানিয়ে বন্ধুর ওপর নির্ভর করলে কপালে তো উল্টো পাতাই জুটবে!',
          emotion: 'angry',
          voiceAssetId: 'judge/exam_pdf_rebuttal_2',
        },
      ],
      'selective-wisdom': [
        {
          id: 'exam-j-min-1',
          text: 'অর্ধেক বই skip করে examiner-এর ওপর ভরসা করাটা scholarship নয়—এটা তো pure লটারি খেলা!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/exam_min_rebuttal',
        },
        {
          id: 'exam-j-min-2',
          text: 'ন্যূনতম পরিশ্রমে সর্বোচ্চ ফলাফল! আমার আদালতের খাতায় ওটাকে ফাঁকিবাজি বলে!',
          emotion: 'angry',
          voiceAssetId: 'judge/exam_min_rebuttal_2',
        },
      ],
    },
  },

  'attendance-offence': {
    announcerIntro: [
      {
        id: 'att-ann-1',
        text: 'রোল-কল বেজেছে! কিন্তু বেঞ্চে শুধু শূন্যতা—{crimeNote} নিয়ে কাঠগড়ায় {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/att_intro_1',
      },
      {
        id: 'att-ann-2',
        text: 'নিখোঁজ সংবাদ! ক্লাসরুমে নাম ডাকা হলো তিনবার, আর {name} হাওয়ায় মিলিয়ে গেলেন: {crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/att_intro_2',
      },
      {
        id: 'att-ann-3',
        text: 'কলেজ গেটে তোলপাড়! খালি চেয়ারের সাক্ষ্য নিয়ে আজ শুরু হচ্ছে {name}-এর বিচার!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/att_intro_3',
      },
      {
        id: 'att-ann-4',
        text: 'হাজিরা খাতার কান্না! আজকের বিশেষ অপরাধ: {crimeNote}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/att_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'att-chg-1',
        text: 'অভিযোগপত্র! {sectionCode} — “{actTitle}” অনুযায়ী অনুপস্থিতির বিচার চলছে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/att_chg_1',
      },
      {
        id: 'att-chg-2',
        text: 'খালি বেঞ্চ ও ক্যান্টিনের আড্ডার প্রমাণসহ {sectionCode} ধারা জারি হলো!',
        emotion: 'excited',
        voiceAssetId: 'announcer/att_chg_2',
      },
      {
        id: 'att-chg-3',
        text: 'হাজিরা রেজিস্টারের সম্মান রক্ষার্থে {name}-এর ওপর {sectionCode} আরোপ করা হলো!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/att_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'att-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী class বা lecture থেকে অদৃশ্য হয়ে যাওয়া গুরুতর অপরাধ! ব্যাখ্যা দিন!',
        emotion: 'angry',
        voiceAssetId: 'judge/att_charge_1',
      },
      {
        id: 'att-judge-q2',
        text: 'শিক্ষক পড়াচ্ছেন আর আপনি উধাও! এত অদৃশ্য হওয়ার প্রতিভা নিয়ে জাদু দেখাতে যাননি কেন?',
        emotion: 'suspicious',
        voiceAssetId: 'judge/att_charge_2',
      },
      {
        id: 'att-judge-q3',
        text: 'বেঞ্চে আপনার ব্যাগও ছিল না, ছায়াও ছিল না! কোথায় ছিলেন—সত্যি কথা বলুন!',
        emotion: 'angry',
        voiceAssetId: 'judge/att_charge_3',
      },
      {
        id: 'att-judge-q4',
        text: 'উপস্থিতির খাতায় লাল দাগ দেখলে কি ভয় লাগে না? {crimeNote}—কী সাফাই দেবেন?',
        emotion: 'facepalm',
        voiceAssetId: 'judge/att_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'att-def-c1',
        text: 'Your Honour, আমার মন তো class-এই ছিল—শুধু শরীরটা পৌঁছাতে পারেনি!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/att_plea_1',
      },
      {
        id: 'att-def-c2',
        text: 'হুজুর, ওই দিন সিঁড়ি ভাঙার শক্তি ছিল না… তাছাড়া বন্ধুরাও কেউ যায়নি!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/att_plea_2',
      },
      {
        id: 'att-def-c3',
        text: 'মহারাজ, মাঝে মাঝে একটু ব্রেক না নিলে পড়াশোনায় মন বসে নাকি? ওটা রিফ্রেশমেন্ট ছিল!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/att_plea_3',
      },
      {
        id: 'att-def-c4',
        text: 'আসলে একটু দেরি হয়ে গিয়েছিল, তাই ভাবলাম ঢুকলে স্যার রাগ করবেন—ভয়েই যাইনি!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/att_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'att-bai-c1',
        text: 'হুজুর, হাজিরা খাতায় কিন্তু আসামির নামের পাশে শুধু সিলিং ফ্যানের হাওয়া পাওয়া গেছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/att_comment_1',
      },
      {
        id: 'att-bai-c2',
        text: 'মহারাজ, ক্যান্টিনের চায়ের দোকানে কিন্তু ঠিক ওই সময় একজনকে দেখা গেছে বলে খবর আছে!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/att_comment_2',
      },
      {
        id: 'att-bai-c3',
        text: 'আসামির নামে প্রক্সি দেওয়ার চেষ্টা কেউ করেনি—ভাগ্যিস আমার নজর কড়া ছিল!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/att_comment_3',
      },
      {
        id: 'att-bai-c4',
        text: 'লিখে নিলাম হুজুর! খালি বেঞ্চটাকেও মানসিক সান্ত্বনা দেওয়া দরকার!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/att_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'att-bai-max-1',
          text: 'হুজুর, class-এ যেতে গিয়ে নাকি “ভুল করে” ক্যান্টিনে ঢুকে পড়েছে—এ আবার কেমন রাস্তা?',
          emotion: 'alert',
          voiceAssetId: 'bailiff/att_max_1',
        },
        {
          id: 'att-bai-max-2',
          text: 'মহারাজ, সিঙাড়ার গন্ধ কি রাস্তা ঘুরিয়ে দেয়? আমিও তো হেঁটে যাই, কই পথ হারাই না!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/att_max_2',
        },
      ],
      philosophical: [
        {
          id: 'att-bai-phil-1',
          text: 'মহারাজ, খাতায় কি “আত্মা উপস্থিত, দেহ অনুপস্থিত” লিখে রাখা যাবে?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/att_phil_1',
        },
        {
          id: 'att-bai-phil-2',
          text: 'হুজুর, তাহলে আমার ছুটি নেওয়ার দরকার নেই—আত্মা পাঠিয়ে দিলেই চলবে!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/att_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'att-bai-mild-1',
          text: 'হুজুর, আসামি তো পুরো attendance percentage-এর হিসেব কষে বসে আছে!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/att_mild_1',
        },
        {
          id: 'att-bai-mild-2',
          text: 'অঙ্কে এত পাকা হলে তো ক্লাসে বসলেই আরও ভালো হতো, মহারাজ!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/att_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'proxy-misunderstanding': [
        {
          id: 'att-def-spr-1',
          text: 'Your Honour, আমার spirit তো পুরোপুরি lecture hall-এই উপস্থিত ছিল!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/att_spirit_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'att-def-spr-2',
          text: 'মহারাজ, মন দিয়ে শুনতে চাইলে সশরীরে থাকার দরকার কী? আমি দূরে বসেই ভাবছিলাম!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/att_spirit_excuse_2',
          archetype: 'technical-philosophical',
        },
      ],
      'attendance-buffer': [
        {
          id: 'att-def-buf-1',
          text: 'হুজুর, আমার attendance percentage-টা safe zone-এর ওপরেই ছিল—একটু margin ছিল!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/att_buf_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'att-def-buf-2',
          text: 'Your Honour, নিয়ম মেনেই যতগুলো ছাড় পাওয়া যায়, তার একটা ব্যবহার করেছি মাত্র!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/att_buf_excuse_2',
          archetype: 'overconfident',
        },
      ],
      'wrong-room': [
        {
          id: 'att-def-cnt-1',
          text: 'Your Honour, class-এর দিকে হাঁটতে হাঁটতে ভুল করে canteen-এ পৌঁছে গেছিলাম!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/att_canteen_excuse',
          archetype: 'innocent',
        },
        {
          id: 'att-def-cnt-2',
          text: 'হুজুর, করিডোরের বাঁকটা বড্ড বিভ্রান্তিকর—সিধা হেঁটে সোজা চায়ের টেবিলে চলে গেছি!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/att_canteen_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'proxy-misunderstanding': [
        {
          id: 'att-j-spr-1',
          text: 'হাজিরা খাতা মানুষের নাম লেখে, অশরীরী আত্মার নয়! Back bench-এর অজুহাত বাতিল!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/att_spirit_rebuttal',
        },
        {
          id: 'att-j-spr-2',
          text: 'আত্মা পাঠিয়ে ক্লাস! তবে পরীক্ষার হলে উত্তরপত্রটাও আত্মাকেই লিখতে বলবেন!',
          emotion: 'angry',
          voiceAssetId: 'judge/att_spirit_rebuttal_2',
        },
      ],
      'attendance-buffer': [
        {
          id: 'att-j-buf-1',
          text: 'কতগুলো class ফাঁকি দেওয়া যায় তার spreadsheet বানাচ্ছেন?! এই সাহস এখানেই শেষ!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/att_buf_rebuttal',
        },
        {
          id: 'att-j-buf-2',
          text: 'মার্জিন দিয়ে কি জ্ঞান বাড়ে? একটু কমলেই যে আবার এই কাঠগড়ায় ফিরতে হবে!',
          emotion: 'angry',
          voiceAssetId: 'judge/att_buf_rebuttal_2',
        },
      ],
      'wrong-room': [
        {
          id: 'att-j-cnt-1',
          text: 'ভুল করে canteen-এ ঢুকে সিঙাড়া অর্ডার?! আমাকে কি বটগাছ থেকে পড়া লোক ভেবেছেন?!',
          emotion: 'angry',
          voiceAssetId: 'judge/att_canteen_rebuttal',
        },
        {
          id: 'att-j-cnt-2',
          text: 'পথ হারানোর এমন সুস্বাদু বাহানা আগে শুনিনি! মানচিত্র কিনে নিন, নাগরিক!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/att_canteen_rebuttal_2',
        },
      ],
    },
  },

  'digital-addiction': {
    announcerIntro: [
      {
        id: 'phone-ann-1',
        text: 'দেখুন এক digital tragedy! {crimeNote}—অন্তহীন scrolling-এর অভিযোগে হাজির {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/phone_intro_1',
      },
      {
        id: 'phone-ann-2',
        text: 'সতর্কবার্তা! ফোনের নীল আলোয় ঘণ্টার পর ঘণ্টা হারিয়ে গেছেন {name}: {crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/phone_intro_2',
      },
      {
        id: 'phone-ann-3',
        text: '“এক মিনিট দেখব” বলে ডুব দিলেন {name}—আর ফিরলেন বহুক্ষণ পর! শুনুন মামলা: {crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/phone_intro_3',
      },
      {
        id: 'phone-ann-4',
        text: 'ব্যাটারি শেষ, চোখ লাল, তবু আঙুল থামছে না! কাঠগড়ায় ডিজিটাল আসামি {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/phone_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'phone-chg-1',
        text: 'ডিজিটাল দণ্ডবিধি! {sectionCode} — “{actTitle}” অনুযায়ী স্ক্রিন আসক্তির বিচার শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/phone_chg_1',
      },
      {
        id: 'phone-chg-2',
        text: 'অভিযোগ: {objectNote} ও অন্তহীন ফিডে বুড়ো আঙুলের অপব্যবহার—{sectionCode}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/phone_chg_2',
      },
      {
        id: 'phone-chg-3',
        text: 'চার্জার ও পাওয়ার ব্যাঙ্কের সাক্ষ্য নিয়ে {name}-এর বিরুদ্ধে {sectionCode} পাঠ করা হচ্ছে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/phone_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'phone-judge-q1',
        text: 'Order! “এক মিনিট দেখব” বলে screen-এ ডুবে থাকা {sectionCode}-এ severe crime! জবাব দিন!',
        emotion: 'angry',
        voiceAssetId: 'judge/phone_charge_1',
      },
      {
        id: 'phone-judge-q2',
        text: 'বাস্তব পৃথিবী ছেড়ে ওই ছোট্ট কাঁচের পর্দার ভেতর কী এমন গুপ্তধন খুঁজছিলেন, বলুন!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/phone_charge_2',
      },
      {
        id: 'phone-judge-q3',
        text: 'রাত গভীর হলেই আঙুলে এত বিদ্যুৎ কোথা থেকে আসে? ঘুমের কি কোনো দাম নেই?',
        emotion: 'angry',
        voiceAssetId: 'judge/phone_charge_3',
      },
      {
        id: 'phone-judge-q4',
        text: 'ফোনটা কি হাতের সাথে আঠা দিয়ে আটকে রাখা? {crimeNote}—কী সাফাই দেবেন?',
        emotion: 'facepalm',
        voiceAssetId: 'judge/phone_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'phone-def-c1',
        text: 'Your Honour, আমি শুধু time দেখতেই ফোনটা হাতে নিয়েছিলাম—কীভাবে যে দেরি হয়ে গেল!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/phone_plea_1',
      },
      {
        id: 'phone-def-c2',
        text: 'হুজুর, একটার পর একটা এমন ভালো ভিডিও এল যে হাতটাই আর থামতে চাইল না!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/phone_plea_2',
      },
      {
        id: 'phone-def-c3',
        text: 'মহারাজ, আধুনিক যুগে একটু আপডেটেড থাকতে হয়—ওটা নিছকই সচেতন নাগরিকের কর্তব্য!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/phone_plea_3',
      },
      {
        id: 'phone-def-c4',
        text: 'বিশ্বাস করুন, “এটাই শেষ” বলেই ফোনটা রেখে দেব ভাবছিলাম… তারপর আবার একটা এল!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/phone_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'phone-bai-c1',
        text: 'হুজুর, আসামির বুড়ো আঙুলটা তো ক্লান্ত হয়ে ইস্তফা দিতে চাইছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/phone_comment_1',
      },
      {
        id: 'phone-bai-c2',
        text: 'মহারাজ, আমি নিজেও একবার ভুল করে একটা রান্নার ভিডিও খুলেছিলাম—তারপর দশ মিনিট গেল!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/phone_comment_2',
      },
      {
        id: 'phone-bai-c3',
        text: 'প্রমাণ হিসেবে ফোনের স্ক্রিনটাইম রিপোর্টটা লাল কালিতে দাগিয়ে রেখেছি!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/phone_comment_3',
      },
      {
        id: 'phone-bai-c4',
        text: 'হুজুর, ওই আলোর চমকে তো আমার চশমাটাও ঝলসে যাওয়ার জোগাড়!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/phone_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'phone-bai-max-1',
          text: 'হুজুর, বলছে নাকি অদৃশ্য Algorithm ওর বুড়ো আঙুলটাকে hostage করে রেখেছিল!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/phone_max_1',
        },
        {
          id: 'phone-bai-max-2',
          text: 'আমি কি তবে ওই Algorithm সাহেবকে ধরতে জাল নিয়ে বেরোব, মহারাজ?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/phone_max_2',
        },
      ],
      philosophical: [
        {
          id: 'phone-bai-phil-1',
          text: 'মহারাজ, সময় দেখতে গিয়ে নাকি এত ভিডিও দেখা হয়ে গেছে—আমার তো ঘড়িটাকেই ভয় লাগছে!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/phone_phil_1',
        },
        {
          id: 'phone-bai-phil-2',
          text: 'হুজুর, আজকালকার ফোনে ঘড়ি দেখার বোতামটা কি বড্ড লুকোনো থাকে?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/phone_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'phone-bai-mild-1',
          text: 'হুজুর, রাতের বেলা scrolling-কে নাকি “cultural research” বলছে!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/phone_mild_1',
        },
        {
          id: 'phone-bai-mild-2',
          text: 'বিড়াল আর রান্নার ভিডিও দেখে কী গবেষণা হয়, সেটা আমার মাথায় ঢুকছে না!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/phone_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'algorithm-trapped': [
        {
          id: 'phone-def-algo-1',
          text: 'Your Honour, আমি নির্দোষ—algorithm-টা আমাকে একদম trap করে ফেলেছিল!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/phone_algo_excuse',
          archetype: 'blame-other',
        },
        {
          id: 'phone-def-algo-2',
          text: 'হুজুর, অ্যাপের ভেতর ঢুকে পড়লে বেরোনোর দরজাটাই আর খুঁজে পাওয়া যায় না!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/phone_algo_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
      'checking-notifications': [
        {
          id: 'phone-def-notif-1',
          text: 'হুজুর, আমি শুধু time check করতে ফোন ধরেছিলাম—হঠাৎ feed খুলে গেল!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/phone_notif_excuse',
          archetype: 'innocent',
        },
        {
          id: 'phone-def-notif-2',
          text: 'Your Honour, একটা জরুরি নোটিফিকেশন এসেছিল… তারপর কী যে হলো মনেই পড়ছে না!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/phone_notif_excuse_2',
          archetype: 'nervous-admission',
        },
      ],
      'cultural-research': [
        {
          id: 'phone-def-meme-1',
          text: 'Your Honour, ওটা তো modern meme literature নিয়ে আমার important research ছিল!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/phone_meme_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'phone-def-meme-2',
          text: 'মহারাজ, নতুন প্রজন্মের মনস্তত্ত্ব বুঝতে একটু scrolling করতেই হয়—এটা শিক্ষামূলক!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/phone_meme_excuse_2',
          archetype: 'overconfident',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'algorithm-trapped': [
        {
          id: 'phone-j-algo-1',
          text: 'অদৃশ্য Algorithm এসে আপনার হাত ধরে পরপর ভিডিও দেখাল?! আমাকে কি কচি খোকা ভেবেছেন?!',
          emotion: 'angry',
          voiceAssetId: 'judge/phone_algo_rebuttal',
        },
        {
          id: 'phone-j-algo-2',
          text: 'ফোনটা বন্ধ করার বোতাম কি অদৃশ্য হয়ে গিয়েছিল? দোষ যন্ত্রের নয়, ইচ্ছের!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/phone_algo_rebuttal_2',
        },
      ],
      'checking-notifications': [
        {
          id: 'phone-j-notif-1',
          text: 'সময় দেখতে দু-সেকেন্ড লাগে, ঘণ্টাখানেক নয়! Motion rejected!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/phone_notif_rebuttal',
        },
        {
          id: 'phone-j-notif-2',
          text: 'নোটিফিকেশন দেখতে গিয়ে পুরো রাত কাবার! দেয়াল ঘড়ি ব্যবহার করতে শিখুন!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/phone_notif_rebuttal_2',
        },
      ],
      'cultural-research': [
        {
          id: 'phone-j-meme-1',
          text: 'অন্তহীন scrolling কোনো research নয়—pure digital বিশৃঙ্খলা!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/phone_meme_rebuttal',
        },
        {
          id: 'phone-j-meme-2',
          text: 'বিদ্রূপাত্মক ছবি দেখে সংস্কৃতি রক্ষা! আমার আদালতের সময় নষ্ট করবেন না!',
          emotion: 'angry',
          voiceAssetId: 'judge/phone_meme_rebuttal_2',
        },
      ],
    },
  },

  'time-management': {
    announcerIntro: [
      {
        id: 'late-ann-1',
        text: 'সবাই নিজের ঘড়ি check করুন! {crimeNote}—সময় বিকৃতির মামলা নিয়ে হাজির {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/late_intro_1',
      },
      {
        id: 'late-ann-2',
        text: 'Breaking Bulletin! “পৌঁছে যাচ্ছি” কথাটার মানে বদলে দেওয়ার অভিযোগে কাঠগড়ায় {name}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/late_intro_2',
      },
      {
        id: 'late-ann-3',
        text: 'অপেক্ষার প্রহর গুনতে গুনতে সবাই ক্লান্ত—সময়মতো না আসার নাটকীয় মামলা: {crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/late_intro_3',
      },
      {
        id: 'late-ann-4',
        text: 'ক্যালেন্ডার স্তম্ভিত, ঘড়ি কাঁপছে! আজকের আসামি সময়কে ইলাস্টিকের মতো টেনে লম্বা করেছেন!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/late_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'late-chg-1',
        text: 'সময় রক্ষা আইনে মামলা! {sectionCode} — “{actTitle}” অনুযায়ী চার্জ পড়া হচ্ছে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/late_chg_1',
      },
      {
        id: 'late-chg-2',
        text: 'অভিযোগ: ভুয়ো “পাঁচ মিনিট” আশ্বাস ও অননুমোদিত বিলম্ব—{sectionCode}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/late_chg_2',
      },
      {
        id: 'late-chg-3',
        text: 'দরবারের বড় ঘড়িটির সাক্ষ্য নিয়ে {name}-এর ওপর {sectionCode} ধারা জারি হলো!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/late_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'late-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী আপনার পাঁচ মিনিট আর পৃথিবীর ষাট মিনিট এক নয়! ব্যাখ্যা দিন!',
        emotion: 'angry',
        voiceAssetId: 'judge/late_charge_1',
      },
      {
        id: 'late-judge-q2',
        text: 'দেরিতে আসার পরও এত শান্ত মুখ? {crimeNote}—এটা কি আইনের চোখে time distortion নয়?',
        emotion: 'suspicious',
        voiceAssetId: 'judge/late_charge_2',
      },
      {
        id: 'late-judge-q3',
        text: 'বেরোনোর আগেই “রাস্তায় আছি” লিখে দেওয়া! এমন ভবিষ্যদ্বাণী তো পঞ্জিকাও করে না!',
        emotion: 'angry',
        voiceAssetId: 'judge/late_charge_3',
      },
      {
        id: 'late-judge-q4',
        text: 'যারা অপেক্ষা করছিল তাদের পায়ের ব্যথা কি আপনি মেটাবেন? সোজা কথায় জবাব দিন!',
        emotion: 'facepalm',
        voiceAssetId: 'judge/late_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'late-def-c1',
        text: 'Your Honour, আমি ইচ্ছে করে late করিনি! বেরোতে গিয়েই একদম unexpected সমস্যা হলো!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/late_plea_1',
      },
      {
        id: 'late-def-c2',
        text: 'হুজুর, পাঁচ মিনিট তো কথার কথা… অত কাঁটায় কাঁটায় কেউ পৌঁছাতে পারে নাকি?',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/late_plea_2',
      },
      {
        id: 'late-def-c3',
        text: 'মহারাজ, মনে মনে তো আমি আগেই বেরিয়ে পড়েছিলাম—শুধু জুতোটা খুঁজে পাইনি!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/late_plea_3',
      },
      {
        id: 'late-def-c4',
        text: 'আসলে আমি ভেবেছিলাম বাকিরাও দেরি করে আসবে—এত তাড়াতাড়ি চলে আসবে ভাবিনি!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/late_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'late-bai-c1',
        text: 'হুজুর, বাইরে অপেক্ষা করতে করতে ফুচকাওয়ালাও দোকান গুটিয়ে বাড়ি চলে গেছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/late_comment_1',
      },
      {
        id: 'late-bai-c2',
        text: 'মহারাজ, আমার ভাইও “পৌঁছে গেছি” বলে সবে বাড়ি থেকে বেরোয়—খাতায় নাম তুলব নাকি?',
        emotion: 'confused',
        voiceAssetId: 'bailiff/late_comment_2',
      },
      {
        id: 'late-bai-c3',
        text: 'হুজুর, আজ আসামি আদালতেও একটু হাঁপাতে হাঁপাতে ঢুকেছেন—সময়টা খেয়াল রাখলাম!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/late_comment_3',
      },
      {
        id: 'late-bai-c4',
        text: 'লিখে রেখেছি মহারাজ! “প্রায় চলে এসেছি” মেসেজের নিখুঁত স্ক্রিনশট জমা আছে!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/late_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'late-bai-max-1',
          text: 'হুজুর, নিজের ঘরের খাট আর চটির মাঝখানে নাকি heavy traffic jam ছিল! কী ভয়ানক রাস্তা!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/late_max_1',
        },
        {
          id: 'late-bai-max-2',
          text: 'ঘরের মেঝেতে আবার ট্রাফিক পুলিশ বসাতে হবে নাকি, মহারাজ?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/late_max_2',
        },
      ],
      philosophical: [
        {
          id: 'late-bai-phil-1',
          text: 'মহারাজ, আসামি নিজেকে hero ভাবছে, অথচ হাঁপাতে হাঁপাতে ঢুকল!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/late_phil_1',
        },
        {
          id: 'late-bai-phil-2',
          text: 'হুজুর, তাহলে কি আমি দেরি করে এলে আমাকেও লোকে নায়ক ভাববে?',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/late_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'late-bai-mild-1',
          text: 'হুজুর, “Bengali Standard Time” বলে কি সত্যি কোনো ঘড়ি আছে নাকি? আমি তো শুনিনি!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/late_mild_1',
        },
        {
          id: 'late-bai-mild-2',
          text: 'আসামির ঘড়িটা বোধহয় এখনও গত মাসের সময় দেখাচ্ছে, মহারাজ!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/late_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'traffic-jam': [
        {
          id: 'late-def-jam-1',
          text: 'Your Honour, আমার খাট থেকে চটি অবধি ভয়ংকর traffic jam ছিল—একদম নড়তে পারিনি!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/late_jam_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'late-def-jam-2',
          text: 'হুজুর, রাস্তার জ্যাম আর সিগন্যালগুলো যেন সেদিন আমার বিরুদ্ধেই ষড়যন্ত্র করেছিল!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/late_jam_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
      'bengali-standard-time': [
        {
          id: 'late-def-bst-1',
          text: 'হুজুর, আমি তো জাস্ট traditional Bengali Standard Time follow করছিলাম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/late_bst_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'late-def-bst-2',
          text: 'Your Honour, আমাদের সংস্কৃতিতে একটু দেরি করে পৌঁছানোটা তো সৌজন্যের অংশ!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/late_bst_excuse_2',
          archetype: 'overconfident',
        },
      ],
      'dramatic-entrance': [
        {
          id: 'late-def-hero-1',
          text: 'Your Honour, সব বড় hero-ই তো একটু late-এ dramatic entry নেয়! আমিও তাই করলাম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/late_hero_excuse',
          archetype: 'overconfident',
        },
        {
          id: 'late-def-hero-2',
          text: 'হুজুর, একটু অপেক্ষা না করালে আমার আসার গুরুত্বটা কেউ বুঝতে পারত না!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/late_hero_excuse_2',
          archetype: 'absurd-creative',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'traffic-jam': [
        {
          id: 'late-j-jam-1',
          text: 'ঘরের ভেতর traffic jam?! দুটো আরশোলা আর একটা পাখা মিলে কি signal আটকে রেখেছিল?! Silence!',
          emotion: 'angry',
          voiceAssetId: 'judge/late_jam_rebuttal',
        },
        {
          id: 'late-j-jam-2',
          text: 'যে লোক ঘর থেকে বেরোতেই দেরি করে, তার কাছে রাস্তার জ্যাম তো আশীর্বাদ!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/late_jam_rebuttal_2',
        },
      ],
      'bengali-standard-time': [
        {
          id: 'late-j-bst-1',
          text: 'আপনার মোজা না খুঁজে পাওয়ার অযোগ্যতাকে আমাদের culture-এর ওপর চাপাবেন না! জিলিপি থাকলে সবাই ঠিক সময় পৌঁছায়!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/late_bst_rebuttal',
        },
        {
          id: 'late-j-bst-2',
          text: 'সংস্কৃতির দোহাই দিয়ে সময় নষ্ট! আমি কি তাহলে দেরি করে রায় শুনিয়ে আপনাকে সম্মান জানাব?',
          emotion: 'angry',
          voiceAssetId: 'judge/late_bst_rebuttal_2',
        },
      ],
      'dramatic-entrance': [
        {
          id: 'late-j-hero-1',
          text: 'Hero-রা ঘোড়ায় চড়ে আসে, আর আপনি metro-র সিঁড়িকে দোষ দিচ্ছেন?! Unacceptable!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/late_hero_rebuttal',
        },
        {
          id: 'late-j-hero-2',
          text: 'নাটকীয় প্রবেশ! আজ আমি আপনাকে নাটকীয়ভাবেই শাস্তি দিয়ে বিদায় দেব!',
          emotion: 'angry',
          voiceAssetId: 'judge/late_hero_rebuttal_2',
        },
      ],
    },
  },
};
