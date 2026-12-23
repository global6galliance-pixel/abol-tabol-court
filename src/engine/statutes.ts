export type CrimeCategoryId =
  | 'sleep-negligence'
  | 'alarm-negligence'
  | 'food-offence'
  | 'academic-negligence'
  | 'attendance-offence'
  | 'digital-addiction'
  | 'time-management'
  | 'social-negligence'
  | 'household-offence'
  | 'procrastination'
  | 'entertainment-offence'
  | 'cha-addiction'
  | 'fridge-staring'
  | 'general-mischief';

export type CrimeSeverity = 'MINOR' | 'MODERATE' | 'MAJOR' | 'LEGENDARY';

export type DefenceTone =
  | 'earnest'
  | 'technical'
  | 'audacious'
  | 'diplomatic'
  | 'baffled';

export interface DefenceOption {
  id: string;
  argument: string;
  judgeReaction: string;
  aggravationLevel:
    | 'Mild Contempt'
    | 'Maximum Outrage'
    | 'Suspiciously Philosophical';
  strategyLabel?: string;
  tone?: DefenceTone;
  dialogueAnchorId?: string;
  spokenPlea?: string;
  spokenJudgeRebuttal?: string;
}

export interface StatuteDefinition {
  categoryId: CrimeCategoryId;
  categoryLabel: string;
  sectionCode: string;
  actTitle: string;
  chargeTitle: string;
  scandalHeadline: string;
  narratorAnnouncement: string;
  lawExplanation: string;
  gravity: string;
  defaultSeverity: CrimeSeverity;
  exampleCrime: string;
  relatedSections: CrimeCategoryId[];
  showInLawBook: boolean;
  defences: DefenceOption[];
  punishments: string[];
}

/**
 * Authoritative single source of truth for all 14 Abol Tabol Court statutes.
 * Both the Crime Analyzer / Trial Generator and the Statute Book (LawBookView)
 * read exclusively from this registry so section codes, titles, descriptions,
 * and related charges never drift apart.
 */
export const STATUTE_REGISTRY: Record<CrimeCategoryId, StatuteDefinition> = {
  'sleep-negligence': {
    categoryId: 'sleep-negligence',
    categoryLabel: 'Sleep Negligence & Daylight Larceny',
    sectionCode: 'Section 420-B',
    actTitle: 'The Anti-Noon Sleeping and Royal Bedspread Act, 2026',
    chargeTitle: 'Grand Larceny of Daylight Hours & Unauthorised Horizontal Living',
    scandalHeadline: 'SUN RISES IN VAIN AS CITIZEN REFUSES TO ACKNOWLEDGE MORNING!',
    narratorAnnouncement:
      'Hear ye! While birds sang and milkmen cycled across Bengal, the accused allegedly remained horizontally motionless under a blanket well past respectable morning hours!',
    lawExplanation:
      'Anyone sleeping past 10:00 AM without a signed note from the Royal Bedspread Commission is classified as a "Certified Time Thief" for wasting prime morning sunlight.',
    gravity: 'Severe Temporal Hazard',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I slept until 12 PM.',
    relatedSections: ['alarm-negligence', 'time-management', 'attendance-offence'],
    showInLawBook: true,
    defences: [
      {
        id: 'bed-detained',
        argument: '"The bed forcibly detained me, Your Honour!"',
        judgeReaction:
          'Ah, blaming innocent cotton and kapok pillows! Are you claiming your mattress possesses gravitational anomalies stronger than Jupiter? Bailiff, arrest that bolster pillow for aiding and abetting!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'time-research',
        argument: '"I was conducting research on time perception!"',
        judgeReaction:
          'Research?! With drool on your notebook?! Even Einstein woke up before noon when he needed fresh jhalmuri! Your scientific credentials are hereby revoked!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'dream-unfinished',
        argument: '"I was finishing an important diplomatic dream!"',
        judgeReaction:
          'A diplomatic dream?! Unless the Prime Minister of Pigeons signed a treaty in your pillowcase, this Bench rejects your imaginary summit!',
        aggravationLevel: 'Maximum Outrage',
      },
    ],
    punishments: [
      'Wake up at 6:00 AM sharp for seven consecutive days and salute the morning sun.',
      'Serve one full day as the Royal Court’s Official Pillow Hardness Inspector.',
      'Pay an immediate fine of 100 imaginary royal gold coins and forfeit Sunday afternoon naps.',
    ],
  },

  'alarm-negligence': {
    categoryId: 'alarm-negligence',
    categoryLabel: 'Alarm Negligence & First-Degree Snooze Abuse',
    sectionCode: 'Section 421-S',
    actTitle: 'The Alarm Clock Protection & Anti-Snooze Act, 2026',
    chargeTitle: 'Repeated Assault on an Innocent Alarm Clock via Snooze Button',
    scandalHeadline: 'LOYAL ALARM CLOCK IGNORED, MUTED, AND BETRAYED BEFORE DAWN!',
    narratorAnnouncement:
      'Citizens, bow your heads! A devoted alarm clock screamed bravely to rescue the accused’s schedule—only to be violently snoozed or cruelly switched off!',
    lawExplanation:
      'Silencing, deleting, or hitting Snooze more than twice on a legitimately scheduled alarm constitutes Cruelty Toward Helpful Timepieces under Royal Law.',
    gravity: 'High Acoustic Betrayal',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I ignored my alarm.',
    relatedSections: ['sleep-negligence', 'time-management', 'attendance-offence'],
    showInLawBook: true,
    defences: [
      {
        id: 'alarm-never-rang',
        argument: '"The alarm never rang, Your Honour!"',
        judgeReaction:
          'Nonsense! The Court Forensic Clock Inspector checked your device—your alarm sang twice, vibrated off the table, and finally wept in resignation before you silenced it!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'snooze-reflex',
        argument: '"My hand hit Snooze in pure self-defence!"',
        judgeReaction:
          'Self-defence against a tiny ringing chime?! Next you will claim the morning sun ambushed you in your own bedroom!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'alarm-rude',
        argument: '"The alarm tone was emotionally disrespectful!"',
        judgeReaction:
          'Disrespectful?! It was doing its constitutional duty! Change the ringtone if you must, do not execute the clock without trial!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
    ],
    punishments: [
      'Write 500 handwritten apologies addressed to your neglected alarm clock.',
      'Set only one alarm tomorrow and place the phone at least six steps away from your pillow.',
      'Pay 95 imaginary royal coins to the Royal Society of Silenced Ringtones.',
    ],
  },

  'food-offence': {
    categoryId: 'food-offence',
    categoryLabel: 'Food Offence & Tiffin Piracy',
    sectionCode: 'Section 302-C (Chutney)',
    actTitle: 'The Sacred Tiffin Box & Unattended Biryani Preservation Act, 2026',
    chargeTitle: 'Aggravated Taste-Testing & Unauthorised Consumption of Rations',
    scandalHeadline: 'TRUST SHATTERED AS CULINARY HEIST EMPTIES PLATE!',
    narratorAnnouncement:
      'Gasp in horror, good citizens! Edible treasure was left unattended for a mere blinking moment—and the defendant allegedly launched a stealth culinary raid!',
    lawExplanation:
      'Under Clause 9 of the Royal Hostel & Canteen Code, claiming "I only took one tiny bite" while consuming a suspiciously large portion constitutes High Treason against Dining Etiquette.',
    gravity: 'Felony of the Highest Spice',
    defaultSeverity: 'MAJOR',
    exampleCrime: "I ate my friend's food without asking.",
    relatedSections: ['fridge-staring', 'household-offence'],
    showInLawBook: true,
    defences: [
      {
        id: 'quality-check',
        argument: '"I was checking if it was poisoned, Your Honour!"',
        judgeReaction:
          'How noble! You heroically risked your life by eating the best pieces and licking the foil clean—purely to keep everyone safe from imaginary toxins?!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'food-called-me',
        argument: '"The food was getting cold and called out to me!"',
        judgeReaction:
          'So now snacks speak fluent Bengali and beg to be devoured? Wait—did it really look that hot? No! Order! The Court refuses to feel hungry during proceedings!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'tax-collection',
        argument: '"It was standard Friendship GST—18% plus handling!"',
        judgeReaction:
          'You charged 82% Friendship GST without issuing an invoice! Even the Royal Treasury does not tax snacks with such ruthless efficiency!',
        aggravationLevel: 'Mild Contempt',
      },
    ],
    punishments: [
      'Sponsor two plates of hot piping momos and cha for the aggrieved victim immediately.',
      'Stand guard beside the canteen counter for 3 hours without taking a single bite.',
      'Compose a four-line apologetic poem praising the rightful owner’s generosity.',
    ],
  },

  'academic-negligence': {
    categoryId: 'academic-negligence',
    categoryLabel: 'Academic Negligence & Midnight Syllabus Sorcery',
    sectionCode: 'Section 101-F',
    actTitle: 'The Emergency One-Night Syllabus Miracle Prevention Act, 2026',
    chargeTitle: 'Reckless Endangerment of Brain Cells & Last-Minute PDF Hoarding',
    scandalHeadline: 'CITIZEN ATTEMPTS TO DOWNLOAD AN ENTIRE SEMESTER OVERNIGHT!',
    narratorAnnouncement:
      'Tremble, scholars! Textbooks sat untouched for weeks while the accused waited until the final hour to summon panic, highlighters, and dubious exam PDFs!',
    lawExplanation:
      'Attempting to compress weeks of lectures into one panic-stricken night violates the Laws of Cognitive Thermodynamics and terrifies innocent notebooks.',
    gravity: 'Critical Academic Recklessness',
    defaultSeverity: 'MAJOR',
    exampleCrime: 'I started studying one day before the exam.',
    relatedSections: ['procrastination', 'attendance-offence', 'digital-addiction'],
    showInLawBook: true,
    defences: [
      {
        id: 'diamond-pressure',
        argument: '"Diamonds are only formed under extreme deadline pressure!"',
        judgeReaction:
          'A diamond?! Googling "important chapters to skip" before dawn is not a diamond; that is compressed panic!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'pdf-wouldnt-open',
        argument: '"My friend promised to send the notes three weeks ago!"',
        judgeReaction:
          'And when the scanned PDF arrived upside down at midnight, you stared at the cover page and went to make noodles! Case gets worse!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'selective-wisdom',
        argument: '"I was practicing strategic syllabus minimalism!"',
        judgeReaction:
          'Strategic minimalism?! Skipping most of the book and hoping the examiner shares your exact hobbies is gambling, not scholarship!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
    ],
    punishments: [
      'Read two pages of actual syllabus notes before opening any entertainment app tonight.',
      'Organise your messy folder labelled "Final_Final_Exam_V3" into neat subfolders.',
      'Serve as Honorary Scribe for the Royal Court and surrender your favourite highlighter for 24 hours.',
    ],
  },

  'attendance-offence': {
    categoryId: 'attendance-offence',
    categoryLabel: 'Attendance Offence & Phantom Roll-Call Evasion',
    sectionCode: 'Section 104-P',
    actTitle: 'The Compulsory Roll-Call & Classroom Bunking Deterrence Act, 2026',
    chargeTitle: 'Unauthorised Absence from Lecture & Suspect Canteen Sightings',
    scandalHeadline: 'EMPTY BENCH REPORTED WHILE CITIZEN MYSTERIOUSLY VANISHES FROM CLASS!',
    narratorAnnouncement:
      'Sound the academic bell! The attendance register called the defendant’s name three times—and only an echoing ceiling fan answered back!',
    lawExplanation:
      'Skipping classes, lectures, meetings, or attempting unauthorised proxy attendance without an official Royal Excuse Note constitutes Chronic Disappearing Conduct.',
    gravity: 'High Register Discrepancy',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I bunked my morning class to sit at the canteen.',
    relatedSections: ['academic-negligence', 'sleep-negligence', 'time-management'],
    showInLawBook: true,
    defences: [
      {
        id: 'proxy-misunderstanding',
        argument: '"My spirit was fully present in the lecture hall!"',
        judgeReaction:
          'The attendance register tracks physical human beings, not astral projections hovering above the back bench!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'attendance-buffer',
        argument: '"My attendance percentage was safely above the danger line!"',
        judgeReaction:
          'Ah, a mathematician calculating precisely how many lectures can be sacrificed! That spreadsheet courage ends right here!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'wrong-room',
        argument: '"I walked toward class and accidentally reached the canteen!"',
        judgeReaction:
          'Accidentally walked into the canteen with two friends and ordered singara?! Do I look like I fell off a banyan tree yesterday?!',
        aggravationLevel: 'Maximum Outrage',
      },
    ],
    punishments: [
      'Sit in the front row for your next scheduled class or meeting and take three clear notes.',
      'Submit a formal one-line apology to the abandoned classroom chair.',
      'Pay 105 imaginary royal coins into the Royal Chalk & Duster Fund.',
    ],
  },

  'digital-addiction': {
    categoryId: 'digital-addiction',
    categoryLabel: 'Digital Addiction & Infinite Scroll Captivity',
    sectionCode: 'Section 404-W',
    actTitle: 'The Infinite Scroll & Late-Night Screen Captivity Act, 2026',
    chargeTitle: 'Aggravated Thumb Velocity & Unregulated Screen Illumination',
    scandalHeadline: 'CITIZEN PROMISES "LAST REEL" AND LOSES TRACK OF SPACE-TIME!',
    narratorAnnouncement:
      'Gaze upon this glowing tragedy! The defendant vowed to put the phone away in two minutes—yet remained trapped inside an endless vortex of reels, feeds, and notifications!',
    lawExplanation:
      'Consuming consecutive short videos, doomscrolling, or gaming past declared bedtime violates the Royal Statute on Honest Screen Intentions.',
    gravity: 'Severe Algorithm Captivity',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I scrolled reels until 3 AM instead of sleeping.',
    relatedSections: ['entertainment-offence', 'sleep-negligence', 'procrastination'],
    showInLawBook: true,
    defences: [
      {
        id: 'algorithm-trapped',
        argument: '"The algorithm held my thumb hostage, Your Honour!"',
        judgeReaction:
          'Ah yes, the invisible Algorithm Goblin forced you to watch seventeen videos in a row! Do I look like I fell off a palm tree yesterday?!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'checking-notifications',
        argument: '"I only picked up the phone to check the time!"',
        judgeReaction:
          'Checking the time takes two seconds, not two hours and forty-five cat videos! Motion rejected!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'cultural-research',
        argument: '"I was researching modern meme literature for the nation!"',
        judgeReaction:
          'Endless late-night scrolling is not cultural preservation, it is digital chaos!',
        aggravationLevel: 'Mild Contempt',
      },
    ],
    punishments: [
      'Keep your phone across the room tonight instead of beside your pillow.',
      'Perform 10 ceremonial thumb stretches while reciting "I will not watch one more reel."',
      'Pay a fine of 110 imaginary royal coins to the Royal Battery Preservation Trust.',
    ],
  },

  'time-management': {
    categoryId: 'time-management',
    categoryLabel: 'Time Management & Phantom Arrival Syndrome',
    sectionCode: 'Section 555-T',
    actTitle: 'The "5 Minutes Away" False Prophecy Prohibition Act, 2026',
    chargeTitle: 'Fraudulent Time Estimates & Unlicensed Delay of Human Waiting',
    scandalHeadline: 'LOCAL CLOCKS WEEPING AS "ON THE WAY" STRETCHES FAR BEYOND PHYSICS!',
    narratorAnnouncement:
      'Check your wristwatches, citizens! The defendant boldly pledged punctuality—while satellite pigeons caught them nowhere near the destination!',
    lawExplanation:
      'In this jurisdiction, one "Friend Minute" cannot legally exceed 60 Earth seconds. Stretching "almost there" into a major expedition constitutes Unlicensed Time Distortion.',
    gravity: 'High Chronological Deception',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I said "I\'m coming" but arrived an hour late.',
    relatedSections: ['alarm-negligence', 'sleep-negligence', 'procrastination'],
    showInLawBook: true,
    defences: [
      {
        id: 'traffic-jam',
        argument: '"There was catastrophic traffic between my bed and my slippers!"',
        judgeReaction:
          'Traffic inside your own house?! Did two cockroaches and a ceiling fan cause a gridlock on your floor?! Silence in the Court!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'bengali-standard-time',
        argument: '"I was strictly following Bengali Standard Time, Your Honour!"',
        judgeReaction:
          'Do not drag our glorious heritage into your sock-hunting incompetence! Even Rabindranath arrived on time when jilipi was being served!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'dramatic-entrance',
        argument: '"Heroes always arrive fashionably late!"',
        judgeReaction:
          'Heroes arrive on horseback with trumpets—you arrived panting and blaming the metro escalator!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
    ],
    punishments: [
      'Arrive 15 minutes early to your next three plans and hold everyone’s bags.',
      'Be banned from typing "Almost there" for an entire week without sending live shoe-tying proof.',
      'Pay a fine of 90 imaginary royal coins plus one plate of phuchka for the waiting victim.',
    ],
  },

  'social-negligence': {
    categoryId: 'social-negligence',
    categoryLabel: 'Social Negligence & Blue-Tick Ghosting',
    sectionCode: 'Section 202-R',
    actTitle: 'The Blue-Tick Mercy & Unanswered Call Accountability Act, 2026',
    chargeTitle: 'Intentional Leaving-on-Seen & Mysterious Disappearance from Chats',
    scandalHeadline: 'URGENT MESSAGE MARKED "SEEN" — SILENCE ECHOES ACROSS BENGAL!',
    narratorAnnouncement:
      'Citizens, witness this heartbreaking betrayal! A message was opened, a call rang faithfully—yet the defendant allegedly vanished into thin air without sending a single reply!',
    lawExplanation:
      'Reading a message, ignoring a friend’s or family member’s call, or vanishing from social plans without explanation violates the Sacred Charter of Human Replies.',
    gravity: 'High Interpersonal Frost',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I left my friend on Seen for 3 days.',
    relatedSections: ['digital-addiction', 'time-management'],
    showInLawBook: true,
    defences: [
      {
        id: 'mentally-replied',
        argument: '"I replied in my head—the Wi-Fi didn’t sync my thoughts!"',
        judgeReaction:
          'Telepathic WhatsApp! How convenient! Until your brain installs a blue-tick antenna, replying mentally remains legally invisible!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'forgot-to-send',
        argument: '"I typed the whole message and forgot to press Send!"',
        judgeReaction:
          'The oldest digital folklore in Calcutta! Unsent drafts do not warm the hearts of neglected friends!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'social-battery-dead',
        argument: '"My social battery dropped to 2% unexpectedly!"',
        judgeReaction:
          'Yet you still had 98% battery to react to memes in the group chat?! Objection violently overruled!',
        aggravationLevel: 'Maximum Outrage',
      },
    ],
    punishments: [
      'Reply immediately to the oldest unread message in your inbox with a sincere apology.',
      'Make one real voice call today instead of hiding behind a thumbs-up emoji.',
      'Pay 95 imaginary royal coins to the Royal Society of Neglected Blue Ticks.',
    ],
  },

  'household-offence': {
    categoryId: 'household-offence',
    categoryLabel: 'Household Offence & Domestic Chore Evasion',
    sectionCode: 'Section 606-D',
    actTitle: 'The Sacred Dish-Sink, Errand & Corridor Peace Act, 2026',
    chargeTitle: 'Unauthorised Neglect of Household Chores & Domestic Chaos',
    scandalHeadline: 'ROYAL HOUSEHOLD IN UPROAR OVER ABANDONED CHORES AND ERRANDS!',
    narratorAnnouncement:
      'Sound the warning conch from the kitchen! Household duties awaited a noble pair of hands—yet the defendant allegedly escaped responsibility and left chaos in the corridor!',
    lawExplanation:
      'Leaving unwashed dishes, piling clothes on "The Chair", forgetting requested bazaar errands, or neglecting room tidiness breaches Domestic Harmony Law.',
    gravity: 'Chronic Domestic Gravity',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I piled 9 shirts on my bedroom chair.',
    relatedSections: ['procrastination', 'fridge-staring', 'food-offence'],
    showInLawBook: true,
    defences: [
      {
        id: 'chair-ecosystem',
        argument: '"The mess forms a delicate, functional ecosystem!"',
        judgeReaction:
          'An ecosystem?! Next you will claim the laundry pile deserves UNESCO heritage status! Clean it up before it gets its own pin code!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'organized-chaos',
        argument: '"I know exactly where everything is—it’s organized chaos!"',
        judgeReaction:
          'You spent twenty minutes looking for your own socks yesterday! This Court rejects the myth of organized chaos!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'future-efficiency',
        argument: '"Doing it all at once saves water and emotional energy!"',
        judgeReaction:
          'Waiting until the sink achieves mountain status is not conservation, it is rebellion against mothers everywhere!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
    ],
    punishments: [
      'Fold every single item resting on "The Chair" or put away stray household clutter today.',
      'Complete one neglected household chore without waiting to be reminded twice.',
      'Serve one week as Chief Inspector of Stray Socks in the Royal Laundry Department.',
    ],
  },

  procrastination: {
    categoryId: 'procrastination',
    categoryLabel: 'Procrastination & Eternal Monday Postponement',
    sectionCode: 'Section 808-Z',
    actTitle: 'The "I Will Start From Monday" Chronic Postponement Act, 2026',
    chargeTitle: 'Unlawful Deferral of Simple Tasks Until an Imaginary Tomorrow',
    scandalHeadline: 'ANOTHER TASK EXILED TO "NEXT MONDAY" WITH NO RETURN TICKET!',
    narratorAnnouncement:
      'Hold everything! A perfectly achievable task begged to be completed today—yet the defendant heroically postponed it into the mystical kingdom of Tomorrow!',
    lawExplanation:
      'Declaring "I will do it later", "from Monday", or avoiding workouts, emails, or urgent plans indefinitely constitutes High Avoidance of Present Reality.',
    gravity: 'High Deferral Hazard',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I postponed my workout and said I will start on Monday.',
    relatedSections: ['academic-negligence', 'household-offence', 'time-management'],
    showInLawBook: true,
    defences: [
      {
        id: 'waiting-monday',
        argument: '"Monday is scientifically the only proper day to begin!"',
        judgeReaction:
          'Which Monday?! The year has 52 Mondays and you have dodged nearly all of them! Even the calendar is filing a restraining order!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'energy-saving',
        argument: '"I was conserving kinetic energy for an emergency!"',
        judgeReaction:
          'The only emergency here is your to-do list weeping silently in the corner of your desk!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'mood-alignment',
        argument: '"My motivation had not signed the work contract yet!"',
        judgeReaction:
          'Motivation is a lazy consultant—action is the boss! Start now before I sentence you to double paperwork!',
        aggravationLevel: 'Maximum Outrage',
      },
    ],
    punishments: [
      'Complete one tiny 5-minute task you have been postponing before the day ends.',
      'Walk briskly for 15 minutes tomorrow without blaming the weather or your shoes.',
      'Pay 100 imaginary royal coins to the Royal Department of Overdue Promises.',
    ],
  },

  'entertainment-offence': {
    categoryId: 'entertainment-offence',
    categoryLabel: 'Entertainment Offence & Binge-Watch Conspiracy',
    sectionCode: 'Section 313-E',
    actTitle: 'The Unauthorised Binge-Watching & "One Last Episode" Act, 2026',
    chargeTitle: 'Excessive Episode Consumption Under False Promises of Restraint',
    scandalHeadline: 'CITIZEN DECLARES "JUST ONE EPISODE" — FINISHES ENTIRE SEASON!',
    narratorAnnouncement:
      'Ring the royal cinema bell! Evidence reveals the defendant lured themselves into a marathon of shows, movies, or matches while responsibilities watched helplessly!',
    lawExplanation:
      'Clicking "Skip Intro" and "Next Episode" repeatedly while ignoring sleep or work violates the Supreme Decree on Moderate Entertainment.',
    gravity: 'High Cliffhanger Toxicity',
    defaultSeverity: 'MODERATE',
    exampleCrime: 'I binge-watched a whole web series instead of working.',
    relatedSections: ['digital-addiction', 'procrastination', 'sleep-negligence'],
    showInLawBook: true,
    defences: [
      {
        id: 'cliffhanger-fault',
        argument: '"The director ended every episode on a cruel cliffhanger!"',
        judgeReaction:
          'So now television writers control your bedtime?! You have a Pause button, citizen—use it before I arrest the remote!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'story-analysis',
        argument: '"I was studying screenplay structure and dramatic pacing!"',
        judgeReaction:
          'With a blanket up to your chin and an empty popcorn bowl?! Nice try, Professor Couch!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'autoplay-trap',
        argument: '"Autoplay started the next episode before I could blink!"',
        judgeReaction:
          'Autoplay counts down for five full seconds! That is more than enough time to rescue your dignity!',
        aggravationLevel: 'Mild Contempt',
      },
    ],
    punishments: [
      'Take a full screen-free break after your next single episode and stretch your legs.',
      'Recommend one genuinely good book alongside your favourite show tonight.',
      'Pay 100 imaginary royal coins into the Royal Remote Control Confiscation Fund.',
    ],
  },

  'cha-addiction': {
    categoryId: 'cha-addiction',
    categoryLabel: 'Cha Addiction & Adda-Fuelled Conspiracy',
    sectionCode: 'Section 777-C',
    actTitle: 'The Excessive Bhar-Cha Consumption & Biscuit Dunking Regulation, 2026',
    chargeTitle: 'Unregulated Bloodstream Caffeination & Biscuit Submersion',
    scandalHeadline: 'CITIZEN BLOOD PRESSURE SUSPECTED TO BE 40% DARJEELING LEAF!',
    narratorAnnouncement:
      'Sound the brass conch! Reports reveal an extraordinary volume of steaming cha consumed in the name of focus and adda—with suspiciously little work achieved!',
    lawExplanation:
      'Under the Calcutta Adda Charter, declaring "One more cup, then I start working" repeatedly constitutes an indictable caffeine-powered offence.',
    gravity: 'High Aromatic Dependency',
    defaultSeverity: 'MINOR',
    exampleCrime: 'I drank 6 cups of cha before noon.',
    relatedSections: ['procrastination', 'food-offence'],
    showInLawBook: true,
    defences: [
      {
        id: 'brain-fuel',
        argument: '"My brain refuses to boot without tea, Your Honour!"',
        judgeReaction:
          'A computer takes ten seconds to boot; you take clay bhars and three heated football debates just to open one notebook!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'biscuit-rescue',
        argument: '"My biscuit fell in—I needed more cha to rescue it!"',
        judgeReaction:
          'That is tragic, truly—everyone mourns a fallen Marie biscuit—but using a tragedy to justify extra cups is shameless opportunism!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'hydration',
        argument: '"Tea is mostly water, so I was staying hydrated!"',
        judgeReaction:
          'By that logic, rasmalai is dairy farming! The Royal Physician is shaking his stethoscope in disbelief!',
        aggravationLevel: 'Mild Contempt',
      },
    ],
    punishments: [
      'Drink one full glass of plain, unflavoured water right now in front of witnesses.',
      'Serve as the Royal Court’s Official Biscuit Structural Integrity Tester for 2 days.',
      'Pay 75 imaginary royal coins into the Royal Clay Cup Recycling Fund.',
    ],
  },

  'fridge-staring': {
    categoryId: 'fridge-staring',
    categoryLabel: 'Fridge Staring & Kitchen Respawn Delusion',
    sectionCode: 'Section 007-R',
    actTitle: 'The Magical Refrigerator Respawn Delusion Act, 2026',
    chargeTitle: 'Repeated Harassment of an Innocent Cooling Appliance',
    scandalHeadline: 'FRIDGE DOOR SUFFERS WHIPLASH FROM WISHFUL REPEATED INSPECTIONS!',
    narratorAnnouncement:
      'Witnesses from the Royal Kitchen report shocking scenes! The accused opened the refrigerator, inspected the exact same shelves, closed it—and returned hoping new food had magically appeared!',
    lawExplanation:
      'Opening a refrigerator repeatedly without depositing groceries constitutes Illegal Wishful Thinking and extreme electricity bill negligence.',
    gravity: 'Domestic Illusion Level 4',
    defaultSeverity: 'MINOR',
    exampleCrime: 'I opened the fridge 5 times expecting new food.',
    relatedSections: ['food-offence', 'household-offence'],
    showInLawBook: true,
    defences: [
      {
        id: 'standards-dropped',
        argument: '"I wasn’t looking for new food—I was lowering my standards!"',
        judgeReaction:
          'Lowering your standards?! By the last visit, you were seriously negotiating with a jar of ancient mango pickle!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'checking-light',
        argument: '"I was verifying that the little inside light still turns off!"',
        judgeReaction:
          'An electrical inspector in pyjamas! Every household in Calcutta knows that excuse, and every mother sees straight through it!',
        aggravationLevel: 'Mild Contempt',
      },
      {
        id: 'spawn-glitch',
        argument: '"I suspected a culinary spawn glitch in the kitchen matrix!"',
        judgeReaction:
          'This is a royal courtroom, not a video game server! Nothing spawns inside a fridge unless somebody goes to the bazaar!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
    ],
    punishments: [
      'Refill every single empty water bottle in the house and place them neatly in the fridge.',
      'Compose a heartfelt letter of apology to your household electricity meter.',
      'Pay 80 imaginary royal coins to the Royal Society of Overworked Refrigerators.',
    ],
  },

  'general-mischief': {
    categoryId: 'general-mischief',
    categoryLabel: 'General Mischief & Unprecedented Conduct',
    sectionCode: 'Section 999-A (Miscellaneous Nonsense)',
    actTitle: 'The Prevention of Suspiciously Ordinary Behaviour Act, 2026',
    chargeTitle: 'Disturbing the Royal Peace Through Unlicensed Everyday Logic',
    scandalHeadline: 'ENTIRE ROYAL COURT STUNNED BY UNUSUAL EVERYDAY CONFESSION!',
    narratorAnnouncement:
      'Stop the presses! Stop the tramways! The accused walked freely among innocent citizens while committing an act so uniquely everyday that even the Court Parrot dropped its green chilli!',
    lawExplanation:
      'Under the Hojoborolo Catch-All Clause, any ordinary or unusual human habit that falls outside specialised statutes is safely docketed here without forcing unrelated charges.',
    gravity: 'Unclassifiable Absurdity',
    defaultSeverity: 'MINOR',
    exampleCrime: 'I organised my sock drawer by mood.',
    relatedSections: ['procrastination', 'household-offence'],
    showInLawBook: true,
    defences: [
      {
        id: 'seemed-harmless',
        argument: '"It seemed completely harmless at the time, Your Honour!"',
        judgeReaction:
          'Harmless?! That is what every villain says right before eating the last rosogolla! Still, the Bench admires your confidence!',
        aggravationLevel: 'Maximum Outrage',
      },
      {
        id: 'mercury-retrograde',
        argument: '"My horoscope specifically told me to follow my instincts!"',
        judgeReaction:
          'Your horoscope meant drink water and call your mother—not improvise questionable legal adventures on a weekday!',
        aggravationLevel: 'Suspiciously Philosophical',
      },
      {
        id: 'peer-pressure',
        argument: '"Everyone in Kolkata does this at least twice a week!"',
        judgeReaction:
          'And if everyone jumped into Rabindra Sarobar looking for Wi-Fi, would you jump too?! Motion denied with theatrical disapproval!',
        aggravationLevel: 'Mild Contempt',
      },
    ],
    punishments: [
      'Write a solemn three-sentence oath promising to act slightly less chaotic until next Tuesday.',
      'Serve one afternoon as Honorary Assistant to the Royal Court’s Confused Pigeon.',
      'Pay a fine of 108 imaginary royal coins and recite one line of "Abol Tabol" dramatically.',
    ],
  },
};

export const STATUTE_ORDER: CrimeCategoryId[] = [
  'sleep-negligence',
  'alarm-negligence',
  'food-offence',
  'academic-negligence',
  'attendance-offence',
  'digital-addiction',
  'time-management',
  'social-negligence',
  'household-offence',
  'procrastination',
  'entertainment-offence',
  'cha-addiction',
  'fridge-staring',
  'general-mischief',
];

export const ALL_STATUTES: StatuteDefinition[] = STATUTE_ORDER.map(
  (id) => STATUTE_REGISTRY[id]
);

export function getStatuteByCategory(categoryId: string): StatuteDefinition {
  if (categoryId in STATUTE_REGISTRY) {
    return STATUTE_REGISTRY[categoryId as CrimeCategoryId];
  }
  return STATUTE_REGISTRY['general-mischief'];
}

export function getStatuteBySectionCode(
  sectionCode: string
): StatuteDefinition | undefined {
  const normalized = sectionCode.trim().toLowerCase();
  return ALL_STATUTES.find(
    (s) => s.sectionCode.trim().toLowerCase() === normalized
  );
}

/**
 * Returns ONLY valid, domain-related secondary statutes for a primary category.
 * Never returns unrelated dramatic sections.
 */
export function getValidRelatedStatutes(
  primaryCategoryId: CrimeCategoryId,
  candidateSecondaryIds: CrimeCategoryId[],
  maxCount = 2
): StatuteDefinition[] {
  const primary = STATUTE_REGISTRY[primaryCategoryId];
  const allowed = new Set<CrimeCategoryId>(primary.relatedSections);
  const picked: StatuteDefinition[] = [];
  const seen = new Set<CrimeCategoryId>([primaryCategoryId]);

  for (const id of candidateSecondaryIds) {
    if (seen.has(id) || !allowed.has(id)) continue;
    seen.add(id);
    picked.push(STATUTE_REGISTRY[id]);
    if (picked.length >= maxCount) break;
  }

  return picked;
}
