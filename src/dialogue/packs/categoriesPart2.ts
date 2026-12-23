import { CategoryDialoguePack } from '../dialogueTypes';

export const CATEGORY_PACKS_PART_2: Record<string, CategoryDialoguePack> = {
  'social-negligence': {
    announcerIntro: [
      {
        id: 'soc-ann-1',
        text: 'হৃদয়বিদারক খবর! মেসেজ Seen করে বা কল এড়িয়ে উধাও—{crimeNote}! কাঠগড়ায় {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/soc_intro_1',
      },
      {
        id: 'soc-ann-2',
        text: 'জরুরি সামাজিক সংবাদ! {targetNote} অপেক্ষার প্রহর বাড়িয়ে নীরব হয়ে গেছেন {name}: {crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/soc_intro_2',
      },
      {
        id: 'soc-ann-3',
        text: 'দুটো নীল টিক জ্বলজ্বল করছে, অথচ উত্তর শূন্য! আজকের আলোচিত মামলা: {crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/soc_intro_3',
      },
      {
        id: 'soc-ann-4',
        text: 'বন্ধুত্বের দরবারে হাহাকার! ফোন বেজেই চলেছে, আর {name} যেন অদৃশ্য জগতে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/soc_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'soc-chg-1',
        text: 'নীল টিক সুরক্ষা আইনে মামলা! {sectionCode} — “{actTitle}” অনুযায়ী অভিযোগ শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/soc_chg_1',
      },
      {
        id: 'soc-chg-2',
        text: 'অভিযোগ: {targetNote} মেসেজ দেখেও ইচ্ছাকৃত নীরবতা—{sectionCode} ধারা প্রযোজ্য!',
        emotion: 'excited',
        voiceAssetId: 'announcer/soc_chg_2',
      },
      {
        id: 'soc-chg-3',
        text: 'সমস্ত অপেক্ষমাণ চ্যাটবক্সের পক্ষ থেকে {name}-এর বিরুদ্ধে {sectionCode} পড়া হচ্ছে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/soc_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'soc-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী reply না দিয়ে চুপ থাকা গুরুতর social offence! কেন করলেন?',
        emotion: 'angry',
        voiceAssetId: 'judge/soc_charge_1',
      },
      {
        id: 'soc-judge-q2',
        text: 'মেসেজ খুলে পড়তে সময় পেলেন, আর “হ্যাঁ” বা “ঠিক আছে” লিখতে হাত ভেঙে গেল নাকি?',
        emotion: 'suspicious',
        voiceAssetId: 'judge/soc_charge_2',
      },
      {
        id: 'soc-judge-q3',
        text: 'কল বাজলে রিসিভ করতে ভয় লাগে কেন? {crimeNote}—পরিষ্কার উত্তর দিন!',
        emotion: 'angry',
        voiceAssetId: 'judge/soc_charge_3',
      },
      {
        id: 'soc-judge-q4',
        text: 'এই যুগে কি উত্তর না দেওয়াটাই ফ্যাশন? আমার ধৈর্য ফুরিয়ে আসছে, জবাব দিন!',
        emotion: 'facepalm',
        voiceAssetId: 'judge/soc_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'soc-def-c1',
        text: 'Your Honour, আমি তো মনে মনে reply দিয়ে দিয়েছিলাম! খালি type করতে ভুলে গেছি!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/soc_plea_1',
      },
      {
        id: 'soc-def-c2',
        text: 'হুজুর, ঠিক উত্তরটা গুছিয়ে লিখব ভাবতে ভাবতেই সময়টা পেরিয়ে গেল!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/soc_plea_2',
      },
      {
        id: 'soc-def-c3',
        text: 'মহারাজ, আজকাল একটু “মি-টাইম” না নিলে চলে? ইচ্ছে করে তো এড়িয়ে যাইনি!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/soc_plea_3',
      },
      {
        id: 'soc-def-c4',
        text: 'আমি ভেবেছিলাম পরে কল ব্যাক করব… সত্যি বলছি, মাথা থেকে একদম বেরিয়ে গিয়েছিল!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/soc_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'soc-bai-c1',
        text: 'হুজুর, ওই blue tick দুটো নাকি এখনও একা একা কাঁদছে—ব্যাপারটা ভারি করুণ!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/soc_comment_1',
      },
      {
        id: 'soc-bai-c2',
        text: 'মহারাজ, আমি নিজেও তো আসামিকে একটা মেসেজ দিয়েছিলাম… এখনও উত্তর পাইনি!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/soc_comment_2',
      },
      {
        id: 'soc-bai-c3',
        text: 'খাতায় লিখে রেখেছি: চ্যাটে নীরবতা, কিন্তু গ্রুপে স্ট্যাটাস দেখা গেছে!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/soc_comment_3',
      },
      {
        id: 'soc-bai-c4',
        text: 'হুজুর, {sectionCode}-এর মামলায় {targetNote} পক্ষ থেকে ভারী অভিমান জমা পড়েছে!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/soc_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'soc-bai-max-1',
          text: 'হুজুর, social battery ২% বলেও নাকি group chat-এ meme-এ react করেছে!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/soc_max_1',
        },
        {
          id: 'soc-bai-max-2',
          text: 'এমন সিলেক্টিভ ব্যাটারি আমি জীবনে দেখিনি, মহারাজ!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/soc_max_2',
        },
      ],
      philosophical: [
        {
          id: 'soc-bai-phil-1',
          text: 'মহারাজ, মনে মনে reply দেওয়ার technology আমাদের রাজদরবারে কবে আসবে?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/soc_phil_1',
        },
        {
          id: 'soc-bai-phil-2',
          text: 'হুজুর, আমি তাহলে মনে মনে বেতন পাওয়ারও আবেদন করে রাখি নাকি?',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/soc_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'soc-bai-mild-1',
          text: 'হুজুর, পুরো message লিখেও Send চাপতে ভুলে যাওয়া—কলকাতার সবচেয়ে পুরোনো বাহানা!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/soc_mild_1',
        },
        {
          id: 'soc-bai-mild-2',
          text: 'খসড়া মেসেজে তো আর কারও মন ভরে না, মহারাজ!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/soc_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'mentally-replied': [
        {
          id: 'soc-def-mnt-1',
          text: 'হুজুর, আমি তো মনে মনে reply দিয়েছিলাম—শুধু Wi-Fi-টা thoughts sync করতে পারেনি!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/soc_mental_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'soc-def-mnt-2',
          text: 'Your Honour, আমার মন থেকে তো খুব সুন্দর একটা উত্তর পাঠিয়ে দিয়েছিলাম!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/soc_mental_excuse_2',
          archetype: 'innocent',
        },
      ],
      'forgot-to-send': [
        {
          id: 'soc-def-drf-1',
          text: 'Your Honour, পুরো উত্তরটা লিখে ফেলেছিলাম, খালি Send বাটনে চাপ দিতে ভুলে গেছি!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/soc_draft_excuse',
          archetype: 'nervous-admission',
        },
        {
          id: 'soc-def-drf-2',
          text: 'হুজুর, ঠিক সেই সময় একটা জরুরি কাজ পড়ে গেল—মেসেজটা ড্রাফটেই আটকে রইল!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/soc_draft_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
      'social-battery-dead': [
        {
          id: 'soc-def-bat-1',
          text: 'হুজুর, সেদিন আমার social battery হঠাৎ ২%-এ নেমে গিয়েছিল!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/soc_bat_excuse',
          archetype: 'blame-circumstance',
        },
        {
          id: 'soc-def-bat-2',
          text: 'Your Honour, একটানা কথা বলতে বলতে ক্লান্ত হয়ে পড়েছিলাম—চার্জ দিতে সময় লাগছিল!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/soc_bat_excuse_2',
          archetype: 'innocent',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'mentally-replied': [
        {
          id: 'soc-j-mnt-1',
          text: 'Telepathic WhatsApp?! মাথায় যতদিন না blue-tick antenna বসছে, মনে মনে reply আইনে চলে না!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/soc_mental_rebuttal',
        },
        {
          id: 'soc-j-mnt-2',
          text: 'তাহলে আমিও মনে মনে আপনাকে বেকসুর খালাস দিলাম—আর মুখে দিচ্ছি জরিমানা!',
          emotion: 'angry',
          voiceAssetId: 'judge/soc_mental_rebuttal_2',
        },
      ],
      'forgot-to-send': [
        {
          id: 'soc-j-drf-1',
          text: 'Unsent draft দিয়ে {targetNote} মন শান্ত হয় না! এই অজুহাত অনেক শুনেছি!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/soc_draft_rebuttal',
        },
        {
          id: 'soc-j-drf-2',
          text: 'চিঠি লিখে পোস্টবক্সে না ফেললে তা কি কখনও পৌঁছায়? তামাশা করবেন না!',
          emotion: 'angry',
          voiceAssetId: 'judge/soc_draft_rebuttal_2',
        },
      ],
      'social-battery-dead': [
        {
          id: 'soc-j-bat-1',
          text: 'অথচ group chat-এ reaction দেওয়ার জন্য ৯৮% charge ছিল?! Objection violently overruled!',
          emotion: 'angry',
          voiceAssetId: 'judge/soc_bat_rebuttal',
        },
        {
          id: 'soc-j-bat-2',
          text: 'মানুষের মনের ব্যাটারি না ফোনের ব্যাটারি? একটা ছোট্ট উত্তর দিতে অত চার্জ লাগে না!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/soc_bat_rebuttal_2',
        },
      ],
    },
  },

  'household-offence': {
    announcerIntro: [
      {
        id: 'home-ann-1',
        text: 'রান্নাঘর ও ঘরের কোণ থেকে শঙ্খধ্বনি! {crimeNote}—গৃহস্থালি অবহেলার মামলায় হাজির {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/home_intro_1',
      },
      {
        id: 'home-ann-2',
        text: 'গৃহশান্তি বিঘ্নিত! ঘরের কাজ ফেলে অদৃশ্য হয়ে গেছেন {name}: {crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/home_intro_2',
      },
      {
        id: 'home-ann-3',
        text: 'বাসন ও জামাকাপড়ের আর্তনাদ! আজকের ঘরোয়া মহামামলা: {crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/home_intro_3',
      },
      {
        id: 'home-ann-4',
        text: 'বাড়ির ঝাঁটা আর বালতি আজ সাক্ষী দিতে প্রস্তুত—কাঠগড়ায় {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/home_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'home-chg-1',
        text: 'গৃহস্থালি দণ্ডবিধি! {sectionCode} — “{actTitle}” অনুযায়ী অভিযোগ পাঠ চলছে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/home_chg_1',
      },
      {
        id: 'home-chg-2',
        text: 'অভিযোগ: {objectNote} ফেলে রেখে ঘরোয়া শৃঙ্খলা ভঙ্গ—{sectionCode} ধারা জারি!',
        emotion: 'excited',
        voiceAssetId: 'announcer/home_chg_2',
      },
      {
        id: 'home-chg-3',
        text: 'পরিবার ও ঘরের আসবাবপত্রের পক্ষ থেকে {name}-এর বিরুদ্ধে {sectionCode} দায়ের হলো!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/home_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'home-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী ঘরের কাজ ফেলে রাখা মারাত্মক domestic crime! ব্যাখ্যা দিন!',
        emotion: 'angry',
        voiceAssetId: 'judge/home_charge_1',
      },
      {
        id: 'home-judge-q2',
        text: 'বাড়িতে থাকলে কি শুধু সোফা আর ফ্রিজের সাথেই সম্পর্ক? {objectNote} কি নিজে নিজেই পরিষ্কার হবে?',
        emotion: 'suspicious',
        voiceAssetId: 'judge/home_charge_2',
      },
      {
        id: 'home-judge-q3',
        text: 'ঘরটাকে জাদুঘর বানিয়ে ফেলেছেন নাকি? কোথায় কী পড়ে আছে নিজের মনে আছে তো?',
        emotion: 'facepalm',
        voiceAssetId: 'judge/home_charge_3',
      },
      {
        id: 'home-judge-q4',
        text: 'আমার আমলে নিজের ঘর না গুছালে দুপুরের ভাতও বন্ধ হয়ে যেত! কী সাফাই আছে বলুন!',
        emotion: 'angry',
        voiceAssetId: 'judge/home_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'home-def-c1',
        text: 'Your Honour, ওটা তো জাস্ট organized chaos—আমি ঠিক জানি কোনটা কোথায় আছে!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/home_plea_1',
      },
      {
        id: 'home-def-c2',
        text: 'হুজুর, একটু পরেই গুছিয়ে ফেলব ভাবছিলাম… সত্যি বলছি, কালই করতাম!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/home_plea_2',
      },
      {
        id: 'home-def-c3',
        text: 'মহারাজ, সব একেবারে ঝকঝকে হয়ে গেলে ঘরটা বড্ড পর-পর লাগে—একটু ঘরোয়া ভাব রাখছিলাম!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/home_plea_3',
      },
      {
        id: 'home-def-c4',
        text: 'আমি তো হাত দিতেই যাচ্ছিলাম, ঠিক তখনই ভীষণ ক্লান্ত লাগল—মাফ করে দিন!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/home_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'home-bai-c1',
        text: 'হুজুর, ওই ঘরের {objectNote} দেখে বাড়ির ঝাঁটাটাও নাকি দীর্ঘশ্বাস ফেলেছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/home_comment_1',
      },
      {
        id: 'home-bai-c2',
        text: 'মহারাজ, আমার মা শুনলে তো আসামিকে এক্ষুনি বেলুন না—ঝাঁটা নিয়ে তাড়া করতেন!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/home_comment_2',
      },
      {
        id: 'home-bai-c3',
        text: 'চেয়ারটার অবস্থা দেখে মনে হচ্ছে, ওটা আর আসবাব নেই—একটা ছোটখাটো পাহাড় হয়ে গেছে!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/home_comment_3',
      },
      {
        id: 'home-bai-c4',
        text: 'প্রমাণ নথিভুক্ত করেছি, হুজুর! {sectionCode}-এর একদম খাঁটি উদাহরণ!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/home_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'home-bai-max-1',
          text: 'হুজুর, অগোছালো স্তূপকে নাকি “functional ecosystem” বলছে! এবার কি UNESCO-তে চিঠি লিখব?',
          emotion: 'alert',
          voiceAssetId: 'bailiff/home_max_1',
        },
        {
          id: 'home-bai-max-2',
          text: 'মহারাজ, তবে তো আমার ঘরের মাকড়সার জালটাকেও জাতীয় সম্পদ ঘোষণা করতে হয়!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/home_max_2',
        },
      ],
      philosophical: [
        {
          id: 'home-bai-phil-1',
          text: 'মহারাজ, একসাথে সব কাজ করলে নাকি জল আর energy বাঁচে—এটা তো দারুণ হিসেব!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/home_phil_1',
        },
        {
          id: 'home-bai-phil-2',
          text: 'কিন্তু ততদিনে সিঙ্কটা ভরে গেলে আমি থালা ধোব কোথায়, হুজুর?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/home_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'home-bai-mild-1',
          text: 'হুজুর, “organized chaos” বললেও নিজের মোজাটা খুঁজতে তো কুড়ি মিনিট লাগে!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/home_mild_1',
        },
        {
          id: 'home-bai-mild-2',
          text: 'এমন গোছানো ঘর দেখে তো চোরও ঢুকে কিছু খুঁজে পাবে না, মহারাজ!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/home_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'chair-ecosystem': [
        {
          id: 'home-def-eco-1',
          text: 'Your Honour, ওই অবস্থাটা একটা delicate, functional ecosystem তৈরি করেছে!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/home_eco_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'home-def-eco-2',
          text: 'হুজুর, একটা জিনিস নড়ালেই পুরো ভারসাম্য নষ্ট হয়ে যাবে—তাই হাত দিইনি!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/home_eco_excuse_2',
          archetype: 'technical-philosophical',
        },
      ],
      'organized-chaos': [
        {
          id: 'home-def-chs-1',
          text: 'হুজুর, বাইরে থেকে অগোছালো মনে হলেও ওটা আমার organized chaos!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/home_chaos_excuse',
          archetype: 'overconfident',
        },
        {
          id: 'home-def-chs-2',
          text: 'Your Honour, আমি ঠিক জানি কোনটার নিচে কী আছে—গোছালে আর খুঁজে পাব না!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/home_chaos_excuse_2',
          archetype: 'innocent',
        },
      ],
      'future-efficiency': [
        {
          id: 'home-def-eff-1',
          text: 'Your Honour, সব কাজ একসাথে করলে জল আর emotional energy বাঁচে!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/home_eff_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'home-def-eff-2',
          text: 'মহারাজ, বারবার অল্প কাজ করার চেয়ে সপ্তাহে একদিন বড় অভিযান চালানোই তো বুদ্ধিমানের কাজ!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/home_eff_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'chair-ecosystem': [
        {
          id: 'home-j-eco-1',
          text: 'Ecosystem?! ওই স্তূপের আলাদা pin code হওয়ার আগেই ওটা পরিষ্কার করুন! Order!',
          emotion: 'angry',
          voiceAssetId: 'judge/home_eco_rebuttal',
        },
        {
          id: 'home-j-eco-2',
          text: 'জামাকাপড়ের পাহাড়কে বাস্তুতন্ত্র বলছেন? আজ রাতেই সব ভাঁজ করতে হবে!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/home_eco_rebuttal_2',
        },
      ],
      'organized-chaos': [
        {
          id: 'home-j-chs-1',
          text: 'কাল নিজের মোজা খুঁজতে কুড়ি মিনিট লেগেছে! Organized chaos-এর গল্প এই আদালতে চলবে না!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/home_chaos_rebuttal',
        },
        {
          id: 'home-j-chs-2',
          text: 'গোছানো বিশৃঙ্খলা বলে অভিধানে কিছু নেই—ওটা আলসেমির ভদ্র নামমাত্র!',
          emotion: 'angry',
          voiceAssetId: 'judge/home_chaos_rebuttal_2',
        },
      ],
      'future-efficiency': [
        {
          id: 'home-j-eff-1',
          text: 'কাজ জমিয়ে পাহাড় বানানোকে conservation বলে না—ওটা পৃথিবীর সব মায়ের বিরুদ্ধে বিদ্রোহ!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/home_eff_rebuttal',
        },
        {
          id: 'home-j-eff-2',
          text: 'সেই “বড় অভিযান”-এর দিনটা কি এই জীবনে আসবে, নাকি পরের জন্মে?',
          emotion: 'facepalm',
          voiceAssetId: 'judge/home_eff_rebuttal_2',
        },
      ],
    },
  },

  procrastination: {
    announcerIntro: [
      {
        id: 'proc-ann-1',
        text: 'আরেকটি কাজকে নির্বাসন দেওয়া হলো “পরের সোমবার”-এ! {crimeNote}—কাঠগড়ায় {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/proc_intro_1',
      },
      {
        id: 'proc-ann-2',
        text: 'বিরাট গড়িমসি কেলেঙ্কারি! {objectNote}-কে {quantityNote} ধরে পিছিয়ে দিয়েছেন {name}: {crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/proc_intro_2',
      },
      {
        id: 'proc-ann-3',
        text: 'ক্যালেন্ডারের পাতা উল্টে যাচ্ছে, কিন্তু {name}-এর “কাল থেকে করব” আজও শেষ হয়নি: {crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/proc_intro_3',
      },
      {
        id: 'proc-ann-4',
        text: 'আজকের শিরোনাম: কাজ ফেলে রেখে ভবিষ্যতের ঘাড়ে দায়িত্ব চাপানোর দুঃসাহস—অভিযুক্ত {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/proc_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'proc-chg-1',
        text: 'চিরস্থায়ী সোমবার আইনে মামলা! {sectionCode} — “{actTitle}” অনুযায়ী অভিযোগ শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/proc_chg_1',
      },
      {
        id: 'proc-chg-2',
        text: 'অভিযোগ: {objectNote} স্থগিত রাখা ও {timeNote} ধরে নিছক গড়িমসি—{sectionCode}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/proc_chg_2',
      },
      {
        id: 'proc-chg-3',
        text: 'অপেক্ষমাণ টু-ডু লিস্টের পক্ষ থেকে {name}-এর বিরুদ্ধে {sectionCode} ধারা জারি হলো!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/proc_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'proc-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী কাজ ফেলে “পরে করব” বলা গুরুতর অপরাধ! {crimeNote}—কবে শুরু করবেন?',
        emotion: 'angry',
        voiceAssetId: 'judge/proc_charge_1',
      },
      {
        id: 'proc-judge-q2',
        text: '“আগামীকাল” কি কোনো নির্দিষ্ট তারিখ? আপনার ওই আগামীকাল তো সূর্যগ্রহণের মতো বিরল!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/proc_charge_2',
      },
      {
        id: 'proc-judge-q3',
        text: '{objectNote} ফেলে রেখে {quantityNote} ধরে শুধু ভাবলেন? ভাবনায় কি কাজ শেষ হয়?',
        emotion: 'angry',
        voiceAssetId: 'judge/proc_charge_3',
      },
      {
        id: 'proc-judge-q4',
        text: 'গড়িমসি করতে করতে বয়স বেড়ে যাচ্ছে, মশাই! এই আদালত এখনই সোজা জবাব চায়!',
        emotion: 'facepalm',
        voiceAssetId: 'judge/proc_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'proc-def-c1',
        text: 'Your Honour, আমি তো শুরু করতেই চেয়েছিলাম—শুধু সঠিক mood-টা আসেনি!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/proc_plea_1',
      },
      {
        id: 'proc-def-c2',
        text: 'হুজুর, {objectNote}-টা মাথায় ছিল… একটু ভালো সময় দেখে হাত দেব ভাবছিলাম!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/proc_plea_2',
      },
      {
        id: 'proc-def-c3',
        text: 'মহারাজ, তাড়াহুড়ো করে কাজ করা কি ভালো? আমি তো একটু মানসিক প্রস্তুতি নিচ্ছিলাম!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/proc_plea_3',
      },
      {
        id: 'proc-def-c4',
        text: 'সত্যি বলছি, কাল সকালে একদম প্রথম কাজ হিসেবেই করব—আজকের মতো ছেড়ে দিন!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/proc_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'proc-bai-c1',
        text: 'হুজুর, আসামির to-do list নাকি কোনায় বসে নীরবে চোখের জল ফেলছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/proc_comment_1',
      },
      {
        id: 'proc-bai-c2',
        text: 'মহারাজ, {objectNote} তো কবেই জমা হওয়ার কথা ছিল—ফাইলটায় ধুলো পড়ে গেছে!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/proc_comment_2',
      },
      {
        id: 'proc-bai-c3',
        text: 'আমিও ভেবেছিলাম আজ আমার বুটটা পালিশ করব… এখন আসামির অবস্থা দেখে ভয় পাচ্ছি!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/proc_comment_3',
      },
      {
        id: 'proc-bai-c4',
        text: 'লিখে নিলাম হুজুর! {sectionCode}-এ “কাল থেকে” কথাটা সবচেয়ে বড় প্রমাণ!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/proc_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'proc-bai-max-1',
          text: 'হুজুর, motivation নাকি এখনও কাজের contract-এ সই করেনি!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/proc_max_1',
        },
        {
          id: 'proc-bai-max-2',
          text: 'মহারাজ, তবে তো উকিল পাঠিয়ে motivation-এর নামে সমন জারি করতে হয়!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/proc_max_2',
        },
      ],
      philosophical: [
        {
          id: 'proc-bai-phil-1',
          text: 'মহারাজ, জরুরি অবস্থার জন্য নাকি kinetic energy জমাচ্ছে—দারুণ বৈজ্ঞানিক অজুহাত!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/proc_phil_1',
        },
        {
          id: 'proc-bai-phil-2',
          text: 'হুজুর, এত শক্তি জমে গেলে আসামি হঠাৎ বিস্ফোরিত হবেন না তো?',
          emotion: 'nervous',
          voiceAssetId: 'bailiff/proc_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'proc-bai-mild-1',
          text: 'হুজুর, বছরের ৫২টা Monday আছে, কিন্তু আসামির আসল Monday-টাই এখনও এল না!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/proc_mild_1',
        },
        {
          id: 'proc-bai-mild-2',
          text: 'ক্যালেন্ডারের পাতা শেষ হয়ে যাচ্ছে, তবু আসামির “সোমবার” আর শুরু হলো না!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/proc_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'waiting-monday': [
        {
          id: 'proc-def-mon-1',
          text: 'হুজুর, ভালো অভ্যাস শুরু করার একমাত্র scientific দিন হলো Monday! আমি তারই wait করছিলাম!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/proc_mon_excuse',
          archetype: 'blame-circumstance',
        },
        {
          id: 'proc-def-mon-2',
          text: 'Your Honour, সপ্তাহের মাঝখানে শুরু করলে তো ছন্দটা ভেঙে যেত—তাই সোমবার ঠিক করেছি!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/proc_mon_excuse_2',
          archetype: 'overconfident',
        },
      ],
      'energy-saving': [
        {
          id: 'proc-def-eng-1',
          text: 'Your Honour, আমি অলস নই—আমি future emergency-র জন্য kinetic energy save করছিলাম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/proc_energy_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'proc-def-eng-2',
          text: 'হুজুর, অকারণে শক্তি খরচ না করে সঠিক সময়ের জন্য জমা রাখছিলাম—এটাই তো মিতব্যয়িতা!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/proc_energy_excuse_2',
          archetype: 'absurd-creative',
        },
      ],
      'mood-alignment': [
        {
          id: 'proc-def-md-1',
          text: 'Your Honour, আমার motivation এখনও work contract-এ sign করেনি!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/proc_mood_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'proc-def-md-2',
          text: 'মহারাজ, মন না চাইলে জোর করে কাজ করলে তো মান ভালো হতো না—তাই অপেক্ষা করছিলাম!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/proc_mood_excuse_2',
          archetype: 'innocent',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'waiting-monday': [
        {
          id: 'proc-j-mon-1',
          text: 'কোন Monday?! ক্যালেন্ডারও আপনার বিরুদ্ধে restraining order দিতে চাইছে!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/proc_mon_rebuttal',
        },
        {
          id: 'proc-j-mon-2',
          text: 'এইভাবে অপেক্ষা করতে করতে তো পরের বছর এসে যাবে! সোমবারের দোহাই বাতিল!',
          emotion: 'angry',
          voiceAssetId: 'judge/proc_mon_rebuttal_2',
        },
      ],
      'energy-saving': [
        {
          id: 'proc-j-eng-1',
          text: 'একমাত্র emergency হলো আপনার জমে থাকা অসমাপ্ত কাজগুলো!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/proc_energy_rebuttal',
        },
        {
          id: 'proc-j-eng-2',
          text: 'বসে বসে শক্তি জমানো! আপনি কি মানুষ নাকি পুরোনো ব্যাটারি?',
          emotion: 'angry',
          voiceAssetId: 'judge/proc_energy_rebuttal_2',
        },
      ],
      'mood-alignment': [
        {
          id: 'proc-j-md-1',
          text: 'Motivation হলো অলস consultant—action হলো আসল boss! আজ থেকেই শুরু করুন!',
          emotion: 'angry',
          voiceAssetId: 'judge/proc_mood_rebuttal',
        },
        {
          id: 'proc-j-md-2',
          text: 'মুড আসার অপেক্ষায় তো আমিও এই গদিতে বসিনি! অজুহাত একদম নামঞ্জুর!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/proc_mood_rebuttal_2',
        },
      ],
    },
  },

  'entertainment-offence': {
    announcerIntro: [
      {
        id: 'ent-ann-1',
        text: 'সিনেমার ঘণ্টা বাজাও! “আর একটা episode” বলে marathon চালানোয় অভিযুক্ত {name}—{crimeNote}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/ent_intro_1',
      },
      {
        id: 'ent-ann-2',
        text: 'জরুরি বিনোদন বুলেটিন! সব কাজ শিকেয় তুলে {objectNote} দেখায় মগ্ন {name}: {crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/ent_intro_2',
      },
      {
        id: 'ent-ann-3',
        text: 'পর্দার জাদুতে বন্দি নাগরিক! একটার বদলে পুরো সিজন শেষ করার কাণ্ড: {crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/ent_intro_3',
      },
      {
        id: 'ent-ann-4',
        text: 'রিমোট কন্ট্রোল কাঁদছে, ঘুম পালাচ্ছে—আজকের মামলার নায়ক {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/ent_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'ent-chg-1',
        text: 'বিনোদন নিয়ন্ত্রণ আইনে মামলা! {sectionCode} — “{actTitle}” অনুযায়ী অভিযোগ শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/ent_chg_1',
      },
      {
        id: 'ent-chg-2',
        text: 'অভিযোগ: {objectNote} নিয়ে সীমাহীন binge-watching ও দায়িত্ব পালনে অবহেলা—{sectionCode}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/ent_chg_2',
      },
      {
        id: 'ent-chg-3',
        text: 'ক্লান্ত রিমোট ও খালি পপকর্ন বাটির সাক্ষ্যে {name}-এর ওপর {sectionCode} জারি হলো!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/ent_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'ent-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী দায়িত্ব ভুলে binge-watch করা বেআইনি! জবাব দিন!',
        emotion: 'angry',
        voiceAssetId: 'judge/ent_charge_1',
      },
      {
        id: 'ent-judge-q2',
        text: 'একটা পর্ব দেখে বন্ধ করার প্রতিজ্ঞাটা গেল কোথায়? {crimeNote}—পরিষ্কার বলুন!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/ent_charge_2',
      },
      {
        id: 'ent-judge-q3',
        text: 'পর্দার গল্পে এত ডুবে গেলেন যে নিজের জীবনের গল্পটাই ভুলে গেলেন? তামাশা নাকি?',
        emotion: 'angry',
        voiceAssetId: 'judge/ent_charge_3',
      },
      {
        id: 'ent-judge-q4',
        text: '“Skip Intro” চাপতে চাপতে নিজের ঘুমটাই skip করে দিলেন! কী সাফাই আছে?',
        emotion: 'facepalm',
        voiceAssetId: 'judge/ent_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'ent-def-c1',
        text: 'Your Honour, প্রতিটা episode এমন জায়গায় শেষ হলো যে না দেখে উপায় ছিল না!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/ent_plea_1',
      },
      {
        id: 'ent-def-c2',
        text: 'হুজুর, একবার শুরু করলে শেষ না দেখাটা তো শিল্পের প্রতি অবিচার!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/ent_plea_2',
      },
      {
        id: 'ent-def-c3',
        text: 'সত্যি বলছি, নায়কের কী হলো না জানলে আমার রাত্রে ঘুম আসত না, মহারাজ!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/ent_plea_3',
      },
      {
        id: 'ent-def-c4',
        text: 'আসলে একটু মানসিক বিশ্রামের দরকার ছিল—গল্পটা একটু বেশিই টেনে নিয়েছে!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/ent_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'ent-bai-c1',
        text: 'হুজুর, আসামির রিমোট কন্ট্রোলটাকে নাকি আজ ক্লান্ত হয়ে বিশ্রাম নিতে হয়েছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/ent_comment_1',
      },
      {
        id: 'ent-bai-c2',
        text: 'মহারাজ, গল্পের শেষে কী হলো সেটা কিন্তু আমারও একটু জানতে ইচ্ছে করছে… সরি!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/ent_comment_2',
      },
      {
        id: 'ent-bai-c3',
        text: 'হুজুর, আসামির পাশে একটা খালি পপকর্নের বাটি পাওয়া গেছে—একেবারে তাজা প্রমাণ!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/ent_comment_3',
      },
      {
        id: 'ent-bai-c4',
        text: 'লিখে রেখেছি, মহারাজ! {sectionCode}-এ “আরেকটা পর্ব” কথাটা সবচেয়ে বিপজ্জনক!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/ent_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'ent-bai-max-1',
          text: 'হুজুর, পরিচালক নাকি cliffhanger দিয়ে আসামির ঘুম হাইজ্যাক করেছেন!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/ent_max_1',
        },
        {
          id: 'ent-bai-max-2',
          text: 'আমি কি তবে সেই পরিচালক সাহেবের নামেও গ্রেপ্তারি পরোয়ানা লিখব?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/ent_max_2',
        },
      ],
      philosophical: [
        {
          id: 'ent-bai-phil-1',
          text: 'মহারাজ, কম্বল মুড়ি দিয়ে নাকি “screenplay structure” পড়াশোনা হচ্ছিল!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/ent_phil_1',
        },
        {
          id: 'ent-bai-phil-2',
          text: 'হুজুর, তবে তো আমিও সোফায় শুয়ে শুয়ে আইন গবেষণা করতে পারি!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/ent_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'ent-bai-mild-1',
          text: 'হুজুর, autoplay-কে দোষ দিচ্ছে—অথচ পাঁচ সেকেন্ডের countdown তো সবারই চোখে পড়ে!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/ent_mild_1',
        },
        {
          id: 'ent-bai-mild-2',
          text: 'পাঁচ সেকেন্ডে তো আমি একটা পুরো পান চিবিয়ে নিতে পারি, মহারাজ!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/ent_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'cliffhanger-fault': [
        {
          id: 'ent-def-clf-1',
          text: 'Your Honour, দোষ পরিচালক সাহেবের—প্রতিবার নিষ্ঠুর cliffhanger দিয়ে শেষ করেছেন!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/ent_cliff_excuse',
          archetype: 'blame-other',
        },
        {
          id: 'ent-def-clf-2',
          text: 'হুজুর, অত উত্তেজনার জায়গায় পর্দা বন্ধ করা তো মানুষের সাধ্যের বাইরে!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/ent_cliff_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
      'story-analysis': [
        {
          id: 'ent-def-str-1',
          text: 'হুজুর, আমি তো screenplay structure আর dramatic pacing study করছিলাম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/ent_story_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'ent-def-str-2',
          text: 'Your Honour, গল্প বলার কৌশল বুঝতে গেলে পুরো সিজনটা একটানা দেখতেই হয়!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/ent_story_excuse_2',
          archetype: 'overconfident',
        },
      ],
      'autoplay-trap': [
        {
          id: 'ent-def-aut-1',
          text: 'Your Honour, আমি থামতে চেয়েছিলাম—autoplay চোখের পলকে পরেরটা চালিয়ে দিল!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/ent_auto_excuse',
          archetype: 'innocent',
        },
        {
          id: 'ent-def-aut-2',
          text: 'হুজুর, রিমোটটা হাতের নাগালের বাইরে পড়ে ছিল—তাই বাধ্য হয়েই দেখতে হলো!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/ent_auto_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'cliffhanger-fault': [
        {
          id: 'ent-j-clf-1',
          text: 'টিভি লেখকরা কি এখন আপনার ঘুম নিয়ন্ত্রণ করবেন?! Pause বাটন আছে—ব্যবহার করুন!',
          emotion: 'angry',
          voiceAssetId: 'judge/ent_cliff_rebuttal',
        },
        {
          id: 'ent-j-clf-2',
          text: 'নাটকীয়তা দেখে ঘুম বিসর্জন! তাহলে আমিও আপনার রায়টা মাঝপথে থামিয়ে কাল বলব নাকি?',
          emotion: 'suspicious',
          voiceAssetId: 'judge/ent_cliff_rebuttal_2',
        },
      ],
      'story-analysis': [
        {
          id: 'ent-j-str-1',
          text: 'খালি পপকর্ন বাটি আর কম্বল নিয়ে screenplay গবেষণা?! Nice try, Professor Couch!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/ent_story_rebuttal',
        },
        {
          id: 'ent-j-str-2',
          text: 'এত গবেষণায় মন হলে আমার আদালতের আইনগুলো একটু বিশ্লেষণ করে দেখুন তো!',
          emotion: 'angry',
          voiceAssetId: 'judge/ent_story_rebuttal_2',
        },
      ],
      'autoplay-trap': [
        {
          id: 'ent-j-aut-1',
          text: 'Autoplay পাঁচ সেকেন্ড সময় দেয়—সম্মান বাঁচানোর জন্য ওটাই যথেষ্ট!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/ent_auto_rebuttal',
        },
        {
          id: 'ent-j-aut-2',
          text: 'রিমোট দূরে ছিল—অথচ উঠে বাথরুমে যাওয়ার সময় পায়ে ঠিকই শক্তি ছিল!',
          emotion: 'angry',
          voiceAssetId: 'judge/ent_auto_rebuttal_2',
        },
      ],
    },
  },

  'cha-addiction': {
    announcerIntro: [
      {
        id: 'cha-ann-1',
        text: 'শঙ্খ বাজাও! চায়ের নেশায় কাঠগড়ায় {name}—অভিযোগ: {crimeNote}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/cha_intro_1',
      },
      {
        id: 'cha-ann-2',
        text: 'চায়ের দোকানদারও ক্লান্ত! {quantityNote} চা শেষ করে আদালতে হাজির {name}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/cha_intro_2',
      },
      {
        id: 'cha-ann-3',
        text: 'কেতলি কাঁপছে, বিস্কুট ডুবছে! আজকের গরম গরম মামলা: {crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/cha_intro_3',
      },
      {
        id: 'cha-ann-4',
        text: 'দার্জিলিং পাতা ও আড্ডার যৌথ ষড়যন্ত্র! শুনুন {name}-এর চা-সংক্রান্ত স্বীকারোক্তি!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/cha_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'cha-chg-1',
        text: 'চা-নিয়ন্ত্রণ দণ্ডবিধি! {sectionCode} — “{actTitle}” অনুযায়ী অভিযোগ শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/cha_chg_1',
      },
      {
        id: 'cha-chg-2',
        text: 'অভিযোগ: {quantityNote} চা পান ও বিস্কুট ডোবানোর চরম অনিয়ম—{sectionCode}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/cha_chg_2',
      },
      {
        id: 'cha-chg-3',
        text: 'ভগ্ন মেরি বিস্কুট ও খালি ভাঁড়ের সাক্ষ্যে {name}-এর বিরুদ্ধে {sectionCode} পড়া হচ্ছে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/cha_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'cha-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী {quantityNote} চা খেয়ে তো আপনার রক্তে দার্জিলিং লিকার বইছে! জবাব দিন!',
        emotion: 'shocked',
        voiceAssetId: 'judge/cha_charge_1',
      },
      {
        id: 'cha-judge-q2',
        text: 'চা খাওয়া ভালো, তাই বলে কাজের বদলে কেতলি শেষ করে দেবেন? কারণটা বলুন!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/cha_charge_2',
      },
      {
        id: 'cha-judge-q3',
        text: 'সত্যি বলতে আমিও চা ভালোবাসি—কিন্তু আদালতের নিয়ম তো মানতে হবে! {crimeNote}—ব্যাখ্যা দিন!',
        emotion: 'angry',
        voiceAssetId: 'judge/cha_charge_3',
      },
      {
        id: 'cha-judge-q4',
        text: '“এই শেষ কাপ”—এই মিথ্যেটা দিনে কবার বলেন, হিসাব আছে?',
        emotion: 'facepalm',
        voiceAssetId: 'judge/cha_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'cha-def-c1',
        text: 'Your Honour, চা ছাড়া আমার brain একদম boot হয় না—এটা তো survival issue!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/cha_plea_1',
      },
      {
        id: 'cha-def-c2',
        text: 'হুজুর, এক কাপ গরম চা হাতে না থাকলে কথা পর্যন্ত ঠিকমতো বেরোয় না!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/cha_plea_2',
      },
      {
        id: 'cha-def-c3',
        text: 'মহারাজ, বাংলায় চা খাওয়া কি অপরাধ হতে পারে? ওটা তো আমাদের ঐতিহ্য!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/cha_plea_3',
      },
      {
        id: 'cha-def-c4',
        text: 'আসলে বৃষ্টি-বৃষ্টি ভাব ছিল… তাই একটু গরম চা বেশিই খাওয়া হয়ে গেছে!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/cha_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'cha-bai-c1',
        text: 'হুজুর, আসামি নাকি বারবার বলেছে “এই শেষ কাপ, তারপর কাজ শুরু!”—কাজটা আর দেখছি না!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/cha_comment_1',
      },
      {
        id: 'cha-bai-c2',
        text: 'মহারাজ, চা-এর নাম শুনে আমার গলাটাও শুকিয়ে যাচ্ছে… ব্রেক-টা কখন হবে?',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/cha_comment_2',
      },
      {
        id: 'cha-bai-c3',
        text: 'প্রমাণ হিসেবে একটা আধভেজা বিস্কুটের টুকরো সযত্নে রেখে দিয়েছি!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/cha_comment_3',
      },
      {
        id: 'cha-bai-c4',
        text: 'লিখে রেখেছি, হুজুর! {quantityNote} চা পানের নির্ভেজাল স্বীকারোক্তি!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/cha_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'cha-bai-max-1',
          text: 'হুজুর, কম্পিউটার ১০ সেকেন্ডে খোলে, আর আসামির নাকি ভাঁড় চা আর তর্ক ছাড়া মাথা খোলেই না!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/cha_max_1',
        },
        {
          id: 'cha-bai-max-2',
          text: 'মহারাজ, আসামির মগজটা কি কয়লার ইঞ্জিন নাকি যে এত গরম জ্বালানি লাগে?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/cha_max_2',
        },
      ],
      philosophical: [
        {
          id: 'cha-bai-phil-1',
          text: 'হুজুর, বিস্কুট ডুবে যাওয়ার দুঃখ তো আমিও বুঝি… কাপে মেরি বিস্কুট ভাঙলে মন খারাপ হয়ই!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/cha_phil_1',
        },
        {
          id: 'cha-bai-phil-2',
          text: 'ওটাকে উদ্ধার করতে চামচ লাগানো যেত না, মহারাজ?',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/cha_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'cha-bai-mild-1',
          text: 'মহারাজ, চায়ের ভেতর জল আছে বলে সেটাকে hydration বললে তো রসমালাইও দুধ-চাষ হয়ে যাবে!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/cha_mild_1',
        },
        {
          id: 'cha-bai-mild-2',
          text: 'আমার ডাক্তার তো বলেছে সাদা জল খেতে—চিনি-দুধ দেওয়া জল নয়!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/cha_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'brain-fuel': [
        {
          id: 'cha-def-fl-1',
          text: 'Your Honour, আদা-চা না খেলে আমার brain একেবারে hang হয়ে যায়!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/cha_fuel_excuse',
          archetype: 'blame-circumstance',
        },
        {
          id: 'cha-def-fl-2',
          text: 'হুজুর, কাজের গতি বাড়াতে একটু জ্বালানি তো নিতেই হয়—ওটাই আমার সিস্টেম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/cha_fuel_excuse_2',
          archetype: 'technical-philosophical',
        },
      ],
      'biscuit-rescue': [
        {
          id: 'cha-def-bsc-1',
          text: 'হুজুর, বিস্কুটটা চায়ের ভেতর ডুবে গিয়েছিল—ওটাকে rescue করতে আরও চা লাগল!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/cha_biscuit_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'cha-def-bsc-2',
          text: 'Your Honour, একের পর এক বিস্কুট ভেঙে যাচ্ছিল বলেই কাপের সংখ্যা বেড়েছে!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/cha_biscuit_excuse_2',
          archetype: 'innocent',
        },
      ],
      hydration: [
        {
          id: 'cha-def-hyd-1',
          text: 'Your Honour, চা মানেই তো mostly water! আমি তো জাস্ট নিজেকে hydrated রাখছিলাম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/cha_hydro_excuse',
          archetype: 'technical-philosophical',
        },
        {
          id: 'cha-def-hyd-2',
          text: 'মহারাজ, সুস্থ থাকতে বেশি করে তরল খেতে হয়—আমি ডাক্তারের কথাই মানছিলাম!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/cha_hydro_excuse_2',
          archetype: 'overconfident',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'brain-fuel': [
        {
          id: 'cha-j-fl-1',
          text: 'Computer দশ সেকেন্ডে চালু হয়, আর আপনি ভাঁড় চা আর আড্ডা ছাড়া কাজ শুরু করেন না?! Ridiculous!',
          emotion: 'angry',
          voiceAssetId: 'judge/cha_fuel_rebuttal',
        },
        {
          id: 'cha-j-fl-2',
          text: 'মগজের জ্বালানি! এবার তবে ঠান্ডা জল খেয়ে মগজটাকে একটু ঠান্ডা করুন!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/cha_fuel_rebuttal_2',
        },
      ],
      'biscuit-rescue': [
        {
          id: 'cha-j-bsc-1',
          text: 'মেরি বিস্কুটের বিয়োগান্তক মৃত্যুতে সহানুভূতি আছে—তাই বলে অজুহাত দিয়ে আরও চা?!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/cha_biscuit_rebuttal',
        },
        {
          id: 'cha-j-bsc-2',
          text: 'ডুবন্ত বিস্কুট বাঁচাতে আরেকটা কাপ চা! এ কোন দেশের উদ্ধারকাজ, মশাই?',
          emotion: 'facepalm',
          voiceAssetId: 'judge/cha_biscuit_rebuttal_2',
        },
      ],
      hydration: [
        {
          id: 'cha-j-hyd-1',
          text: 'এই logic-এ তো রসমালাই খাওয়াও dairy farming! Royal Doctor শুনে stethoscope ফেলে দিয়েছেন!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/cha_hydro_rebuttal',
        },
        {
          id: 'cha-j-hyd-2',
          text: 'চিনি আর লিকার মিশিয়ে জলপান! ডাক্তারি বিদ্যাটা নিজের মনগড়া নাকি?',
          emotion: 'angry',
          voiceAssetId: 'judge/cha_hydro_rebuttal_2',
        },
      ],
    },
  },

  'fridge-staring': {
    announcerIntro: [
      {
        id: 'fridge-ann-1',
        text: 'রান্নাঘর থেকে এল চমকপ্রদ খবর! {crimeNote}—কাঠগড়ায় {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/fridge_intro_1',
      },
      {
        id: 'fridge-ann-2',
        text: 'ইলেকট্রিক বিলের হাহাকার! আশা নিয়ে বারবার ফ্রিজ খুলে তাকিয়ে ছিলেন {name}: {crimeNote}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/fridge_intro_2',
      },
      {
        id: 'fridge-ann-3',
        text: 'অলৌকিক খাবারের খোঁজে {name}! একই তাক দেখে আবার ফিরে আসার বিরল ঘটনা!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/fridge_intro_3',
      },
      {
        id: 'fridge-ann-4',
        text: 'ফ্রিজের দরজাও ক্লান্ত! রান্নাঘরের সবচেয়ে অদ্ভুত তদন্তে আজকের আসামি {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/fridge_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'fridge-chg-1',
        text: 'ফ্রিজ সুরক্ষা আইনে মামলা! {sectionCode} — “{actTitle}” অনুযায়ী অভিযোগ শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/fridge_chg_1',
      },
      {
        id: 'fridge-chg-2',
        text: 'অভিযোগ: {quantityNote} ফ্রিজের দরজা খুলে অহেতুক জেরা করা—{sectionCode}!',
        emotion: 'excited',
        voiceAssetId: 'announcer/fridge_chg_2',
      },
      {
        id: 'fridge-chg-3',
        text: 'ঠান্ডা বাতাস অপচয় ও অবাস্তব প্রত্যাশার দায়ে {name}-এর ওপর {sectionCode} আরোপিত!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/fridge_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'fridge-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী বারবার fridge খুলে কি ভাবছিলেন—ভেতরে হঠাৎ নতুন খাবার spawn হবে?!',
        emotion: 'shocked',
        voiceAssetId: 'judge/fridge_charge_1',
      },
      {
        id: 'fridge-judge-q2',
        text: 'পাঁচ মিনিটে ফ্রিজের ভেতর কি জাদুমন্ত্রে খাবারের হাঁড়ি চলে আসবে? কারণটা বলুন!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/fridge_charge_2',
      },
      {
        id: 'fridge-judge-q3',
        text: 'একবার খুলে দেখলেন কিছু নেই, আবার খুললেন—স্মৃতিশক্তি কি এতটাই দুর্বল?',
        emotion: 'facepalm',
        voiceAssetId: 'judge/fridge_charge_3',
      },
      {
        id: 'fridge-judge-q4',
        text: 'ফ্রিজের ভেতরের ঠান্ডা হাওয়া তো পাড়ায় বেরিয়ে গেল! বিদ্যুৎ বিলটা কি আপনি দেবেন?',
        emotion: 'angry',
        voiceAssetId: 'judge/fridge_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'fridge-def-c1',
        text: 'Your Honour, আমি খালি আশা করেছিলাম হয়তো পেছনের কোণে ভালো কিছু লুকানো আছে!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/fridge_plea_1',
      },
      {
        id: 'fridge-def-c2',
        text: 'হুজুর, খাবারের আশা না করলে মানুষ বাঁচে কী করে? আমি শুধু একটু চেক করছিলাম!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/fridge_plea_2',
      },
      {
        id: 'fridge-def-c3',
        text: 'মহারাজ, মাঝে মাঝে মা লুকিয়ে মিষ্টি রাখে—সেটাই খুঁজছিলাম!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/fridge_plea_3',
      },
      {
        id: 'fridge-def-c4',
        text: 'আসলে গরম লাগছিল… তাই একটু ঠান্ডা হাওয়া খেয়ে চলে এসেছি, সত্যি!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/fridge_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'fridge-bai-c1',
        text: 'হুজুর, বেচারা fridge-এর ভেতরের আদা-লেবুটাও নাকি লজ্জা পেয়ে মুখ ঢেকে নিয়েছে!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/fridge_comment_1',
      },
      {
        id: 'fridge-bai-c2',
        text: 'মহারাজ, আমি নিজেও তো মাঝে মাঝে খালি ফ্রিজ খুলে ভাবি—এত সুন্দর আলোটা জ্বলছে!',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/fridge_comment_2',
      },
      {
        id: 'fridge-bai-c3',
        text: 'খাতায় নোট করা হয়েছে: দরজার কব্জাটায় অতিরিক্ত চাপ পড়েছে!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/fridge_comment_3',
      },
      {
        id: 'fridge-bai-c4',
        text: 'খালি জলের বোতলগুলোও সাক্ষ্য দিতে চায়, হুজুর—একটাও নাকি ভরা নেই!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/fridge_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'fridge-bai-max-1',
          text: 'হুজুর, শেষবারে নাকি আসামি পুরোনো আমের আচারের দিকেও সন্দেহজনক চোখে তাকিয়েছিল!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/fridge_max_1',
        },
        {
          id: 'fridge-bai-max-2',
          text: 'মহারাজ, ওটা খেতে গেলে তো অ্যাম্বুলেন্স ডাকতে হতো!',
          emotion: 'nervous',
          voiceAssetId: 'bailiff/fridge_max_2',
        },
      ],
      philosophical: [
        {
          id: 'fridge-bai-phil-1',
          text: 'মহারাজ, kitchen matrix-এ নাকি spawn glitch হয়েছে—আচার কি নিজেই চপ হয়ে যাবে?',
          emotion: 'confused',
          voiceAssetId: 'bailiff/fridge_phil_1',
        },
        {
          id: 'fridge-bai-phil-2',
          text: 'আমার ফ্রিজটায় তো ওমন কোনো জাদু এখনও দেখিনি, হুজুর!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/fridge_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'fridge-bai-mild-1',
          text: 'হুজুর, ভেতরের আলোটা নিভছে কিনা check করতে গিয়ে বারবার দরজা খোলাটা একটু বেশিই!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/fridge_mild_1',
        },
        {
          id: 'fridge-bai-mild-2',
          text: 'মহারাজ, ইলেকট্রিক মিস্ত্রির চাকরিটা আসামি নিতে চাইছে নাকি?',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/fridge_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'standards-dropped': [
        {
          id: 'fridge-def-std-1',
          text: 'Your Honour, আমি নতুন খাবার খুঁজিনি—প্রতিবার একটু করে নিজের standard কমাচ্ছিলাম!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/fridge_std_excuse',
          archetype: 'nervous-admission',
        },
        {
          id: 'fridge-def-std-2',
          text: 'হুজুর, প্রথমে কেক খুঁজছিলাম, শেষে একটা সাধারণ লেবু পেলেই খুশি হতাম!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/fridge_std_excuse_2',
          archetype: 'innocent',
        },
      ],
      'checking-light': [
        {
          id: 'fridge-def-lgt-1',
          text: 'হুজুর, আমি তো just check করছিলাম দরজা বন্ধ করলে ভেতরের light-টা ঠিকমতো অফ হয় কিনা!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/fridge_light_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'fridge-def-lgt-2',
          text: 'Your Honour, বিদ্যুৎ বাঁচানোর জন্যেই আমি আলোটা পরীক্ষা করছিলাম—জনসেবা!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/fridge_light_excuse_2',
          archetype: 'technical-philosophical',
        },
      ],
      'spawn-glitch': [
        {
          id: 'fridge-def-glt-1',
          text: 'Your Honour, আমার সন্দেহ হয়েছিল kitchen-এ একটা food spawn glitch হয়েছে!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/fridge_glitch_excuse',
          archetype: 'absurd-creative',
        },
        {
          id: 'fridge-def-glt-2',
          text: 'মহারাজ, বারবার দেখলে যদি হঠাৎ কিছু চলে আসে—সেই আশাতেই রিলোড করছিলাম!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/fridge_glitch_excuse_2',
          archetype: 'blame-circumstance',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'standards-dropped': [
        {
          id: 'fridge-j-std-1',
          text: 'Standard কমাতে কমাতে পুরোনো আচারের সাথে deal করছিলেন?! এই excuse চলবে না!',
          emotion: 'angry',
          voiceAssetId: 'judge/fridge_std_rebuttal',
        },
        {
          id: 'fridge-j-std-2',
          text: 'মান নামাতে নামাতে মাটিতে মিশিয়ে দিলেন—অথচ রান্নাঘরে ঢুকে কিছু বানালেন না!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/fridge_std_rebuttal_2',
        },
      ],
      'checking-light': [
        {
          id: 'fridge-j-lgt-1',
          text: 'পায়জামা পরা electric inspector?! কলকাতার সব মায়েরা এই বাহানা প্রথম দিনেই ধরে ফেলেন!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/fridge_light_rebuttal',
        },
        {
          id: 'fridge-j-lgt-2',
          text: 'ভেতরের আলো নিভছে কিনা দেখতে বারবার খোলা! তাতে তো ফ্রিজটাই অন্ধকার হয়ে যাবে!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/fridge_light_rebuttal_2',
        },
      ],
      'spawn-glitch': [
        {
          id: 'fridge-j-glt-1',
          text: 'এটা Supreme Court, video game server নয়! বাজারে না গেলে fridge-এ কিছু spawn হয় না!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/fridge_glitch_rebuttal',
        },
        {
          id: 'fridge-j-glt-2',
          text: 'বাস্তব জীবনে রিলোড বলে কিছু নেই—থলে হাতে বাজারে যান!',
          emotion: 'angry',
          voiceAssetId: 'judge/fridge_glitch_rebuttal_2',
        },
      ],
    },
  },

  'general-mischief': {
    announcerIntro: [
      {
        id: 'fb-ann-1',
        text: 'সাবধান! সাবধান! এমন অদ্ভুত everyday মামলা শুনে রাজদরবারের টিয়াপাখিও কাঁচালঙ্কা ফেলে দিয়েছে—অভিযুক্ত {name}!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/fallback_intro_1',
      },
      {
        id: 'fb-ann-2',
        text: 'Presenting today’s most surprising confession: {crimeNote}! এক সাধারণ কাজ, কিন্তু নাটকের মাত্রা অসাধারণ!',
        emotion: 'excited',
        voiceAssetId: 'announcer/fallback_intro_2',
      },
      {
        id: 'fb-ann-3',
        text: 'নজিরবিহীন কাণ্ড! আইনের বইয়ে এমন কিছু আগে লেখা ছিল না—শুনুন {name}-এর স্বীকারোক্তি: {crimeNote}!',
        emotion: 'shocked',
        voiceAssetId: 'announcer/fallback_intro_3',
      },
      {
        id: 'fb-ann-4',
        text: 'কলকাতার ইতিহাসে নতুন অধ্যায়! {crimeNote} নিয়ে পুরো দরবার আজ কৌতূহলে ভরপুর!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/fallback_intro_4',
      },
    ],
    announcerCharge: [
      {
        id: 'fb-chg-1',
        text: 'বিবিধ অদ্ভুত আচরণ আইনে মামলা! {sectionCode} — “{actTitle}” অনুযায়ী অভিযোগ শুরু!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/fb_chg_1',
      },
      {
        id: 'fb-chg-2',
        text: 'অন্য কোনো ধারায় না মেলায় নিরাপদে {sectionCode} ধারায় {name}-এর বিচার শুরু হলো!',
        emotion: 'excited',
        voiceAssetId: 'announcer/fb_chg_2',
      },
      {
        id: 'fb-chg-3',
        text: 'সাক্ষী ও প্রমাণের ভিত্তিতে {crimeNote} নথিভুক্ত হলো {sectionCode}-এর অধীনে!',
        emotion: 'announcing',
        voiceAssetId: 'announcer/fb_chg_3',
      },
    ],
    judgeChargeQuestion: [
      {
        id: 'fb-judge-q1',
        text: 'Order! {sectionCode} অনুযায়ী এই রকম suspiciously ordinary আচরণ একদম বেআইনি! ব্যাখ্যা দিন!',
        emotion: 'suspicious',
        voiceAssetId: 'judge/fallback_charge_1',
      },
      {
        id: 'fb-judge-q2',
        text: 'এই আদালতে কোনো অজুহাত চলবে না! আপনি {crimeNote} করেছেন—কী ভেবে করেছিলেন বলুন!',
        emotion: 'angry',
        voiceAssetId: 'judge/fallback_charge_2',
      },
      {
        id: 'fb-judge-q3',
        text: 'আইনের পাতা উল্টে হাঁপিয়ে গেলাম, তবু এমন কীর্তি আগে দেখিনি! সোজা কথায় বুঝিয়ে বলুন!',
        emotion: 'facepalm',
        voiceAssetId: 'judge/fallback_charge_3',
      },
      {
        id: 'fb-judge-q4',
        text: 'চোখ বড় বড় করে তাকাবেন না! {crimeNote}—এটা কি স্বাভাবিক নাগরিকের কাজ?',
        emotion: 'suspicious',
        voiceAssetId: 'judge/fallback_charge_4',
      },
    ],
    defendantChargeReaction: [
      {
        id: 'fb-def-c1',
        text: 'Your Honour, আমি কিন্তু একদম innocent! বাইরে থেকে জিনিসটা খুবই harmless মনে হয়েছিল!',
        emotion: 'pleading',
        voiceAssetId: 'defendant/fallback_plea_1',
      },
      {
        id: 'fb-def-c2',
        text: 'হুজুর, সত্যি বলছি—আমি ভাবিনি এটা নিয়ে এত বড় royal scandal হয়ে যাবে!',
        emotion: 'nervous',
        voiceAssetId: 'defendant/fallback_plea_2',
      },
      {
        id: 'fb-def-c3',
        text: 'মহারাজ, সবার জীবনে একটু অদ্ভুত অভ্যাস থাকে—আমারটা শুধু একটু বেশিই ইউনিক!',
        emotion: 'overconfident',
        voiceAssetId: 'defendant/fallback_plea_3',
      },
      {
        id: 'fb-def-c4',
        text: 'আরে! এটা তো নিছক মনের খেয়াল—এটার জন্য আবার কোর্ট বসবে নাকি?',
        emotion: 'shocked',
        voiceAssetId: 'defendant/fallback_plea_4',
      },
    ],
    bailiffChargeComment: [
      {
        id: 'fb-bai-c1',
        text: 'হুজুর, ব্যাপারটা একটু confusing লাগছে… {sectionCode}-এ নিরাপদে নথিভুক্ত করলাম!',
        emotion: 'confused',
        voiceAssetId: 'bailiff/fallback_comment_1',
      },
      {
        id: 'fb-bai-c2',
        text: 'কিন্তু মহারাজ, এমন কাজ তো পাড়ার অনেকেই করে… তাদেরও কি হাজির হতে হবে নাকি?',
        emotion: 'nervous',
        voiceAssetId: 'bailiff/fallback_comment_2',
      },
      {
        id: 'fb-bai-c3',
        text: 'হুজুর, এই কেসের শিরোনাম লিখতে গিয়ে আমার পেনের কালিটাই ফুরিয়ে যাওয়ার জোগাড়!',
        emotion: 'alert',
        voiceAssetId: 'bailiff/fallback_comment_3',
      },
      {
        id: 'fb-bai-c4',
        text: 'বইয়ে আলাদা পাতা নেই বলে শেষের সাদা পাতায় লিখে রাখলাম, মহারাজ!',
        emotion: 'neutral',
        voiceAssetId: 'bailiff/fallback_comment_4',
      },
    ],
    bailiffDefenceReactions: {
      maximumOutrage: [
        {
          id: 'fb-bai-max-1',
          text: 'হুজুর, আসামি আবার নতুন একটা theory নিয়ে এসেছে! মহারাজের মুখ দেখে তো ভয় লাগছে!',
          emotion: 'nervous',
          voiceAssetId: 'bailiff/fallback_max_1',
        },
        {
          id: 'fb-bai-max-2',
          text: 'এমন সাহসী সাফাই শুনে আমার লাঠিটাও কেমন যেন নড়েচড়ে উঠল!',
          emotion: 'alert',
          voiceAssetId: 'bailiff/fallback_max_2',
        },
      ],
      philosophical: [
        {
          id: 'fb-bai-phil-1',
          text: 'কিন্তু মহারাজ, আসামির logic-টা শুনে আমি নিজেই একটু confused হয়ে যাচ্ছি!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/fallback_phil_1',
        },
        {
          id: 'fb-bai-phil-2',
          text: 'হুজুর, গ্রহ-নক্ষত্রের নামে কি নোটিশ পাঠানো যায়? আমি তো ঠিকানা জানি না!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/fallback_phil_2',
        },
      ],
      mildContempt: [
        {
          id: 'fb-bai-mild-1',
          text: 'হুজুর, কলকাতার সবাই করে বলেই কি জিনিসটা legal হয়ে যায়? আমি তো rulebook-এ দেখিনি!',
          emotion: 'confused',
          voiceAssetId: 'bailiff/fallback_mild_1',
        },
        {
          id: 'fb-bai-mild-2',
          text: 'পাড়াপড়শির দোহাই দিয়ে বাঁচা যাবে বলে মনে হচ্ছে না, মহারাজ!',
          emotion: 'neutral',
          voiceAssetId: 'bailiff/fallback_mild_2',
        },
      ],
    },
    defendantPleaLinesByDefenceId: {
      'seemed-harmless': [
        {
          id: 'fb-def-hrm-1',
          text: 'Your Honour, তখন জিনিসটা একদম harmless মনে হয়েছিল—আমি একটুও wrong কিছু দেখিনি!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/fallback_harmless_excuse',
          archetype: 'innocent',
        },
        {
          id: 'fb-def-hrm-2',
          text: 'হুজুর, কারও কোনো ক্ষতি তো হয়নি—আমি নিছকই নিজের মতো ছিলাম!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/fallback_harmless_excuse_2',
          archetype: 'nervous-admission',
        },
      ],
      'mercury-retrograde': [
        {
          id: 'fb-def-hro-1',
          text: 'হুজুর, আমার রাশিফল বলেছিল মন যা চায় তাই করতে—আমি তো শুধু planets-দের কথা শুনেছি!',
          emotion: 'overconfident',
          voiceAssetId: 'defendant/fallback_horo_excuse',
          archetype: 'blame-circumstance',
        },
        {
          id: 'fb-def-hro-2',
          text: 'Your Honour, শনি আর বুধের অবস্থান সেদিন একদম ঠিক ছিল না—পুরো গ্রহের দোষ!',
          emotion: 'pleading',
          voiceAssetId: 'defendant/fallback_horo_excuse_2',
          archetype: 'absurd-creative',
        },
      ],
      'peer-pressure': [
        {
          id: 'fb-def-pr-1',
          text: 'Your Honour, কলকাতায় তো সবাই সপ্তাহে অন্তত দুবার এই কাজ করে! একা আমাকে ধরছেন কেন?',
          emotion: 'pleading',
          voiceAssetId: 'defendant/fallback_peer_excuse',
          archetype: 'blame-other',
        },
        {
          id: 'fb-def-pr-2',
          text: 'মহারাজ, সবার দেখাদেখি করতে গিয়েই ফেঁসে গেছি—আমি তো কেবল ট্রেন্ড ফলো করছিলাম!',
          emotion: 'nervous',
          voiceAssetId: 'defendant/fallback_peer_excuse_2',
          archetype: 'blame-other',
        },
      ],
    },
    judgeRebuttalsByDefenceId: {
      'seemed-harmless': [
        {
          id: 'fb-j-hrm-1',
          text: 'Harmless?! শেষ রসগোল্লাটা খাওয়ার আগে সবাই ঠিক এই কথাটাই বলে! এই আদালতে innocence চলবে না!',
          emotion: 'angry',
          voiceAssetId: 'judge/fallback_harmless_rebuttal',
        },
        {
          id: 'fb-j-hrm-2',
          text: 'ক্ষতি হয়নি বলেই ছাড়? আইনের বই অতটা নরম নয়, নাগরিক!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/fallback_harmless_rebuttal_2',
        },
      ],
      'mercury-retrograde': [
        {
          id: 'fb-j-hro-1',
          text: 'আপনার রাশিফল জল খেয়ে মাকে ফোন করতে বলেছিল—সপ্তাহের মাঝখানে legal chaos বানাতে বলেনি!',
          emotion: 'suspicious',
          voiceAssetId: 'judge/fallback_horo_rebuttal',
        },
        {
          id: 'fb-j-hro-2',
          text: 'গ্রহ-নক্ষত্রের ওপর দোষ চাপানো! তবে শাস্তিটাও মহাজাগতিক করে দেব নাকি?',
          emotion: 'angry',
          voiceAssetId: 'judge/fallback_horo_rebuttal_2',
        },
      ],
      'peer-pressure': [
        {
          id: 'fb-j-pr-1',
          text: 'সবাই যদি Wi-Fi খুঁজতে রবীন্দ্র সরোবরে ঝাঁপ দেয়, আপনিও দেবেন?! Objection overruled!',
          emotion: 'facepalm',
          voiceAssetId: 'judge/fallback_peer_rebuttal',
        },
        {
          id: 'fb-j-pr-2',
          text: 'বাকিরা করে বলে আপনিও করবেন? এখন তো কাঠগড়ায় শুধু আপনাকেই দেখতে পাচ্ছি!',
          emotion: 'angry',
          voiceAssetId: 'judge/fallback_peer_rebuttal_2',
        },
      ],
    },
  },
};
