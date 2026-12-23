(function () {
  "use strict";

  var STORAGE_KEY = "abol_tabol_aura_records_v1";

  var SUGGESTED_CRIMES = [
    "I slept until 12 PM.",
    "I ate my friend's biryani without asking.",
    "I ignored 15 phone alarms.",
    "I skipped college today.",
    "I played games all night.",
    "I forgot my friend's birthday.",
    "I postponed my assignment again.",
    "I opened the fridge 5 times expecting new food."
  ];

  var CRIME_LAWS = [
    {
      id: "sleep-negligence",
      keywords: ["sleep", "slept", "nap", "12 pm", "noon", "morning", "wake", "woke", "bed", "pillow", "ghoom"],
      categoryLabel: "Chronological Slumber & Daylight Larceny",
      sectionCode: "Section 420-B",
      actTitle: "The Anti-Noon Sleeping & Sunlight Protection Act, 2026",
      gravity: "Severe Temporal Hazard",
      chargeTitle: "Grand Larceny of Morning Daylight",
      lawExplanation: "Sleeping past reasonable morning hours without a signed note from the Royal Pillow Commission constitutes Daylight Larceny.",
      punishments: [
        "Serve one full afternoon as the Royal Court's Official Pillow Hardness Inspector.",
        "Wake up at 6:00 AM tomorrow and write a formal apology letter to the Sun.",
        "Donate one favourite bolster pillow (kolbalish) to the Municipal Museum of Laziness."
      ],
      sample: "I slept until 12 PM."
    },
    {
      id: "alarm-negligence",
      keywords: ["alarm", "snooze", "ring", "ringtone"],
      categoryLabel: "Acoustic Defiance & Serial Snooze Negligence",
      sectionCode: "Section 420-S",
      actTitle: "The Acoustic Wake-Up Protection & Anti-Snooze Act, 2026",
      gravity: "Severe Acoustic Betrayal",
      chargeTitle: "Serial Snooze Brutality",
      lawExplanation: "Silencing consecutive phone alarms while remaining horizontally indifferent is punishable as First-Degree Snooze Brutality.",
      punishments: [
        "Set 7 polite alarms spaced 3 minutes apart and stand at attention for each one.",
        "Recite 'I shall never disrespect the morning bell' thrice before breakfast.",
        "Serve as Official Bell-Ringer for sleepy neighbours for 48 hours."
      ],
      sample: "I ignored 15 phone alarms."
    },
    {
      id: "food-offence",
      keywords: ["biryani", "ate", "eat", "food", "momo", "fuchka", "aloo", "potato", "tiffin", "snack", "chocolate", "cake", "pizza", "sweet", "rosogolla", "khabar", "khai"],
      categoryLabel: "Culinary Espionage & Unauthorized Feast Appropriation",
      sectionCode: "Section 302-C (Chutney)",
      actTitle: "The Sacred Tiffin & Unattended Biryani Preservation Act, 2026",
      gravity: "Felony of the Highest Spice",
      chargeTitle: "Unauthorised Feast Appropriation",
      lawExplanation: "Consuming a companion's biryani, tiffin, or snack under the pretext of 'just tasting one bite' constitutes High Culinary Betrayal.",
      punishments: [
        "Sponsor one full plate of biryani (plus extra chutney) for the aggrieved friend immediately.",
        "Wear a ceremonial badge reading 'Certified Potato Thief' at the next tea adda.",
        "Peel 12 boiled potatoes under strict Bailiff Gobordhan supervision."
      ],
      sample: "I ate my friend's biryani without asking."
    },
    {
      id: "attendance-offence",
      keywords: ["skip", "skipped", "bunk", "bunked", "college", "class", "lecture", "attendance", "school", "office"],
      categoryLabel: "Academic Desertion & Roll-Call Evasion",
      sectionCode: "Section 204-B (Bunk)",
      actTitle: "The Mandatory Roll-Call & College Presence Act, 2026",
      gravity: "High Academic Evasion",
      chargeTitle: "First-Degree Roll-Call Desertion",
      lawExplanation: "Abandoning scheduled classes or lectures in favour of sleep or canteen adda violates the Empty Bench Accountability Code.",
      punishments: [
        "Sit in the front bench for the next three lectures and nod enthusiastically every 4 minutes.",
        "Deliver handwritten attendance apologies to the nearest stray pigeon.",
        "Sponsor two rounds of canteen tea for your loyal classmates."
      ],
      sample: "I skipped college today."
    },
    {
      id: "digital-addiction",
      keywords: ["game", "games", "gaming", "reel", "reels", "phone", "scroll", "instagram", "youtube", "match", "night", "pubg", "valorant"],
      categoryLabel: "Digital Hypnosis & Nocturnal Screen Captivity",
      sectionCode: "Section 404-GG",
      actTitle: "The Nocturnal Ranked-Match & Infinite Scroll Act, 2026",
      gravity: "Severe Algorithm Captivity",
      chargeTitle: "Nocturnal Screen Hypnotism",
      lawExplanation: "Declaring 'one last match' or 'one last reel' until sunrise constitutes reckless nocturnal screen captivity.",
      punishments: [
        "Keep your phone in another room for 90 glorious minutes while staring at a ceiling fan.",
        "Write an emotional farewell poem to your Wi-Fi router.",
        "Do 15 dramatic thumb stretches before touching any screen again."
      ],
      sample: "I played games all night."
    },
    {
      id: "social-negligence",
      keywords: ["birthday", "forgot", "forget", "wish", "reply", "seen", "text", "message", "friend"],
      categoryLabel: "Diplomatic Forgetfulness & Read-Receipt Treason",
      sectionCode: "Section 365-BD",
      actTitle: "The Sacred Birthday Memory & Prompt Reply Act, 2026",
      gravity: "High Friendship Turmoil",
      chargeTitle: "Friendship Memory Negligence",
      lawExplanation: "Forgetting birthdays or leaving companions on Seen while replying telepathically inside your head disturbs Group-Chat Peace.",
      punishments: [
        "Buy an emergency pastry and deliver a 20-second royal fanfare speech.",
        "Reply within 3 minutes to the next five messages from friends without using 'ok' or a thumbs-up.",
        "Write the forgotten date on three sticky notes shaped like crowns."
      ],
      sample: "I forgot my friend's birthday."
    },
    {
      id: "procrastination",
      keywords: ["postpone", "postponed", "assignment", "homework", "study", "deadline", "tomorrow", "later", "work", "kaaj"],
      categoryLabel: "Chronic Deadline Evasion & Tomorrow-ism",
      sectionCode: "Section 808-Z",
      actTitle: "The 'I Will Start Tomorrow' Chronic Postponement Act, 2026",
      gravity: "Severe Deadline Avoidance",
      chargeTitle: "Chronic Tomorrow-ism",
      lawExplanation: "Repeatedly delegating assignments and urgent tasks to future-you without written consent violates Calendar Fairness.",
      punishments: [
        "Complete 25 uninterrupted minutes of the postponed task before opening any snack.",
        "Draft a formal treaty of peace with Future-You and sign it with a blue pen.",
        "Chant 'Not tomorrow, maybe in ten minutes' three times before the Bench."
      ],
      sample: "I postponed my assignment again."
    },
    {
      id: "fridge-staring",
      keywords: ["fridge", "refrigerator", "door", "expecting", "kitchen"],
      categoryLabel: "Refrigerator Sorcery & Wishful Cooling Inspection",
      sectionCode: "Section 007-R",
      actTitle: "The Magical Refrigerator Respawn Delusion Act, 2026",
      gravity: "Domestic Illusion Level 4",
      chargeTitle: "Appliance Wishfulness",
      lawExplanation: "Opening the refrigerator repeatedly without buying groceries constitutes Illegal Wishful Snack Thinking.",
      punishments: [
        "Write a polite thank-you note to the refrigerator light bulb for working overtime.",
        "Stand before an open empty shelf and contemplate reality for 30 seconds.",
        "Purchase at least one actual biscuit packet before reopening the fridge."
      ],
      sample: "I opened the fridge 5 times expecting new food."
    },
    {
      id: "cha-addiction",
      keywords: ["cha", "tea", "chai", "coffee", "adda", "bhar", "cup"],
      categoryLabel: "Tannin Overdose & Adda-Fuelled Conspiracy",
      sectionCode: "Section 777-C",
      actTitle: "The Excessive Bhar-Cha Consumption Regulation, 2026",
      gravity: "High Aromatic Dependency",
      chargeTitle: "Excessive Adda Brewing",
      lawExplanation: "Declaring 'one more cup of cha, then we work' more than four times daily constitutes Regulated Adda Procrastination.",
      punishments: [
        "Drink one full glass of plain water before your next celebratory cup of cha.",
        "Serve honorary ginger tea to Bailiff Gobordhan during the afternoon recess.",
        "Limit philosophical street-corner debates to 12 minutes per cup."
      ],
      sample: "I drank 6 cups of cha before noon."
    },
    {
      id: "academic-negligence",
      keywords: ["exam", "syllabus", "semester", "textbook", "notes", "fail", "cram", "midnight"],
      categoryLabel: "Academic Brinkmanship & Midnight Syllabus Sorcery",
      sectionCode: "Section 101-F",
      actTitle: "The Emergency One-Night Syllabus Miracle Prevention Act, 2026",
      gravity: "Critical Academic Recklessness",
      chargeTitle: "Midnight Syllabus Sorcery",
      lawExplanation: "Attempting to absorb an entire semester of textbooks between midnight and dawn violates the Laws of Cognitive Thermodynamics.",
      punishments: [
        "Open your textbook for 15 calm daylight minutes without touching caffeine or luck charms.",
        "Submit a formal apology to your highlighters for severe nocturnal overuse.",
        "Teach one ridiculous chapter summary to a house plant."
      ],
      sample: "I tried to finish the full syllabus at 2 AM."
    },
    {
      id: "time-management",
      keywords: ["late", "5 minutes", "on the way", "reaching", "reach", "traffic", "wait", "waiting"],
      categoryLabel: "Temporal Distortion & Phantom Arrival Syndrome",
      sectionCode: "Section 555-T",
      actTitle: "The '5 Minutes Away' False Prophecy Prohibition Act, 2026",
      gravity: "High Chronological Deception",
      chargeTitle: "Unlicensed Time Distortion",
      lawExplanation: "Claiming 'almost there' while still hunting for a sock at home stretches Friend Minutes illegally beyond 60 Earth seconds.",
      punishments: [
        "Arrive 10 minutes early to your next hangout and hold everyone's bags ceremonially.",
        "Send an honest GPS confession before claiming you are 'just downstairs'.",
        "Serve as Official Timekeeper with an imaginary pocket watch for one afternoon."
      ],
      sample: "I said 5 minutes while still in bed."
    },
    {
      id: "household-offence",
      keywords: ["dish", "dishes", "sink", "soak", "laundry", "chair", "room", "socks", "mess", "clean", "towel"],
      categoryLabel: "Domestic Disorder & Sink Sovereignty Breach",
      sectionCode: "Section 808-H",
      actTitle: "The Kitchen Sink Sovereignty & Chair-Mountain Act, 2026",
      gravity: "Chronic Domestic Gravity",
      chargeTitle: "Chair-Mountain Construction",
      lawExplanation: "Leaving dirty dishes 'to soak' for days or burying bedroom chairs under laundry piles breaches Domestic Order.",
      punishments: [
        "Rescue the bedroom chair so it may see sunlight before dusk.",
        "Wash two innocent spoons immediately with zero dramatic sighing.",
        "Fold one wandering sock and reunite it with its rightful sibling."
      ],
      sample: "I left dishes to soak for 3 days."
    },
    {
      id: "entertainment-offence",
      keywords: ["episode", "series", "binge", "netflix", "movie", "show", "season", "cliffhanger"],
      categoryLabel: "Chronological Binge-Watching & Plot-Twist Hypnosis",
      sectionCode: "Section 300-B (Binge)",
      actTitle: "The 'Just One Episode' Self-Deception Act, 2026",
      gravity: "High Cliffhanger Captivity",
      chargeTitle: "Indictable Autoplay Surrender",
      lawExplanation: "Completing an entire series season during prime work or study hours is indictable Autoplay Surrender.",
      punishments: [
        "Turn off Autoplay for 48 hours and stare boldly at the end credits.",
        "Recite a dramatic spoiler-free apology to your neglected to-do list.",
        "Drink a full bottle of water between every episode."
      ],
      sample: "I watched 8 episodes instead of working."
    }
  ];

  var DEFAULT_LAW = {
    id: "general-mischief",
    keywords: [],
    categoryLabel: "General Domestic Mischief & Unlicensed Nonsense",
    sectionCode: "Section 999-AT",
    actTitle: "The Abol Tabol Miscellaneous Shenanigans Code, 2026",
    gravity: "High Comic Peculiarity",
    chargeTitle: "Unprecedented Everyday Nonsense",
    lawExplanation: "Engaging in inexplicable daily mischief that causes raised eyebrows among neighbours and elders violates Supreme Court Decor.",
    punishments: [
      "Perform one dramatic bow towards the nearest mirror and promise mild improvement.",
      "Sponsor a round of jhalmuri or biscuits for whoever witnessed this nonsense.",
      "Report back to the Hall of Shame after 24 hours of suspiciously responsible behaviour."
    ],
    sample: "I rehearsed an argument in the shower and lost."
  };

  var INITIAL_RECORDS = [
    {
      id: "seed-1",
      caseNumber: "AT-2026-108",
      defendantName: "Anirban Sen",
      rawCrime: "I slept until 12 PM on a Monday.",
      sectionCode: "Section 420-B",
      actTitle: "The Anti-Noon Sleeping & Sunlight Protection Act, 2026",
      chargeTitle: "Grand Larceny of Morning Daylight",
      selectedDefence: "\"The bed and pillow formed an inescapable gravitational field until 12 PM, Your Honour!\"",
      judgeReaction: "Are you claiming your mattress possesses gravitational anomalies stronger than Jupiter? Bailiff, arrest that bolster pillow!",
      juryMajority: "Double Punishment!",
      verdictTitle: "GUILTY WITH RIDICULOUS CIRCUMSTANCES",
      verdictSummary: "Convicted of Grand Larceny of Morning Daylight! Gravity was deemed an insufficient excuse.",
      punishment: "Serve one full afternoon as the Royal Court's Official Pillow Hardness Inspector.",
      timestamp: "18 Dec 2026"
    },
    {
      id: "seed-2",
      caseNumber: "AT-2026-214",
      defendantName: "Sayak Samanta",
      rawCrime: "I ate my friend's biryani potato without asking.",
      sectionCode: "Section 302-C (Chutney)",
      actTitle: "The Sacred Tiffin & Unattended Biryani Preservation Act, 2026",
      chargeTitle: "Unauthorised Biryani Appropriation",
      selectedDefence: "\"Your Honour, I was merely conducting an urgent quality and poison inspection on the biryani!\"",
      judgeReaction: "How noble! You heroically risked your life by eating the entire potato and licking the foil clean!",
      juryMajority: "Appoint Official Inspector",
      verdictTitle: "GUILTY OF CULINARY TREASON",
      verdictSummary: "Unanimously guilty on all counts! No friend's potato is safe around your fork.",
      punishment: "Sponsor one full plate of biryani (plus extra chutney) for the aggrieved friend immediately.",
      timestamp: "18 Dec 2026"
    }
  ];

  var state = {
    activeTab: "COURTROOM",
    stage: "ENTRY",
    defendantName: "",
    crimeInput: "",
    errorMessage: "",
    trial: null,
    records: loadRecords(),
    muted: false,
    musicOn: true,
    voiceOn: true,
    bengaliVoice: true,
    selectedVoiceURI: "AUTO",
    isSpeaking: false,
    speakingSpeaker: null,
    speakingLine: "",
    lastSpeech: null,
    copiedCertificate: false
  };

  function loadRecords() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        var parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return INITIAL_RECORDS.slice();
  }

  function saveRecords(list) {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function eachNode(list, fn) {
    if (!list) return;
    for (var i = 0; i < list.length; i++) fn(list[i], i);
  }

  /* ===================== AUDIO & MUSIC ENGINE ===================== */
  var audio = {
    ctx: null,
    musicTimer: null,
    musicPlaying: false,
    musicGain: null,
    musicStep: 0,
    gibberishTimer: null,
    gibberishNonce: 0,

    ensureContext: function () {
      try {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!this.ctx) this.ctx = new AudioCtx();
        if (this.ctx.state === "suspended" && typeof this.ctx.resume === "function") {
          this.ctx.resume().catch(function () {});
        }
        return this.ctx;
      } catch (e) { return null; }
    },

    unlock: function () {
      var c = this.ensureContext();
      if (c && state.musicOn && !state.muted && !this.musicPlaying) this.startMusic();
      return c;
    },

    startMusic: function () {
      if (state.muted || !state.musicOn) return;
      var c = this.ensureContext();
      if (!c) return;
      if (this.musicPlaying) { this.updateMusicDuck(); return; }
      this.musicPlaying = true;
      try {
        if (!this.musicGain) {
          this.musicGain = c.createGain();
          this.musicGain.connect(c.destination);
        }
        this.updateMusicDuck();
      } catch (e) {}

      var self = this;
      var scale = [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];
      var bass = [130.81, 130.81, 196.0, 196.0, 174.61, 196.0, 130.81, 196.0];
      var tick = function () {
        if (!self.musicPlaying || state.muted || !state.musicOn) return;
        var ctx = self.ensureContext();
        if (!ctx || !self.musicGain) return;
        try {
          var now = ctx.currentTime;
          var idx = self.musicStep % scale.length;
          self.musicStep += 1;
          var osc = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(scale[idx], now);
          f.type = "lowpass";
          f.frequency.setValueAtTime(900, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.16, now + 0.04);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
          osc.connect(f); f.connect(g); g.connect(self.musicGain);
          osc.start(now); osc.stop(now + 0.7);
          if (idx % 2 === 0) {
            var dOsc = ctx.createOscillator(), dG = ctx.createGain();
            dOsc.type = "sine"; dOsc.frequency.setValueAtTime(bass[idx], now);
            dG.gain.setValueAtTime(0.0001, now);
            dG.gain.linearRampToValueAtTime(0.11, now + 0.12);
            dG.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
            dOsc.connect(dG); dG.connect(self.musicGain);
            dOsc.start(now); dOsc.stop(now + 1.4);
          }
        } catch (e) {}
      };
      tick();
      this.musicTimer = window.setInterval(tick, 760);
    },

    stopMusic: function () {
      this.musicPlaying = false;
      if (this.musicTimer) { window.clearInterval(this.musicTimer); this.musicTimer = null; }
      if (this.musicGain && this.ctx) {
        try { this.musicGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05); } catch (e) {}
      }
    },

    updateMusicDuck: function () {
      if (!this.musicGain || !this.ctx) return;
      try {
        var target = (!state.musicOn || state.muted) ? 0.0001 : (state.isSpeaking ? 0.016 : 0.05);
        this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
      } catch (e) {}
    },

    playTone: function (freq, duration, type, gainVal, delay) {
      if (state.muted) return;
      var c = this.ensureContext();
      if (!c) return;
      try {
        var start = c.currentTime + (delay || 0);
        var osc = c.createOscillator(), gain = c.createGain();
        osc.type = type || "triangle";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(gainVal || 0.08, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.connect(gain); gain.connect(c.destination);
        osc.start(start); osc.stop(start + duration + 0.03);
      } catch (e) {}
    },

    playGavel: function () {
      this.playTone(135, 0.14, "triangle", 0.18, 0);
      this.playTone(92, 0.2, "sine", 0.2, 0.04);
      this.playTone(142, 0.14, "triangle", 0.16, 0.22);
      this.playTone(88, 0.22, "sine", 0.18, 0.26);
    },

    playFanfare: function () {
      this.playTone(392, 0.14, "triangle", 0.08, 0);
      this.playTone(523.25, 0.16, "triangle", 0.09, 0.12);
      this.playTone(659.25, 0.28, "triangle", 0.1, 0.24);
    },

    playStamp: function () {
      this.playTone(98, 0.16, "square", 0.07, 0);
      this.playTone(146, 0.18, "triangle", 0.12, 0.04);
    },

    playClick: function () { this.playTone(540, 0.05, "sine", 0.035, 0); },

    stopVoiceGibberish: function () {
      this.gibberishNonce += 1;
      if (this.gibberishTimer) { window.clearInterval(this.gibberishTimer); this.gibberishTimer = null; }
    },

    playVoiceGibberish: function (speaker, text, onDone) {
      this.stopVoiceGibberish();
      var myNonce = this.gibberishNonce;
      var c = this.ensureContext();
      if (!c || state.muted || !state.voiceOn) { if (onDone) onDone(); return; }

      var pitchMap = { judge: 108, announcer: 132, bailiff: 118, defendant: 126 };
      var stepMap = { judge: 135, announcer: 115, bailiff: 125, defendant: 120 };
      var basePitch = pitchMap[speaker] || 120;
      var stepMs = stepMap[speaker] || 125;

      var words = String(text || "").trim().split(/\s+/).filter(Boolean);
      var syllables = Math.min(20, Math.max(7, words.length));
      var count = 0;
      var self = this;

      var emit = function () {
        if (self.gibberishNonce !== myNonce || state.muted || !state.voiceOn || count >= syllables) {
          self.stopVoiceGibberish();
          if (onDone) onDone();
          return;
        }
        count += 1;
        try {
          var ctx = self.ensureContext();
          if (!ctx) return;
          var now = ctx.currentTime;
          var osc = ctx.createOscillator(), formant = ctx.createBiquadFilter(), g = ctx.createGain();
          var cadence = (count % 4 === 0) ? 1.07 : (count % 3 === 0 ? 0.94 : 1.0);
          var f0 = basePitch * cadence + ((count * 11) % 16) - 8;
          osc.type = "triangle";
          osc.frequency.setValueAtTime(f0, now);
          osc.frequency.linearRampToValueAtTime(f0 * 0.96, now + 0.06);
          formant.type = "lowpass";
          formant.frequency.setValueAtTime(480, now);
          formant.Q.setValueAtTime(1.4, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.065, now + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
          osc.connect(formant); formant.connect(g); g.connect(ctx.destination);
          osc.start(now); osc.stop(now + 0.11);
        } catch (e) {}
      };
      emit();
      this.gibberishTimer = window.setInterval(emit, stepMs);
    }
  };

  /* ===================== AI VOICE ENGINE ===================== */
  function getHumanBengaliLine(speaker, text) {
    if (!state.bengaliVoice) return text;
    if (/[\u0980-\u09FF]/.test(text || "")) return text;

    var defendantName = state.trial ? state.trial.defendantName : "অভিযুক্ত";
    if (speaker === "announcer") {
      return "শুনুন, শুনুন! " + defendantName + " আজ এই আদালতে উপস্থিত। তাঁর বিরুদ্ধে তিনটি গুরুতর অভিযোগ দায়ের করা হয়েছে।";
    }
    if (speaker === "bailiff") {
      return "মাননীয় বিচারপতি, " + defendantName + " একটি অত্যন্ত দুর্বল এবং বিনীত যুক্তি পেশ করার অনুমতি চেয়েছেন।";
    }
    if (speaker === "judge") {
      if (/mercy|forgiven|emotion/i.test(text)) {
        return "আদেশ হল। মানবিক দৃষ্টিভঙ্গি ও আন্তরিক স্বীকারোক্তিকে গুরুত্ব দিয়ে বিশেষ করুণা দেখানো হল।";
      }
      if (/guilty|sentence|verdict|guilty/i.test(text)) {
        return "আদেশ হল। আদালতের নিরপেক্ষ বিচারে অভিযুক্ত দোষী সাব্যস্ত। এখন শাস্তির আদেশ পাঠ করা হচ্ছে।";
      }
      return "বিচারপতি সাবধানে এই যুক্তিটি শুনছেন। আদালত সাধারণ মানুষের বিবেক এবং যুক্তিসঙ্গততার মাপকাঠিতে সিদ্ধান্ত নেবে।";
    }
    if (speaker === "defendant") {
      return "মাননীয় বিচারপতি, আমি আন্তরিকভাবে আমার ভুল স্বীকার করছি এবং দয়া করে আমার প্রতি করুণা করুন।";
    }
    return "নথি অনুযায়ী আদালতের কার্যক্রম চালিয়ে যাওয়া হচ্ছে।";
  }

  var voiceEngine = {
    voices: [],
    speakNonce: 0,
    delayTimer: null,
    watchdogTimer: null,
    maxTimer: null,
    keepAliveTimer: null,

    initVoices: function () {
      try {
        if (!("speechSynthesis" in window)) return;
        var list = window.speechSynthesis.getVoices() || [];
        if (list.length > 0) this.voices = list;
        var self = this;
        if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
          window.speechSynthesis.onvoiceschanged = function () {
            try {
              var updated = window.speechSynthesis.getVoices() || [];
              if (updated.length > 0) {
                self.voices = updated;
                updateVoiceSelectorOptions();
              }
            } catch (e) {}
          };
        }
      } catch (e) {}
    },

    getVoices: function () {
      if ((!this.voices || !this.voices.length) && ("speechSynthesis" in window)) {
        try {
          var v = window.speechSynthesis.getVoices() || [];
          if (v.length) this.voices = v;
        } catch (e) {}
      }
      return this.voices || [];
    },

    scoreVoice: function (v, text) {
      var hasBengali = /[\u0980-\u09FF]/.test(text || "");
      if (state.bengaliVoice) hasBengali = true;
      var lang = String(v.lang || "").toLowerCase();
      var name = String(v.name || "").toLowerCase();
      var s = 0;

      if (/(natural|neural|online|enhanced|premium|wavenet|studio)/.test(name)) s += 65;
      if (/(microsoft|google|apple)/.test(name)) s += 15;
      if (v.localService) s += 10;
      if (/(bangla|bengali|bn[-_]?in|parbik|ishita|shreya|aarti|raveena|madhur|rishi|hemant|prabhat)/.test(name + " " + lang)) s += 150;

      if (/\b(male|man|rishi|prabhat|ravi|hemant|madhur|bashkar|ryan|guy|andrew|brian|christopher|daniel|arthur|oliver|george|james|mark|david|alex|aaron|nathan|eric|liam|mitchell|steffan|roger|sean|gordon|thomas|evan|antony|william|connor|sam)\b/.test(name)) {
        s += 110;
      }
      if (/\b(female|woman|girl|zira|samantha|victoria|karen|moira|tessa|fiona|serena|kate|martha|stephanie|neerja|lekha|veena|heera|kalpana|priya|tanisha|hazel|susan|libby|sonia|aria|jenny|michelle|ava|emma|ana|clara|natasha|catherine|allison|alice|ellen|sara|nicky|kathy|princess)\b/.test(name) ||
          name.indexOf("google us english") !== -1) {
        s -= 140;
      }
      if (/(espeak|whisper|zarvox|trinoids|bubbles|cellos|bells|bad news|good news|albert|fred|junior|ralph|boing|organ|superstar)/.test(name)) {
        s -= 180;
      }

      if (hasBengali) {
        if (lang.indexOf("bn") === 0) s += 90;
        else s -= 180;
      } else {
        if (lang === "en-in") s += 38;
        else if (lang.indexOf("en-gb") === 0) s += 35;
        else if (lang.indexOf("en") === 0) s += 25;
        else s -= 80;
      }
      return s;
    },

    getSortedVoices: function (text) {
      var list = this.getVoices().slice();
      var self = this;
      list.sort(function (a, b) {
        return self.scoreVoice(b, text || "") - self.scoreVoice(a, text || "");
      });
      return list;
    },

    pickVoice: function (text, speaker) {
      var list = this.getVoices();
      if (!list.length) return null;
      if (state.selectedVoiceURI !== "AUTO" && state.selectedVoiceURI !== "SYNTH") {
        for (var i = 0; i < list.length; i++) {
          if (list[i].voiceURI === state.selectedVoiceURI) return list[i];
        }
      }
      var sorted = this.getSortedVoices(text);
      if (state.bengaliVoice) {
        var bengaliVoices = [];
        for (var b = 0; b < sorted.length; b++) {
          if (String(sorted[b].lang || "").toLowerCase().indexOf("bn") === 0) bengaliVoices.push(sorted[b]);
        }
        if (bengaliVoices.length) return bengaliVoices[0];
      }
      var malePool = [];
      for (var m = 0; m < sorted.length; m++) {
        if (this.scoreVoice(sorted[m], text) >= 100) malePool.push(sorted[m]);
      }
      if (malePool.length > 1) {
        var idxMap = { judge: 0, announcer: 1, bailiff: 2 % malePool.length, defendant: malePool.length > 3 ? 3 : 1 };
        return malePool[idxMap[speaker] || 0] || malePool[0];
      }
      return sorted[0] || list[0];
    },

    stop: function () {
      this.speakNonce += 1;
      if (this.delayTimer) { window.clearTimeout(this.delayTimer); this.delayTimer = null; }
      if (this.watchdogTimer) { window.clearTimeout(this.watchdogTimer); this.watchdogTimer = null; }
      if (this.maxTimer) { window.clearTimeout(this.maxTimer); this.maxTimer = null; }
      if (this.keepAliveTimer) { window.clearInterval(this.keepAliveTimer); this.keepAliveTimer = null; }
      audio.stopVoiceGibberish();
      try {
        if ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
      if (state.isSpeaking || state.speakingSpeaker) {
        state.isSpeaking = false;
        state.speakingSpeaker = null;
        audio.updateMusicDuck();
        updateSpeakingVisuals();
      }
    },

    speak: function (speaker, text) {
      this.stop();
      var cleanText = getHumanBengaliLine(speaker, String(text || "").trim());
      if (!cleanText) return;
      state.lastSpeech = { speaker: speaker, text: cleanText };
      state.speakingLine = cleanText;

      if (!state.voiceOn || state.muted) {
        updateDialogueConsole(speaker, cleanText, false);
        return;
      }

      audio.unlock();
      var myNonce = this.speakNonce;
      var self = this;

      state.isSpeaking = true;
      state.speakingSpeaker = speaker;
      audio.updateMusicDuck();
      updateSpeakingVisuals();
      updateDialogueConsole(speaker, cleanText, true);

      var finishSpeaking = function () {
        if (self.speakNonce !== myNonce) return;
        if (self.watchdogTimer) { window.clearTimeout(self.watchdogTimer); self.watchdogTimer = null; }
        if (self.maxTimer) { window.clearTimeout(self.maxTimer); self.maxTimer = null; }
        if (self.keepAliveTimer) { window.clearInterval(self.keepAliveTimer); self.keepAliveTimer = null; }
        state.isSpeaking = false;
        state.speakingSpeaker = null;
        audio.updateMusicDuck();
        updateSpeakingVisuals();
        updateDialogueConsole(speaker, cleanText, false);
      };

      var triggerSynth = function () {
        if (self.speakNonce !== myNonce) return;
        try {
          if ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
            window.speechSynthesis.cancel();
          }
        } catch (e) {}
        audio.playVoiceGibberish(speaker, cleanText, finishSpeaking);
      };

      var words = cleanText.split(/\s+/).filter(Boolean).length;
      this.maxTimer = window.setTimeout(finishSpeaking, Math.min(14000, Math.max(3000, words * 520)));

      var canTTS = state.selectedVoiceURI !== "SYNTH" &&
        ("speechSynthesis" in window) &&
        typeof window.SpeechSynthesisUtterance === "function";

      if (!canTTS) {
        triggerSynth();
        return;
      }

      this.delayTimer = window.setTimeout(function () {
        if (self.speakNonce !== myNonce) return;
        try {
          var synth = window.speechSynthesis;
          if (typeof synth.resume === "function") synth.resume();

          var utter = new window.SpeechSynthesisUtterance(cleanText);
          var chosen = self.pickVoice(cleanText, speaker);
          if (chosen) {
            utter.voice = chosen;
            utter.lang = state.bengaliVoice ? "bn-IN" : (chosen.lang || "en-GB");
          } else {
            utter.lang = /[\u0980-\u09FF]/.test(cleanText) ? "bn-IN" : "en-GB";
          }

          var profiles = {
            judge: { pitch: 0.94, rate: 0.86 },
            announcer: { pitch: 1.0, rate: 0.9 },
            bailiff: { pitch: 0.96, rate: 0.88 },
            defendant: { pitch: 1.02, rate: 0.92 }
          };
          var p = profiles[speaker] || { pitch: 0.98, rate: 0.99 };
          utter.pitch = p.pitch;
          utter.rate = p.rate;
          utter.volume = 1.0;

          var started = false;
          utter.onstart = function () {
            if (self.speakNonce !== myNonce) return;
            started = true;
            if (self.watchdogTimer) { window.clearTimeout(self.watchdogTimer); self.watchdogTimer = null; }
            self.keepAliveTimer = window.setInterval(function () {
              if (self.speakNonce !== myNonce) return;
              try {
                if (synth.speaking) { synth.pause(); synth.resume(); }
              } catch (e) {}
            }, 9000);
          };
          utter.onend = function () { finishSpeaking(); };
          utter.onerror = function () { if (!started) triggerSynth(); else finishSpeaking(); };

          synth.speak(utter);

          self.watchdogTimer = window.setTimeout(function () {
            if (self.speakNonce !== myNonce) return;
            if (!started && !synth.speaking) triggerSynth();
          }, 420);
        } catch (e) {
          triggerSynth();
        }
      }, 65);
    }
  };

  /* ===================== CRIME & VERDICT ENGINE ===================== */
  function analyzeCrime(nameRaw, crimeRaw) {
    var defendant = String(nameRaw || "").trim() || "Anonymous Citizen";
    var rawCrime = String(crimeRaw || "").trim().replace(/\s+/g, " ");
    var lower = rawCrime.toLowerCase();

    var matched = DEFAULT_LAW, bestScore = 0;
    for (var i = 0; i < CRIME_LAWS.length; i++) {
      var law = CRIME_LAWS[i], score = 0;
      for (var k = 0; k < law.keywords.length; k++) {
        if (lower.indexOf(law.keywords[k]) !== -1) score += 1;
      }
      if (score > bestScore) { bestScore = score; matched = law; }
    }

    var seed = 0;
    for (var c = 0; c < rawCrime.length; c++) seed = (seed * 31 + rawCrime.charCodeAt(c)) % 100000;
    var caseNum = "AT-2026-" + String(100 + (seed % 899));
    var subject = rawCrime.replace(/^i\s+/i, "").replace(/[.!?]+$/, "") || "mysterious daily chaos";

    var charges = [
      {
        code: matched.sectionCode,
        title: matched.chargeTitle,
        desc: "Direct violation of " + matched.actTitle + " arising from \"" + rawCrime + "\"."
      },
      {
        code: "Section 19-K",
        title: "Aggravated Contempt of Common Sense",
        desc: "Conducting \"" + subject + "\" in broad confidence without obtaining clearance from elders or friends."
      },
      {
        code: "Section 77-H",
        title: "Disturbance of Household Peace",
        desc: "Causing elevated eyebrow raises and dramatic sighs across the jurisdiction."
      }
    ];

    var defences = [
      {
        id: "def-sympathetic",
        label: "Emotional Honesty",
        tone: "sympathetic",
        argument: "\"Your Honour, in my defence, " + subject + " happened in a moment of pure human weakness—and I sincerely regret it!\"",
        judgeReaction: "Hmm... disarmingly honest! Even Bailiff Gobordhan just wiped away a tiny tear."
      },
      {
        id: "def-technical",
        label: "Scientific Technicality",
        tone: "technical",
        argument: "\"My Lord, under local gravity and Bengali Standard Time, " + subject + " constitutes an unavoidable atmospheric anomaly!\"",
        judgeReaction: "Atmospheric anomaly?! Are you blaming Kolkata humidity for your own bad choices?!"
      },
      {
        id: "def-audacious",
        label: "Shameless Audacity",
        tone: "audacious",
        argument: "\"Frankly, Your Honour, " + subject + " was an artistic masterstroke designed to test everyone's patience!\"",
        judgeReaction: "SILENCE! The sheer audacity of that excuse nearly cracked my teakwood gavel!"
      }
    ];

    return {
      caseNumber: caseNum,
      seed: seed,
      defendantName: defendant,
      rawCrime: rawCrime,
      subject: subject,
      law: matched,
      sectionCode: matched.sectionCode,
      actTitle: matched.actTitle,
      chargeTitle: matched.chargeTitle,
      gravity: matched.gravity,
      lawExplanation: matched.lawExplanation,
      charges: charges,
      narratorAnnouncement: "Hear ye, hear ye! Citizen " + defendant + " is summoned before Justice Hojoborolo Ray on 3 counts of " + matched.chargeTitle + ": \"" + rawCrime + "\"!",
      defences: defences,
      selectedDefence: null,
      verdict: null,
      timestamp: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };
  }

  function buildVerdict(trial, juryChoice) {
    var def = trial.selectedDefence || trial.defences[0];
    var punishment = trial.law.punishments[(trial.seed + def.id.length) % trial.law.punishments.length];
    var verdictTitle = "GUILTY OF " + trial.chargeTitle.toUpperCase();
    var verdictSummary = "Unanimously convicted on all 3 counts under " + trial.sectionCode + ".";
    var judgeClosing = "Order! Let the Royal Archives permanently record \"" + trial.rawCrime + "\"!";
    var merciful = false;

    if (def.tone === "sympathetic" && juryChoice === "Mercy Requested") {
      verdictTitle = "GUILTY BUT EMOTIONALLY FORGIVEN";
      verdictSummary = "Technically guilty, yet " + trial.defendantName + "'s heartfelt confession melted the Supreme Bench.";
      judgeClosing = "You broke " + trial.sectionCode + ", " + trial.defendantName + ", yet honesty wins royal mercy!";
      punishment += " (Softened with one complimentary cup of ginger cha!)";
      merciful = true;
    } else if (def.tone === "audacious") {
      verdictTitle = "GUILTY WITH RIDICULOUS CIRCUMSTANCES";
      verdictSummary = "Combining \"" + trial.rawCrime + "\" with that shameless excuse broke our Comedy Seismograph.";
      judgeClosing = "Magnificent audacity! Bailiff, carve this excuse in gold inside the Hall of Shame!";
      if (juryChoice === "Double Punishment!") punishment += " (Doubled due to thunderous Jury demand!)";
    } else if (def.tone === "technical" && juryChoice !== "Double Punishment!") {
      verdictTitle = "PARTIALLY GUILTY (WITH JUDICIAL EYEBROW RAISE)";
      verdictSummary = "Partially guilty. The Bench found your pseudo-scientific logic oddly clever—yet deeply suspicious.";
      judgeClosing = "Scientific jargon cannot erase \"" + trial.subject + "\", " + trial.defendantName + "!";
    } else if (juryChoice === "Appoint Official Inspector") {
      punishment += " Plus mandatory 48-hour appointment as Honorary Inspector!";
    } else if (juryChoice === "Double Punishment!") {
      punishment += " (Doubled by unanimous Jury outcry!)";
    }

    return {
      verdictTitle: verdictTitle,
      verdictSummary: verdictSummary,
      judgeClosing: judgeClosing,
      punishment: punishment,
      juryMajority: juryChoice,
      merciful: merciful
    };
  }

  /* ===================== UNREAL/AURA RIGGED 2D CHARACTERS ===================== */
  function sealSvg(size) {
    var px = size || 88;
    return '<svg viewBox="0 0 140 140" width="' + px + '" height="' + px + '" aria-hidden="true">' +
      '<defs>' +
      '  <radialGradient id="sealGoldGrad" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/></radialGradient>' +
      '  <radialGradient id="sealCoreGrad" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#991b1b"/><stop offset="100%" stop-color="#3b0712"/></radialGradient>' +
      '</defs>' +
      '<circle cx="70" cy="70" r="65" fill="none" stroke="url(#sealGoldGrad)" stroke-width="3" stroke-dasharray="5 3"/>' +
      '<circle cx="70" cy="70" r="57" fill="url(#sealCoreGrad)" stroke="#fde68a" stroke-width="2.5"/>' +
      '<circle cx="70" cy="70" r="46" fill="none" stroke="#e7b95a" stroke-width="1" stroke-dasharray="2 3"/>' +
      '<path d="M70 30 L80 48 L98 48 L84 62 L90 80 L70 70 L50 80 L56 62 L42 48 L60 48 Z" fill="url(#sealGoldGrad)"/>' +
      '<rect x="48" y="84" width="44" height="6" rx="3" fill="#fde68a"/>' +
      '<text x="70" y="106" text-anchor="middle" fill="#fef3c7" font-size="9.5" font-weight="800" font-family="serif" letter-spacing="1.4">ROYAL DECREE</text>' +
      '</svg>';
  }

  function mouthMarkup(cx, cy, isSpeaking, mood) {
    if (isSpeaking) {
      return '<ellipse class="mouth-active" cx="' + cx + '" cy="' + cy + '" rx="7" ry="4.5" fill="#450a0a" stroke="#1b100b" stroke-width="1.4"/>';
    }
    if (mood === "shocked") {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="4.8" fill="#450a0a" stroke="#1b100b" stroke-width="1.4"/>';
    }
    return '<path d="M ' + (cx - 7) + ' ' + cy + ' Q ' + cx + ' ' + (cy + 5) + ' ' + (cx + 7) + ' ' + cy + '" fill="none" stroke="#3b160e" stroke-width="2.2" stroke-linecap="round"/>';
  }

  function eyesMarkup(lx, rx, cy, irisColor, glasses) {
    var html = '' +
      '<ellipse cx="' + lx + '" cy="' + cy + '" rx="6.2" ry="4.5" fill="#fffaf0"/>' +
      '<ellipse cx="' + rx + '" cy="' + cy + '" rx="6.2" ry="4.5" fill="#fffaf0"/>' +
      '<circle cx="' + lx + '" cy="' + cy + '" r="3.2" fill="' + irisColor + '"/>' +
      '<circle cx="' + rx + '" cy="' + cy + '" r="3.2" fill="' + irisColor + '"/>' +
      '<circle cx="' + lx + '" cy="' + cy + '" r="1.6" fill="#0d0807"/>' +
      '<circle cx="' + rx + '" cy="' + cy + '" r="1.6" fill="#0d0807"/>' +
      '<circle cx="' + (lx - 1.1) + '" cy="' + (cy - 1.2) + '" r="1.1" fill="#ffffff"/>' +
      '<circle cx="' + (rx - 1.1) + '" cy="' + (cy - 1.2) + '" r="1.1" fill="#ffffff"/>';
    if (glasses === "round") {
      html += '<circle cx="' + lx + '" cy="' + cy + '" r="9" fill="rgba(253,230,138,0.08)" stroke="#f5d076" stroke-width="1.8"/>' +
        '<circle cx="' + rx + '" cy="' + cy + '" r="9" fill="rgba(253,230,138,0.08)" stroke="#f5d076" stroke-width="1.8"/>' +
        '<line x1="' + (lx + 9) + '" y1="' + cy + '" x2="' + (rx - 9) + '" y2="' + cy + '" stroke="#f5d076" stroke-width="1.8"/>';
    } else if (glasses === "square") {
      html += '<rect x="' + (lx - 8.5) + '" y="' + (cy - 7) + '" width="17" height="14" rx="3" fill="rgba(253,230,138,0.07)" stroke="#f5d076" stroke-width="1.8"/>' +
        '<rect x="' + (rx - 8.5) + '" y="' + (cy - 7) + '" width="17" height="14" rx="3" fill="rgba(253,230,138,0.07)" stroke="#f5d076" stroke-width="1.8"/>' +
        '<line x1="' + (lx + 8.5) + '" y1="' + cy + '" x2="' + (rx - 8.5) + '" y2="' + cy + '" stroke="#f5d076" stroke-width="1.8"/>';
    }
    return html;
  }

  function rigCharacterSvg(role, mood, isSpeaking) {
    var uid = role + "-" + (mood || "n");
    var glowR = isSpeaking ? "56%" : "44%";
    var sharedDefs = '' +
      '  <radialGradient id="skin-' + uid + '" cx="42%" cy="32%" r="68%"><stop offset="0%" stop-color="#f3c59b"/><stop offset="55%" stop-color="#d89362"/><stop offset="100%" stop-color="#8b4d2b"/></radialGradient>' +
      '  <linearGradient id="gold-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef3c7"/><stop offset="48%" stop-color="#e7b95a"/><stop offset="100%" stop-color="#92400e"/></linearGradient>' +
      '  <linearGradient id="wood-' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6b341c"/><stop offset="100%" stop-color="#2c130a"/></linearGradient>';

    if (role === "judge") {
      var browD = mood === "shocked"
        ? "M 85 73 Q 95 65 104 73 M 116 73 Q 125 65 135 73"
        : (mood === "angry" ? "M 85 73 L 103 79 M 135 73 L 117 79" : "M 85 76 Q 95 71 103 76 M 117 76 Q 125 71 135 76");
      return '<svg viewBox="0 0 220 240" role="img" aria-label="Justice Hojoborolo Ray">' +
        '<defs>' + sharedDefs +
        '  <radialGradient id="jg-' + uid + '" cx="50%" cy="36%" r="' + glowR + '"><stop offset="0%" stop-color="#b45309" stop-opacity="0.72"/><stop offset="55%" stop-color="#451a14" stop-opacity="0.9"/><stop offset="100%" stop-color="#0f070a"/></radialGradient>' +
        '  <linearGradient id="jrobe-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2b1b20"/><stop offset="60%" stop-color="#140c10"/><stop offset="100%" stop-color="#080507"/></linearGradient>' +
        '  <linearGradient id="jpag-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="50%" stop-color="#991b1b"/><stop offset="100%" stop-color="#450a0a"/></linearGradient>' +
        '</defs>' +
        '<rect width="220" height="240" rx="12" fill="url(#jg-' + uid + ')"/>' +
        '<path d="M 22 222 L 22 66 Q 110 8 198 66 L 198 222 Z" fill="rgba(26,11,14,0.88)" stroke="url(#gold-' + uid + ')" stroke-width="1.6"/>' +
        '<circle cx="110" cy="92" r="58" fill="none" stroke="#fde68a" stroke-width="1.1" stroke-dasharray="5 4" opacity="0.55"/>' +
        '<circle cx="42" cy="52" r="1.8" fill="#fde68a" opacity="0.7"/><circle cx="182" cy="48" r="2.2" fill="#fde68a" opacity="0.8"/><circle cx="174" cy="112" r="1.5" fill="#fde68a" opacity="0.5"/>' +
        '<path d="M 50 212 L 54 142 Q 110 122 166 142 L 170 212 Z" fill="url(#jrobe-' + uid + ')" stroke="url(#gold-' + uid + ')" stroke-width="1.8"/>' +
        '<polygon points="92,134 128,134 110,185" fill="#f6ebd6"/>' +
        '<path d="M 86 135 L 106 186 L 96 190 L 76 139 Z" fill="url(#jpag-' + uid + ')" stroke="url(#gold-' + uid + ')" stroke-width="1.4"/>' +
        '<path d="M 134 135 L 114 186 L 124 190 L 144 139 Z" fill="url(#jpag-' + uid + ')" stroke="url(#gold-' + uid + ')" stroke-width="1.4"/>' +
        '<g class="gavel-arm" style="transform-origin:156px 158px">' +
        '  <rect x="148" y="138" width="6" height="40" rx="3" transform="rotate(-24 150 156)" fill="#92400e" stroke="#1b100b" stroke-width="1.4"/>' +
        '  <rect x="137" y="128" width="28" height="12" rx="3" transform="rotate(-24 150 134)" fill="url(#gold-' + uid + ')" stroke="#1b100b" stroke-width="1.5"/>' +
        '</g>' +
        '<rect x="96" y="114" width="28" height="24" rx="10" fill="url(#skin-' + uid + ')" stroke="#2c130a" stroke-width="1.5"/>' +
        '<circle cx="75" cy="92" r="7" fill="#c78356" stroke="#2c130a" stroke-width="1.5"/><circle cx="145" cy="92" r="7" fill="#c78356" stroke="#2c130a" stroke-width="1.5"/>' +
        '<path d="M 75 74 Q 75 124 110 129 Q 145 124 145 74 Q 145 48 110 48 Q 75 48 75 74 Z" fill="url(#skin-' + uid + ')" stroke="#2c130a" stroke-width="1.8"/>' +
        '<path d="M 108 86 L 106 99 Q 110 101 114 99" fill="none" stroke="#8b4d2b" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M 74 103 Q 72 135 95 142 Q 110 146 125 142 Q 148 135 146 103 Q 128 118 110 118 Q 92 118 74 103 Z" fill="#f8f2e6" stroke="#2c130a" stroke-width="1.6"/>' +
        eyesMarkup(95, 125, 90, "#291811", "round") +
        '<path d="' + browD + '" fill="none" stroke="#fffaf0" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M 110 104 Q 90 102 74 110 Q 64 112 62 103 Q 71 104 79 98 Q 94 94 110 101 Q 126 94 141 98 Q 149 104 158 103 Q 156 112 146 110 Q 130 102 110 104 Z" fill="#fffaf0" stroke="#2c130a" stroke-width="1.6"/>' +
        mouthMarkup(110, 121, isSpeaking, mood) +
        '<path d="M 109 34 Q 103 12 122 6 Q 131 14 117 35 Z" fill="#fffaf0" stroke="#2c130a" stroke-width="1.5"/>' +
        '<path d="M 68 70 Q 65 39 110 32 Q 155 39 152 70 Q 130 60 110 64 Q 90 60 68 70 Z" fill="url(#jpag-' + uid + ')" stroke="#2c130a" stroke-width="1.8"/>' +
        '<path d="M 73 61 Q 96 47 146 54 M 78 50 Q 110 40 146 64" fill="none" stroke="url(#gold-' + uid + ')" stroke-width="2.4"/>' +
        '<ellipse cx="110" cy="48" rx="6.5" ry="9" fill="url(#gold-' + uid + ')" stroke="#2c130a" stroke-width="1.4"/>' +
        '<ellipse cx="110" cy="48" rx="3" ry="4.5" fill="#dc2626"/>' +
        '<rect x="8" y="206" width="204" height="26" rx="4" fill="url(#wood-' + uid + ')" stroke="url(#gold-' + uid + ')" stroke-width="1.6"/>' +
        '<line x1="16" y1="210" x2="204" y2="210" stroke="rgba(253,230,138,0.35)" stroke-width="1"/>' +
        '</svg>';
    }

    if (role === "announcer") {
      return '<svg viewBox="0 0 220 240" role="img" aria-label="Shyamal Chatterjee Royal Announcer">' +
        '<defs>' + sharedDefs +
        '  <radialGradient id="ag-' + uid + '" cx="50%" cy="35%" r="' + glowR + '"><stop offset="0%" stop-color="#2563eb" stop-opacity="0.58"/><stop offset="55%" stop-color="#1e1b4b" stop-opacity="0.82"/><stop offset="100%" stop-color="#0d070c"/></radialGradient>' +
        '  <linearGradient id="acoat-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b91c1c"/><stop offset="100%" stop-color="#450a0a"/></linearGradient>' +
        '</defs>' +
        '<rect width="220" height="240" rx="12" fill="url(#ag-' + uid + ')"/>' +
        '<circle cx="110" cy="92" r="52" fill="none" stroke="rgba(253,230,138,0.32)" stroke-width="1" stroke-dasharray="3 4"/>' +
        '<path d="M 0 0 L 50 0 Q 36 95 20 240 L 0 240 Z" fill="#4c0d14" opacity="0.85"/>' +
        '<path d="M 220 0 L 170 0 Q 184 95 200 240 L 220 240 Z" fill="#4c0d14" opacity="0.85"/>' +
        '<path d="M 60 226 L 66 142 Q 110 130 154 142 L 160 226 Z" fill="url(#acoat-' + uid + ')" stroke="url(#gold-' + uid + ')" stroke-width="1.8"/>' +
        '<path d="M 96 138 L 124 138 L 110 176 Z" fill="#fde68a"/>' +
        '<rect x="97" y="114" width="26" height="24" rx="9" fill="url(#skin-' + uid + ')" stroke="#2c130a" stroke-width="1.5"/>' +
        '<path d="M 78 74 Q 78 122 110 127 Q 142 122 142 74 Q 142 50 110 50 Q 78 50 78 74 Z" fill="url(#skin-' + uid + ')" stroke="#2c130a" stroke-width="1.8"/>' +
        '<path d="M 108 88 L 107 98 Q 110 100 113 98" fill="none" stroke="#8b4d2b" stroke-width="1.6" stroke-linecap="round"/>' +
        eyesMarkup(95, 125, 89, "#1f140f", null) +
        '<path d="M 87 79 Q 95 73 103 79 M 117 79 Q 125 73 133 79" fill="none" stroke="#291811" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M 95 104 Q 110 98 125 104" fill="none" stroke="#291811" stroke-width="3.2" stroke-linecap="round"/>' +
        mouthMarkup(110, 114, isSpeaking, mood) +
        '<path d="M 72 68 Q 70 39 110 33 Q 150 39 148 68 Q 128 58 110 62 Q 92 58 72 68 Z" fill="url(#gold-' + uid + ')" stroke="#2c130a" stroke-width="1.8"/>' +
        '<path d="M 150 145 L 186 126 L 186 168 Z" fill="url(#gold-' + uid + ')" stroke="#78350f" stroke-width="1.6"/>' +
        '<rect x="136" y="144" width="22" height="5" rx="2" fill="#d97706"/>' +
        '</svg>';
    }

    if (role === "bailiff") {
      return '<svg viewBox="0 0 220 240" role="img" aria-label="Gobordhan Singh Royal Bailiff">' +
        '<defs>' + sharedDefs +
        '  <radialGradient id="bg-' + uid + '" cx="50%" cy="36%" r="' + glowR + '"><stop offset="0%" stop-color="#059669" stop-opacity="0.58"/><stop offset="55%" stop-color="#064e3b" stop-opacity="0.82"/><stop offset="100%" stop-color="#090b0c"/></radialGradient>' +
        '  <linearGradient id="bcoat-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#15803d"/><stop offset="100%" stop-color="#052e16"/></linearGradient>' +
        '</defs>' +
        '<rect width="220" height="240" rx="12" fill="url(#bg-' + uid + ')"/>' +
        '<rect x="10" y="0" width="22" height="240" fill="url(#wood-' + uid + ')" opacity="0.88"/>' +
        '<rect x="188" y="0" width="22" height="240" fill="url(#wood-' + uid + ')" opacity="0.88"/>' +
        '<circle cx="110" cy="92" r="52" fill="none" stroke="rgba(110,231,183,0.28)" stroke-width="1" stroke-dasharray="4 4"/>' +
        '<path d="M 62 228 L 66 142 Q 110 132 154 142 L 158 228 Z" fill="url(#bcoat-' + uid + ')" stroke="url(#gold-' + uid + ')" stroke-width="1.8"/>' +
        '<path d="M 74 140 L 90 137 L 148 208 L 132 212 Z" fill="#991b1b" stroke="url(#gold-' + uid + ')" stroke-width="1.3"/>' +
        '<rect x="97" y="114" width="26" height="24" rx="9" fill="url(#skin-' + uid + ')" stroke="#2c130a" stroke-width="1.5"/>' +
        '<path d="M 78 74 Q 78 122 110 127 Q 142 122 142 74 Q 142 50 110 50 Q 78 50 78 74 Z" fill="url(#skin-' + uid + ')" stroke="#2c130a" stroke-width="1.8"/>' +
        '<path d="M 108 87 L 107 98 Q 110 100 113 98" fill="none" stroke="#8b4d2b" stroke-width="1.6" stroke-linecap="round"/>' +
        eyesMarkup(95, 125, 88, "#1c1917", "square") +
        '<path d="M 88 75 Q 95 71 103 75 M 117 75 Q 125 71 132 75" fill="none" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round"/>' +
        mouthMarkup(110, 112, isSpeaking, mood) +
        '<path d="M 72 68 Q 70 42 110 37 Q 150 42 148 68 Z" fill="#064e3b" stroke="url(#gold-' + uid + ')" stroke-width="1.8"/>' +
        '<line x1="170" y1="74" x2="160" y2="232" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="170" cy="70" r="8" fill="url(#gold-' + uid + ')" stroke="#78350f" stroke-width="1.5"/>' +
        '</svg>';
    }

    return '<svg viewBox="0 0 220 240" role="img" aria-label="Defendant at Witness Dock">' +
      '<defs>' + sharedDefs +
      '  <radialGradient id="dg-' + uid + '" cx="50%" cy="36%" r="' + glowR + '"><stop offset="0%" stop-color="#d97706" stop-opacity="0.52"/><stop offset="55%" stop-color="#451a03" stop-opacity="0.78"/><stop offset="100%" stop-color="#0d070a"/></radialGradient>' +
      '  <linearGradient id="dkurta-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5ecd8"/><stop offset="100%" stop-color="#cbb896"/></linearGradient>' +
      '</defs>' +
      '<rect width="220" height="240" rx="12" fill="url(#dg-' + uid + ')"/>' +
      '<circle cx="110" cy="92" r="50" fill="none" stroke="rgba(253,230,138,0.28)" stroke-width="1" stroke-dasharray="3 4"/>' +
      '<path d="M 64 218 L 68 142 Q 110 130 152 142 L 156 218 Z" fill="url(#dkurta-' + uid + ')" stroke="#2c130a" stroke-width="1.8"/>' +
      '<path d="M 70 140 Q 95 162 150 176 L 146 214 L 74 214 Z" fill="#7c2d12" stroke="url(#gold-' + uid + ')" stroke-width="1.4" opacity="0.92"/>' +
      '<rect x="98" y="114" width="24" height="24" rx="9" fill="url(#skin-' + uid + ')" stroke="#2c130a" stroke-width="1.5"/>' +
      '<path d="M 78 74 Q 78 122 110 127 Q 142 122 142 74 Q 142 50 110 50 Q 78 50 78 74 Z" fill="url(#skin-' + uid + ')" stroke="#2c130a" stroke-width="1.8"/>' +
      '<path d="M 76 74 Q 80 41 110 41 Q 140 41 144 74 Q 126 56 110 60 Q 94 56 76 74 Z" fill="#181210"/>' +
      '<path d="M 108 88 L 107 98 Q 110 100 113 98" fill="none" stroke="#8b4d2b" stroke-width="1.6" stroke-linecap="round"/>' +
      eyesMarkup(95, 125, 89, "#291811", null) +
      '<path d="M 88 79 Q 96 75 103 80 M 117 80 Q 124 75 132 79" fill="none" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round"/>' +
      mouthMarkup(110, 111, isSpeaking, mood) +
      '<rect x="14" y="204" width="192" height="24" rx="4" fill="url(#wood-' + uid + ')" stroke="url(#gold-' + uid + ')" stroke-width="1.5"/>' +
      '</svg>';
  }

  /* ===================== UI SYNCHRONIZATION ===================== */
  function updateVoiceSelectorOptions() {
    var sel = document.getElementById("voice-select");
    if (!sel) return;
    var voices = voiceEngine.getSortedVoices("");
    var html = '<option value="AUTO">' + (state.bengaliVoice ? "AI কণ্ঠ: স্বাভাবিক বাংলা (Auto)" : "AI Voice: Realistic Male (Auto)") + '</option>' +
      '<option value="SYNTH">Court Baritone Synth Fallback</option>';
    for (var i = 0; i < Math.min(voices.length, 24); i++) {
      var v = voices[i];
      var selected = state.selectedVoiceURI === v.voiceURI ? " selected" : "";
      html += '<option value="' + escapeHtml(v.voiceURI) + '"' + selected + '>' + escapeHtml(v.name + " (" + v.lang + ")") + '</option>';
    }
    sel.innerHTML = html;
    if (state.selectedVoiceURI === "AUTO" || state.selectedVoiceURI === "SYNTH") {
      sel.value = state.selectedVoiceURI;
    }
  }

  function updateSpeakingVisuals() {
    var pods = document.querySelectorAll("[data-speaker-role]");
    eachNode(pods, function (el) {
      var role = el.getAttribute("data-speaker-role");
      var mood = el.getAttribute("data-mood") || "neutral";
      var active = state.isSpeaking && state.speakingSpeaker === role;
      if (active) el.classList.add("is-speaking");
      else el.classList.remove("is-speaking");
      var slot = el.querySelector(".character-aura-ring");
      if (slot) slot.innerHTML = rigCharacterSvg(role, mood, active);
    });
  }

  function updateDialogueConsole(speaker, line, active) {
    var labelMap = {
      judge: "Justice Hojoborolo Ray",
      announcer: "Shyamal Chatterjee · Announcer",
      bailiff: "Gobordhan Singh · Bailiff",
      defendant: (state.trial ? state.trial.defendantName : "Defendant")
    };
    var spEl = document.getElementById("console-speaker");
    var stEl = document.getElementById("console-status");
    var txEl = document.getElementById("console-text");
    if (spEl) spEl.textContent = labelMap[speaker] || "Courtroom Bench";
    if (stEl) stEl.textContent = active ? "Speaking Live..." : (state.voiceOn && !state.muted ? "Voice Ready" : "Voice Muted");
    if (txEl && line) txEl.textContent = line;
  }

  function updateHeaderControls() {
    var btns = document.querySelectorAll(".nav-btn[data-tab]");
    eachNode(btns, function (btn) {
      var tab = btn.getAttribute("data-tab");
      if (tab === state.activeTab) btn.classList.add("active");
      else btn.classList.remove("active");
    });

    var mBtn = document.getElementById("music-btn");
    if (mBtn) {
      mBtn.textContent = state.musicOn ? "Music: On" : "Music: Off";
      mBtn.setAttribute("aria-pressed", state.musicOn ? "true" : "false");
    }
    var vBtn = document.getElementById("voice-btn");
    if (vBtn) {
      vBtn.textContent = state.voiceOn ? "AI Voice: On" : "AI Voice: Off";
      vBtn.setAttribute("aria-pressed", state.voiceOn ? "true" : "false");
    }
    var bnBtn = document.getElementById("bengali-voice-btn");
    if (bnBtn) {
      bnBtn.textContent = state.bengaliVoice ? "বাংলা কণ্ঠ: চালু" : "English Voice";
      bnBtn.setAttribute("aria-pressed", state.bengaliVoice ? "true" : "false");
    }
    var muBtn = document.getElementById("mute-btn");
    if (muBtn) {
      muBtn.textContent = state.muted ? "Muted" : "Audio On";
      muBtn.setAttribute("aria-pressed", state.muted ? "true" : "false");
    }
  }

  function renderArenaWrapper(options) {
    var judgeMood = options.judgeMood || "neutral";
    var announcerMood = options.announcerMood || "neutral";
    var bailiffMood = options.bailiffMood || "neutral";
    var defMood = options.defMood || "neutral";
    var defName = (state.trial && state.trial.defendantName) || state.defendantName || "Accused Citizen";
    var speaker = options.speaker || "judge";
    var line = options.line || "";

    return '<div class="arena-shell">' +
      '<div class="stage-header">' +
      '  <p class="stage-title-main">' + escapeHtml(options.stageTitle || "Supreme Courtroom Arena") + '</p>' +
      '  <span class="stage-meta-line">' + escapeHtml(options.stageMeta || "Calcutta Bench · Live Tribunal") + '</span>' +
      '</div>' +
      '<div class="stage-theatre">' +
      '  <div class="stage-cast-grid">' +
      '    <div class="character-pod" data-speaker-role="announcer" data-mood="' + escapeHtml(announcerMood) + '">' +
      '      <div class="character-aura-ring">' + rigCharacterSvg("announcer", announcerMood, state.isSpeaking && state.speakingSpeaker === "announcer") + '</div>' +
      '      <span class="pod-name">Shyamal Chatterjee</span><span class="pod-role">Royal Announcer</span>' +
      '    </div>' +
      '    <div class="character-pod is-judge-bench" data-speaker-role="judge" data-mood="' + escapeHtml(judgeMood) + '">' +
      '      <div class="character-aura-ring">' + rigCharacterSvg("judge", judgeMood, state.isSpeaking && state.speakingSpeaker === "judge") + '</div>' +
      '      <span class="pod-name">Justice Hojoborolo Ray</span><span class="pod-role">Supreme Presiding Judge</span>' +
      '    </div>' +
      '    <div class="character-pod" data-speaker-role="bailiff" data-mood="' + escapeHtml(bailiffMood) + '">' +
      '      <div class="character-aura-ring">' + rigCharacterSvg("bailiff", bailiffMood, state.isSpeaking && state.speakingSpeaker === "bailiff") + '</div>' +
      '      <span class="pod-name">Gobordhan Singh</span><span class="pod-role">Chief Court Bailiff</span>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="dialogue-bar">' +
      '  <div class="dialogue-copy">' +
      '    <div class="dialogue-speaker-row">' +
      '      <span id="console-speaker" class="speaker-label">' + escapeHtml(speaker) + '</span>' +
      '      <span id="console-status" class="voice-status-text">' + (state.voiceOn && !state.muted ? "Voice Ready" : "Voice Muted") + '</span>' +
      '    </div>' +
      '    <p id="console-text" class="dialogue-text">' + escapeHtml(line) + '</p>' +
      '  </div>' +
      '  <div class="dialogue-tools">' +
      '    <select id="voice-select" class="voice-select" aria-label="Select AI Voice"></select>' +
      '    <button type="button" id="replay-voice-btn" class="btn btn-secondary btn-sm">Speak Again</button>' +
      '  </div>' +
      '</div>' +
      '<div class="stage-lower">' +
      '  <aside class="witness-dock" data-speaker-role="defendant" data-mood="' + escapeHtml(defMood) + '">' +
      '    <div class="character-aura-ring">' + rigCharacterSvg("defendant", defMood, state.isSpeaking && state.speakingSpeaker === "defendant") + '</div>' +
      '    <span class="pod-name">' + escapeHtml(defName) + '</span><span class="pod-role">Witness Dock</span>' +
      '  </aside>' +
      '  <div class="proceedings-pane">' + options.bodyHtml + '</div>' +
      '</div>' +
      '</div>';
  }

  function wireDialogueConsole(speaker, line) {
    updateVoiceSelectorOptions();
    updateDialogueConsole(speaker, line, state.isSpeaking);
    var sel = document.getElementById("voice-select");
    if (sel) {
      sel.addEventListener("change", function (e) {
        state.selectedVoiceURI = e.target.value;
        audio.unlock();
        voiceEngine.speak(speaker, line);
      });
    }
    var replayBtn = document.getElementById("replay-voice-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        audio.unlock();
        voiceEngine.speak(speaker, line);
      });
    }
  }

  /* ===================== VIEWS ===================== */
  function renderCourtroom() {
    var main = document.getElementById("app-main");
    if (!main) return;

    if (state.stage === "ENTRY") {
      main.innerHTML = '<section class="panel">' +
        '<div class="hero-split">' +
        '  <div>' +
        '    <p class="eyebrow">Supreme Court of Nonsense · Calcutta Tribunal</p>' +
        '    <h1 class="display-title">Abol Tabol Court</h1>' +
        '    <p class="lead-copy">Everyday procrastination, noon-time sleeping, and secret biryani raids are elevated into full theatrical trials before Justice Hojoborolo Ray—complete with live AI character voices, courtroom ambience, and gilded conviction decrees.</p>' +
        '    <div class="hero-actions">' +
        '      <button type="button" id="enter-court-btn" class="btn btn-primary">Enter the Courtroom</button>' +
        '      <button type="button" id="goto-laws-btn" class="btn btn-secondary">Read Statute Book</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="cast-preview-grid">' +
        '    <div class="cast-mini-card">' + rigCharacterSvg("judge", "neutral", false) + '<span class="cast-mini-name">Justice Hojoborolo Ray</span><span class="cast-mini-role">Chief Justice</span></div>' +
        '    <div class="cast-mini-card">' + rigCharacterSvg("announcer", "neutral", false) + '<span class="cast-mini-name">Shyamal Chatterjee</span><span class="cast-mini-role">Royal Announcer</span></div>' +
        '    <div class="cast-mini-card">' + rigCharacterSvg("bailiff", "neutral", false) + '<span class="cast-mini-name">Gobordhan Singh</span><span class="cast-mini-role">Chief Bailiff</span></div>' +
        '    <div class="cast-mini-card">' + rigCharacterSvg("defendant", "neutral", false) + '<span class="cast-mini-name">Citizen on Dock</span><span class="cast-mini-role">Accused</span></div>' +
        '  </div>' +
        '</div>' +
        '</section>';

      var enterBtn = document.getElementById("enter-court-btn");
      if (enterBtn) {
        enterBtn.addEventListener("click", function () {
          audio.unlock();
          audio.playGavel();
          state.stage = "FORM";
          render();
          voiceEngine.speak("judge", "Order in the Abol Tabol Court! State your name and confess your ridiculous everyday crime!");
        });
      }
      var lawsBtn = document.getElementById("goto-laws-btn");
      if (lawsBtn) {
        lawsBtn.addEventListener("click", function () {
          audio.unlock(); audio.playClick(); state.activeTab = "LAW_BOOK"; render();
        });
      }
      return;
    }

    if (state.stage === "FORM") {
      var formLine = "Step forward, citizen! Confess your minor daily outrage—this Bench turns petty habits into grand constitutional scandals.";
      var chips = "";
      for (var i = 0; i < SUGGESTED_CRIMES.length; i++) {
        chips += '<button type="button" class="sample-btn" data-crime="' + escapeHtml(SUGGESTED_CRIMES[i]) + '">' + escapeHtml(SUGGESTED_CRIMES[i]) + '</button>';
      }
      var body = '<form id="crime-form" class="dossier-card">' +
        '<p class="eyebrow">Step 1 · Register Everyday Outrage</p>' +
        '<div class="field"><label for="defendant-input">Accused Citizen Name</label>' +
        '<input id="defendant-input" type="text" maxlength="48" placeholder="e.g., Anirban, Rupsha, or Anonymous Citizen" value="' + escapeHtml(state.defendantName) + '"/></div>' +
        '<div class="field"><label for="crime-input">Confess Your Crime</label>' +
        '<textarea id="crime-input" rows="3" maxlength="220" placeholder="e.g., I ate my friend\'s biryani without asking...">' + escapeHtml(state.crimeInput) + '</textarea></div>' +
        (state.errorMessage ? '<p class="form-error">' + escapeHtml(state.errorMessage) + '</p>' : '') +
        '<div class="sample-row">' + chips + '</div>' +
        '<button type="submit" class="btn btn-crimson">Summon to Court</button>' +
        '</form>';

      main.innerHTML = renderArenaWrapper({
        stageTitle: "Register Crime · Intake Bench",
        stageMeta: "Awaiting Confession",
        speaker: "judge",
        line: formLine,
        bodyHtml: body
      });
      wireDialogueConsole("judge", formLine);

      var nameEl = document.getElementById("defendant-input");
      var crimeEl = document.getElementById("crime-input");
      if (nameEl) nameEl.addEventListener("input", function (e) { state.defendantName = e.target.value; });
      if (crimeEl) crimeEl.addEventListener("input", function (e) { state.crimeInput = e.target.value; });
      eachNode(document.querySelectorAll(".sample-btn"), function (chip) {
        chip.addEventListener("click", function () {
          audio.unlock(); audio.playClick();
          var v = chip.getAttribute("data-crime") || "";
          state.crimeInput = v;
          if (crimeEl) crimeEl.value = v;
        });
      });

      var form = document.getElementById("crime-form");
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          audio.unlock();
          var trimmed = String(state.crimeInput || "").trim();
          if (trimmed.length < 4) {
            state.errorMessage = "Please describe an actual everyday mischief (at least 4 characters).";
            render();
            return;
          }
          state.errorMessage = "";
          state.trial = analyzeCrime(state.defendantName, trimmed);
          state.stage = "ANNOUNCEMENT";
          audio.playFanfare();
          render();
          voiceEngine.speak("announcer", state.trial.narratorAnnouncement);
        });
      }
      return;
    }

    if (state.stage === "ANNOUNCEMENT" && state.trial) {
      var t = state.trial;
      var chargesHtml = "";
      for (var c = 0; c < t.charges.length; c++) {
        var ch = t.charges[c];
        chargesHtml += '<div class="charge-item"><span class="charge-code">' + escapeHtml(ch.code) + '</span><h4>' + escapeHtml(ch.title) + '</h4><p>' + escapeHtml(ch.desc) + '</p></div>';
      }
      var annBody = '<div class="dossier-card">' +
        '<p class="eyebrow">Step 2 · Formal Indictment Sheet · ' + escapeHtml(t.gravity) + '</p>' +
        '<p style="margin:0 0 8px;color:#fff8eb;"><strong>Confession:</strong> &ldquo;' + escapeHtml(t.rawCrime) + '&rdquo;</p>' +
        '<p style="margin:0 0 12px;font-size:0.86rem;color:var(--text-muted);">' + escapeHtml(t.lawExplanation) + '</p>' +
        '<div class="charge-list">' + chargesHtml + '</div>' +
        '<button type="button" id="to-defence-btn" class="btn btn-primary">Proceed to Defence Plea</button>' +
        '</div>';

      main.innerHTML = renderArenaWrapper({
        stageTitle: "Royal Proclamation & Indictment",
        stageMeta: "Docket " + t.caseNumber,
        speaker: "announcer",
        line: t.narratorAnnouncement,
        bodyHtml: annBody
      });
      wireDialogueConsole("announcer", t.narratorAnnouncement);

      var toDef = document.getElementById("to-defence-btn");
      if (toDef) {
        toDef.addEventListener("click", function () {
          audio.unlock(); audio.playGavel();
          state.stage = "DEFENCE";
          render();
          voiceEngine.speak("bailiff", "Your Honour, " + t.defendantName + " requests permission to submit one gloriously weak excuse!");
        });
      }
      return;
    }

    if (state.stage === "DEFENCE" && state.trial) {
      var tr = state.trial;
      var sel = tr.selectedDefence;
      var defHtml = "";
      for (var d = 0; d < tr.defences.length; d++) {
        var opt = tr.defences[d];
        var cls = sel && sel.id === opt.id ? " is-selected" : "";
        defHtml += '<button type="button" class="defence-option' + cls + '" data-def-id="' + escapeHtml(opt.id) + '">' +
          '<span class="defence-meta">' + escapeHtml(opt.label) + '</span>' +
          '<span class="defence-quote">' + escapeHtml(opt.argument) + '</span>' +
          '</button>';
      }

      var spk = sel ? "judge" : "bailiff";
      var line = sel ? sel.judgeReaction : ("Your Honour, " + tr.defendantName + " requests permission to submit one gloriously weak excuse!");
      var judgeMood = sel ? (sel.tone === "audacious" ? "shocked" : "neutral") : "neutral";

      var defBody = '<div class="dossier-card">' +
        '<p class="eyebrow">Step 3 · Select Your Excuse</p>' +
        '<div class="defence-list">' + defHtml + '</div>' +
        (sel ? '<div style="padding-top:12px;border-top:1px solid rgba(231,185,90,0.2);">' +
          '<p class="eyebrow">Jury Recommendation &amp; Final Gavel</p>' +
          '<div class="jury-grid">' +
          '  <button type="button" class="btn btn-crimson jury-btn" data-jury="Double Punishment!">Deliver Verdict (Strict Jury)</button>' +
          '  <button type="button" class="btn btn-secondary jury-btn" data-jury="Appoint Official Inspector">Deliver Verdict (Inspector)</button>' +
          '  <button type="button" class="btn btn-primary jury-btn" data-jury="Mercy Requested">Deliver Verdict (Mercy)</button>' +
          '</div></div>' : '<p style="margin:0;font-size:0.84rem;color:var(--text-muted);">Choose a defence argument above to hear Justice Hojoborolo Ray react.</p>') +
        '</div>';

      main.innerHTML = renderArenaWrapper({
        stageTitle: "Defence Plea Hearing",
        stageMeta: "Docket " + tr.caseNumber,
        judgeMood: judgeMood,
        speaker: spk,
        line: line,
        bodyHtml: defBody
      });
      wireDialogueConsole(spk, line);

      eachNode(document.querySelectorAll(".defence-option"), function (btn) {
        btn.addEventListener("click", function () {
          audio.unlock(); audio.playClick();
          var id = btn.getAttribute("data-def-id");
          for (var j = 0; j < tr.defences.length; j++) {
            if (tr.defences[j].id === id) { tr.selectedDefence = tr.defences[j]; break; }
          }
          render();
          if (tr.selectedDefence) voiceEngine.speak("judge", tr.selectedDefence.judgeReaction);
        });
      });

      eachNode(document.querySelectorAll(".jury-btn"), function (btn) {
        btn.addEventListener("click", function () {
          audio.unlock(); audio.playStamp();
          var juryChoice = btn.getAttribute("data-jury") || "Double Punishment!";
          var verdict = buildVerdict(tr, juryChoice);
          tr.verdict = verdict;
          state.records.unshift({
            id: "rec-" + Date.now(),
            caseNumber: tr.caseNumber,
            defendantName: tr.defendantName,
            rawCrime: tr.rawCrime,
            sectionCode: tr.sectionCode,
            actTitle: tr.actTitle,
            chargeTitle: tr.chargeTitle,
            selectedDefence: tr.selectedDefence ? tr.selectedDefence.argument : "",
            judgeReaction: tr.selectedDefence ? tr.selectedDefence.judgeReaction : "",
            juryMajority: juryChoice,
            verdictTitle: verdict.verdictTitle,
            verdictSummary: verdict.verdictSummary,
            punishment: verdict.punishment,
            timestamp: tr.timestamp
          });
          saveRecords(state.records);
          state.stage = "VERDICT";
          render();
          voiceEngine.speak("judge", verdict.verdictTitle + "! " + verdict.judgeClosing + " Sentence: " + verdict.punishment);
        });
      });
      return;
    }

    if (state.stage === "VERDICT" && state.trial && state.trial.verdict) {
      var vt = state.trial, v = vt.verdict;
      var vBody = '<div class="dossier-card court-shake">' +
        '<div class="verdict-banner' + (v.merciful ? ' is-merciful' : '') + '">' + escapeHtml(v.verdictTitle) + '</div>' +
        '<p style="margin:0;color:var(--text-muted);line-height:1.6;">' + escapeHtml(v.verdictSummary) + '</p>' +
        '<div class="sentence-box"><p class="eyebrow" style="margin-bottom:4px;">Royal Punishment Order · ' + escapeHtml(v.juryMajority) + '</p>' +
        '<p class="sentence-text">' + escapeHtml(v.punishment) + '</p></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
        '  <button type="button" id="view-cert-btn" class="btn btn-primary">View Official Aura Certificate</button>' +
        '  <button type="button" id="new-trial-btn" class="btn btn-secondary">Start New Trial</button>' +
        '</div></div>';

      main.innerHTML = renderArenaWrapper({
        stageTitle: "Final Judgement Pronounced",
        stageMeta: "Docket " + vt.caseNumber,
        judgeMood: v.merciful ? "neutral" : "angry",
        speaker: "judge",
        line: v.judgeClosing,
        bodyHtml: vBody
      });
      wireDialogueConsole("judge", v.verdictTitle + "! " + v.judgeClosing + " Sentence: " + v.punishment);

      var certBtn = document.getElementById("view-cert-btn");
      if (certBtn) certBtn.addEventListener("click", function () {
        audio.unlock(); audio.playFanfare(); state.stage = "CERTIFICATE"; state.copiedCertificate = false; render();
      });
      var newBtn = document.getElementById("new-trial-btn");
      if (newBtn) newBtn.addEventListener("click", startNewTrial);
      return;
    }

    if (state.stage === "CERTIFICATE" && state.trial && state.trial.verdict) {
      var ct = state.trial, cv = ct.verdict;
      main.innerHTML = '<section>' +
        '<div class="cert-aura-wrap"><div class="cert-surface">' +
        '  <span class="cert-corner cert-tl"></span><span class="cert-corner cert-tr"></span>' +
        '  <span class="cert-corner cert-bl"></span><span class="cert-corner cert-br"></span>' +
        '  <div class="cert-head">' +
        '    <div>' +
        '      <p class="eyebrow">The Supreme Court of Nonsense · Calcutta</p>' +
        '      <h1 class="display-title" style="font-size:clamp(1.6rem,3vw,2.4rem);">Official Royal Decree</h1>' +
        '      <p class="stage-meta-line" style="margin:6px 0 0;">Case No. ' + escapeHtml(ct.caseNumber) + ' · ' + escapeHtml(ct.timestamp) + ' · Jury: ' + escapeHtml(cv.juryMajority) + '</p>' +
        '    </div>' +
        '    <div class="cert-seal-cluster">' +
        '      <div class="cert-seal-glow">' + sealSvg(88) + '</div>' +
        '      <div class="cert-stamp-badge' + (cv.merciful ? ' is-merciful' : '') + '">' + (cv.merciful ? "MERCY GRANTED" : "SEALED GUILTY") + '</div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="cert-grid">' +
        '    <div><p class="cert-cell-label">Certified Citizen</p><p class="cert-cell-val is-name">' + escapeHtml(ct.defendantName) + '</p></div>' +
        '    <div><p class="cert-cell-label">Applicable Statute</p><p class="cert-cell-val"><strong>' + escapeHtml(ct.sectionCode) + '</strong> · ' + escapeHtml(ct.actTitle) + '</p></div>' +
        '    <div><p class="cert-cell-label">Submitted Mischief</p><p class="cert-cell-val">&ldquo;' + escapeHtml(ct.rawCrime) + '&rdquo;</p></div>' +
        '    <div><p class="cert-cell-label">Presented Defence</p><p class="cert-cell-val" style="font-style:italic;">' + escapeHtml(ct.selectedDefence ? ct.selectedDefence.argument : "") + '</p></div>' +
        '  </div>' +
        '  <div class="sentence-box" style="margin:0;">' +
        '    <p class="eyebrow">' + escapeHtml(cv.verdictTitle) + '</p>' +
        '    <p class="sentence-text">' + escapeHtml(cv.punishment) + '</p>' +
        '    <p style="margin:8px 0 0;font-size:0.86rem;color:var(--text-muted);">' + escapeHtml(cv.verdictSummary) + '</p>' +
        '  </div>' +
        '  <div class="cert-footer-row">' +
        '    <div><p class="bengali-line" style="margin:0;font-size:0.95rem;">“আপনার ছোট্ট অপরাধ, আমাদের বিশাল বিচার!”</p><p style="margin:4px 0 0;font-size:0.75rem;color:var(--text-muted);">Permanent Entry Recorded · ARCHIVE ID · ' + escapeHtml(ct.caseNumber) + '</p></div>' +
        '    <div style="text-align:right;"><p class="cert-sig">Justice Hojoborolo Ray</p><p style="margin:2px 0 0;font-size:0.75rem;color:var(--text-muted);">Chief Justice · Abol Tabol Supreme Court</p></div>' +
        '  </div>' +
        '</div></div>' +
        '<div class="cert-actions">' +
        '  <button type="button" id="download-cert-btn" class="btn btn-primary">Download Certificate (PNG)</button>' +
        '  <button type="button" id="copy-cert-btn" class="btn btn-secondary">' + (state.copiedCertificate ? "Copied Citation!" : "Copy Decree Text") + '</button>' +
        '  <button type="button" id="cert-new-btn" class="btn btn-crimson">Start New Trial</button>' +
        '</div>' +
        '</section>';

      var dlBtn = document.getElementById("download-cert-btn");
      if (dlBtn) dlBtn.addEventListener("click", function () { audio.unlock(); audio.playClick(); downloadCertificatePng(ct); });
      var cpBtn = document.getElementById("copy-cert-btn");
      if (cpBtn) cpBtn.addEventListener("click", function () {
        audio.unlock(); audio.playClick();
        var txt = "ABOL TABOL SUPREME COURT DECREE (" + ct.caseNumber + ")\nAccused: " + ct.defendantName + "\nCrime: " + ct.rawCrime + "\nVerdict: " + cv.verdictTitle + "\nSentence: " + cv.punishment;
        copyTextFallback(txt, function () { state.copiedCertificate = true; render(); });
      });
      var againBtn = document.getElementById("cert-new-btn");
      if (againBtn) againBtn.addEventListener("click", startNewTrial);
    }
  }

  function renderHallOfShame() {
    var main = document.getElementById("app-main");
    if (!main) return;
    var cards = "";
    for (var i = 0; i < state.records.length; i++) {
      var r = state.records[i];
      cards += '<article class="archive-card">' +
        '<div>' +
        '  <span class="stage-meta-line">' + escapeHtml(r.caseNumber + " · " + r.sectionCode + " · " + r.timestamp) + '</span>' +
        '  <h3>' + escapeHtml(r.defendantName) + '</h3>' +
        '  <p style="color:#fff8eb;margin-bottom:8px;">&ldquo;' + escapeHtml(r.rawCrime) + '&rdquo;</p>' +
        '  <p>Sentence: ' + escapeHtml(r.punishment) + '</p>' +
        '</div>' +
        '<div class="archive-foot">' +
        '  <span class="archive-verdict">' + escapeHtml(r.verdictTitle) + '</span>' +
        '  <button type="button" class="btn btn-secondary btn-sm inspect-cert-btn" data-rec-idx="' + i + '">View Certificate</button>' +
        '</div></article>';
    }
    main.innerHTML = '<section class="panel">' +
      '<div class="archive-head"><div><p class="eyebrow">Permanent Royal Archives</p><h1 class="display-title">Hall of Shame</h1></div>' +
      '<button type="button" id="reset-records-btn" class="btn btn-secondary btn-sm">Reset to Royal Seeds</button></div>' +
      '<div class="cards-grid-2">' + cards + '</div></section>';

    eachNode(document.querySelectorAll(".inspect-cert-btn"), function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-rec-idx") || "0", 10);
        var rec = state.records[idx];
        if (!rec) return;
        audio.unlock(); audio.playClick();
        state.trial = {
          caseNumber: rec.caseNumber,
          defendantName: rec.defendantName,
          rawCrime: rec.rawCrime,
          sectionCode: rec.sectionCode,
          actTitle: rec.actTitle,
          selectedDefence: { argument: rec.selectedDefence },
          timestamp: rec.timestamp,
          verdict: {
            verdictTitle: rec.verdictTitle,
            verdictSummary: rec.verdictSummary || "Recorded Royal Conviction.",
            punishment: rec.punishment,
            juryMajority: rec.juryMajority,
            merciful: String(rec.verdictTitle || "").indexOf("FORGIVEN") !== -1
          }
        };
        state.activeTab = "COURTROOM";
        state.stage = "CERTIFICATE";
        render();
      });
    });

    var resetBtn = document.getElementById("reset-records-btn");
    if (resetBtn) resetBtn.addEventListener("click", function () {
      audio.unlock(); audio.playClick(); state.records = INITIAL_RECORDS.slice(); saveRecords(state.records); render();
    });
  }

  function renderLawBook() {
    var main = document.getElementById("app-main");
    if (!main) return;
    var items = "";
    for (var i = 0; i < CRIME_LAWS.length; i++) {
      var l = CRIME_LAWS[i];
      items += '<article class="archive-card">' +
        '<div>' +
        '  <span class="stage-meta-line">' + escapeHtml(l.sectionCode + " · " + l.gravity) + '</span>' +
        '  <h3>' + escapeHtml(l.actTitle) + '</h3>' +
        '  <p style="color:var(--gold);margin-bottom:6px;font-size:0.8rem;">' + escapeHtml(l.categoryLabel) + '</p>' +
        '  <p>' + escapeHtml(l.lawExplanation) + '</p>' +
        '</div>' +
        '<div class="archive-foot">' +
        '  <span style="font-size:0.76rem;color:var(--text-muted);">' + escapeHtml(l.sample) + '</span>' +
        '  <button type="button" class="btn btn-primary btn-sm stand-trial-btn" data-sample="' + escapeHtml(l.sample) + '">Stand Trial</button>' +
        '</div></article>';
    }
    main.innerHTML = '<section class="panel">' +
      '<div class="archive-head"><div><p class="eyebrow">Royal Penal Code of Nonsense</p><h1 class="display-title">Statute Book</h1></div></div>' +
      '<div class="cards-grid-2">' + items + '</div></section>';

    eachNode(document.querySelectorAll(".stand-trial-btn"), function (btn) {
      btn.addEventListener("click", function () {
        audio.unlock(); audio.playGavel();
        state.crimeInput = btn.getAttribute("data-sample") || "";
        state.trial = null;
        state.activeTab = "COURTROOM";
        state.stage = "FORM";
        render();
        voiceEngine.speak("judge", "So you wish to test this statute! State your name and submit your confession!");
      });
    });
  }

  function startNewTrial() {
    audio.unlock(); voiceEngine.stop(); audio.playClick();
    state.activeTab = "COURTROOM";
    state.stage = "FORM";
    state.crimeInput = "";
    state.trial = null;
    state.errorMessage = "";
    render();
    voiceEngine.speak("judge", "Next case! State your name and confess your everyday nonsense!");
  }

  function copyTextFallback(text, onSuccess) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () { legacyCopy(text, onSuccess); });
    } else { legacyCopy(text, onSuccess); }
  }

  function legacyCopy(text, onSuccess) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.left = "-9999px";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
      if (onSuccess) onSuccess();
    } catch (e) {}
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || "").split(/\s+/), lines = [], line = "";
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = words[i]; }
      else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }

  function downloadCertificatePng(trial) {
    try {
      var canvas = document.createElement("canvas");
      canvas.width = 1280;
      var ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.font = "22px Georgia, serif";
      var crimeLines = wrapLines(ctx, "\"" + trial.rawCrime + "\"", 740);
      var sentLines = wrapLines(ctx, trial.verdict.punishment, 1040);
      var boxY = Math.max(460, 320 + crimeLines.length * 32);
      var boxH = Math.max(150, 95 + sentLines.length * 34);
      canvas.height = boxY + boxH + 160;

      var bg = ctx.createRadialGradient(640, 120, 60, 640, 360, 820);
      bg.addColorStop(0, "#2b161b");
      bg.addColorStop(1, "#0d080b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "#e7b95a";
      ctx.lineWidth = 5;
      ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
      ctx.strokeStyle = "rgba(253,230,138,0.35)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(38, 38, canvas.width - 76, canvas.height - 76);

      ctx.fillStyle = "#e7b95a";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText("THE SUPREME COURT OF NONSENSE · CALCUTTA", 78, 92);
      ctx.fillStyle = "#fff8eb";
      ctx.font = "bold 42px Georgia, serif";
      ctx.fillText("OFFICIAL ROYAL DECREE", 78, 142);
      ctx.fillStyle = "#c2b2a3";
      ctx.font = "17px monospace";
      ctx.fillText("Case " + trial.caseNumber + " · " + trial.timestamp + " · Jury: " + trial.verdict.juryMajority, 78, 176);

      ctx.save();
      ctx.translate(1090, 155);
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.fillStyle = "#7f1d1d"; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = "#fde68a"; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 60, 0, Math.PI * 2); ctx.lineWidth = 1.5; ctx.strokeStyle = "#e7b95a"; ctx.stroke();
      ctx.fillStyle = "#fde68a"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("ROYAL", 0, -4); ctx.fillText("DECREE", 0, 14);
      ctx.restore();

      ctx.textAlign = "left";
      ctx.fillStyle = "#e7b95a"; ctx.font = "bold 14px sans-serif";
      ctx.fillText("CERTIFIED CITIZEN", 78, 236);
      ctx.fillStyle = "#fff8eb"; ctx.font = "bold 32px Georgia, serif";
      ctx.fillText(trial.defendantName, 78, 274);

      ctx.fillStyle = "#e7b95a"; ctx.font = "bold 14px sans-serif";
      ctx.fillText("SUBMITTED MISCHIEF", 78, 322);
      ctx.fillStyle = "#f6efe2"; ctx.font = "22px Georgia, serif";
      var y = 354;
      for (var i = 0; i < crimeLines.length; i++) { ctx.fillText(crimeLines[i], 78, y); y += 32; }

      ctx.fillStyle = "rgba(64,24,22,0.85)";
      ctx.fillRect(78, boxY, 1124, boxH);
      ctx.strokeStyle = "#e7b95a"; ctx.lineWidth = 2; ctx.strokeRect(78, boxY, 1124, boxH);
      ctx.fillStyle = "#fde68a"; ctx.font = "bold 16px monospace";
      ctx.fillText(trial.verdict.verdictTitle, 106, boxY + 40);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 24px Georgia, serif";
      var sy = boxY + 82;
      for (var j = 0; j < sentLines.length; j++) { ctx.fillText(sentLines[j], 106, sy); sy += 34; }

      ctx.fillStyle = "#e7b95a"; ctx.font = "bold 14px monospace"; ctx.textAlign = "left";
      ctx.fillText("ARCHIVE ID · " + trial.caseNumber, 78, canvas.height - 54);
      ctx.fillStyle = "#e7b95a"; ctx.font = "italic 24px Georgia, serif"; ctx.textAlign = "right";
      ctx.fillText("Justice Hojoborolo Ray", 1200, canvas.height - 76);
      ctx.fillStyle = "#c2b2a3"; ctx.font = "14px sans-serif";
      ctx.fillText("Chief Justice · Abol Tabol Supreme Court", 1200, canvas.height - 52);

      var link = document.createElement("a");
      link.download = "AbolTabol_" + trial.caseNumber + ".png";
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {}
  }

  var lastViewKey = "";
  function render() {
    updateHeaderControls();
    var viewKey = state.activeTab + ":" + state.stage;
    var viewChanged = lastViewKey !== "" && lastViewKey !== viewKey;
    lastViewKey = viewKey;
    if (state.activeTab === "COURTROOM") renderCourtroom();
    else if (state.activeTab === "HALL_OF_SHAME") renderHallOfShame();
    else renderLawBook();
    if (viewChanged) {
      try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
    }
  }

  function init() {
    voiceEngine.initVoices();

    var brandBtn = document.getElementById("brand-btn");
    if (brandBtn) brandBtn.addEventListener("click", function () {
      audio.unlock(); voiceEngine.stop(); audio.playClick();
      state.activeTab = "COURTROOM"; state.stage = "ENTRY"; render();
    });

    eachNode(document.querySelectorAll(".nav-btn[data-tab]"), function (btn) {
      btn.addEventListener("click", function () {
        audio.unlock(); voiceEngine.stop(); audio.playClick();
        state.activeTab = btn.getAttribute("data-tab") || "COURTROOM"; render();
      });
    });

    var newTopBtn = document.getElementById("new-trial-top-btn");
    if (newTopBtn) newTopBtn.addEventListener("click", startNewTrial);

    var musicBtn = document.getElementById("music-btn");
    if (musicBtn) musicBtn.addEventListener("click", function () {
      state.musicOn = !state.musicOn;
      if (state.musicOn && !state.muted) { audio.unlock(); audio.startMusic(); }
      else audio.stopMusic();
      audio.playClick(); updateHeaderControls();
    });

    var voiceBtn = document.getElementById("voice-btn");
    if (voiceBtn) voiceBtn.addEventListener("click", function () {
      audio.unlock(); state.voiceOn = !state.voiceOn; audio.playClick(); updateHeaderControls();
      if (!state.voiceOn) voiceEngine.stop();
      else if (state.lastSpeech && !state.muted) voiceEngine.speak(state.lastSpeech.speaker, state.lastSpeech.text);
    });

    var bengaliVoiceBtn = document.getElementById("bengali-voice-btn");
    if (bengaliVoiceBtn) bengaliVoiceBtn.addEventListener("click", function () {
      audio.unlock();
      state.bengaliVoice = !state.bengaliVoice;
      state.selectedVoiceURI = "AUTO";
      audio.playClick();
      updateHeaderControls();
      updateVoiceSelectorOptions();
      if (state.lastSpeech && state.voiceOn && !state.muted) {
        voiceEngine.speak(state.lastSpeech.speaker, state.lastSpeech.text);
      }
    });

    var muteBtn = document.getElementById("mute-btn");
    if (muteBtn) muteBtn.addEventListener("click", function () {
      state.muted = !state.muted;
      if (state.muted) { voiceEngine.stop(); audio.stopMusic(); }
      else { audio.unlock(); if (state.musicOn) audio.startMusic(); audio.playClick(); }
      updateHeaderControls();
    });

    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();