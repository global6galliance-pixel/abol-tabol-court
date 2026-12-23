import { COURT_ASSETS } from '../components/CourtArtwork';
import {
  CharacterId,
  CourtCharacterDefinition,
} from './characterTypes';

export const COURT_CHARACTERS: Record<CharacterId, CourtCharacterDefinition> = {
  judge: {
    id: 'judge',
    name: 'Justice Hojoborolo Ray',
    role: 'Supreme Presiding Judge',
    bengaliHonorific: 'প্রধান বিচারপতি হযবরল রায়',
    personality:
      'Authoritative, theatrical, deeply serious about nonsensical laws, and instantly outraged by everyday excuses.',
    stagePosition: 'center-bench',
    visualTrait:
      'Crimson-and-gold royal pagri with jeweled kalgi, wire spectacles, grand white handlebar moustache, and carved gavel.',
    expressionOrder: ['neutral', 'angry', 'shocked', 'amused', 'suspicious', 'facepalm'],
    expressions: {
      neutral: {
        key: 'neutral',
        label: 'Neutral',
        assetPath: COURT_ASSETS.judgeNeutral,
        hasDedicatedArtwork: true,
        comicCue: 'none',
        postureHint: 'Adjusts spectacles atop the elevated teakwood bench',
      },
      angry: {
        key: 'angry',
        label: 'Angry',
        assetPath: COURT_ASSETS.judgeShocked,
        hasDedicatedArtwork: false,
        comicCue: 'anger',
        postureHint: 'Raises gavel high in thunderous judicial fury',
      },
      shocked: {
        key: 'shocked',
        label: 'Shocked',
        assetPath: COURT_ASSETS.judgeShocked,
        hasDedicatedArtwork: true,
        comicCue: 'shock',
        postureHint: 'Gasps in scandalised disbelief over his spectacles',
      },
      amused: {
        key: 'amused',
        label: 'Amused',
        assetPath: COURT_ASSETS.judgeNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'amused',
        postureHint: 'Suppresses a knowing royal chuckle beneath his moustache',
      },
      suspicious: {
        key: 'suspicious',
        label: 'Suspicious',
        assetPath: COURT_ASSETS.judgeNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'suspicious',
        postureHint: 'Peers sharply over his spectacles weighing every word',
      },
      facepalm: {
        key: 'facepalm',
        label: 'Facepalm',
        assetPath: COURT_ASSETS.judgeNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'facepalm',
        postureHint: 'Shakes head in pure exasperation at the excuse',
      },
    },
  },
  announcer: {
    id: 'announcer',
    name: 'Shyamal Chatterjee',
    role: 'Royal Court Announcer',
    bengaliHonorific: 'রাজদরবারের প্রধান ঘোষক',
    personality:
      'Loud, theatrical, and endlessly dramatic—turns the tiniest household habit into a front-page royal bulletin.',
    stagePosition: 'left-entrance',
    visualTrait:
      'Maroon and antique-gold embroidered achkan, pleated saffron pagri, and unrolled wax-sealed royal proclamation scroll.',
    expressionOrder: ['neutral', 'announcing', 'excited', 'shocked'],
    expressions: {
      neutral: {
        key: 'neutral',
        label: 'Neutral',
        assetPath: COURT_ASSETS.announcerNeutral,
        hasDedicatedArtwork: true,
        comicCue: 'none',
        postureHint: 'Holds the royal proclamation scroll poised at the archway',
      },
      announcing: {
        key: 'announcing',
        label: 'Announcing',
        assetPath: COURT_ASSETS.announcerNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'announce',
        postureHint: 'Unfurls the royal scroll to proclaim the scandal aloud',
      },
      excited: {
        key: 'excited',
        label: 'Excited',
        assetPath: COURT_ASSETS.announcerNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'excited',
        postureHint: 'Gestures enthusiastically at the courtroom drama',
      },
      shocked: {
        key: 'shocked',
        label: 'Shocked',
        assetPath: COURT_ASSETS.announcerNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'shock',
        postureHint: 'Clutches the proclamation scroll in theatrical astonishment',
      },
    },
  },
  bailiff: {
    id: 'bailiff',
    name: 'Gobordhan Singh',
    role: 'Royal Bailiff',
    bengaliHonorific: 'দরবারের শান্তিরক্ষক ও বরকন্দাজ',
    personality:
      'Obedient, earnest, easily baffled by legal nonsense, and always ready to arrest an innocent bolster pillow.',
    stagePosition: 'right-guard',
    visualTrait:
      'Olive-and-crimson royal guard tunic, red-and-gold guard turban, brass belt, and brass-tipped wooden staff of order.',
    expressionOrder: ['neutral', 'confused', 'nervous', 'alert'],
    expressions: {
      neutral: {
        key: 'neutral',
        label: 'Neutral',
        assetPath: COURT_ASSETS.bailiffNeutral,
        hasDedicatedArtwork: true,
        comicCue: 'none',
        postureHint: 'Stands dutifully at attention beside the courtroom pillar',
      },
      confused: {
        key: 'confused',
        label: 'Confused',
        assetPath: COURT_ASSETS.bailiffConfused,
        hasDedicatedArtwork: true,
        comicCue: 'confused',
        postureHint: 'Scratches under his turban trying to grasp the statute',
      },
      nervous: {
        key: 'nervous',
        label: 'Nervous',
        assetPath: COURT_ASSETS.bailiffConfused,
        hasDedicatedArtwork: false,
        comicCue: 'nervous',
        postureHint: 'Grips his staff tightly hoping the Judge stays calm',
      },
      alert: {
        key: 'alert',
        label: 'Alert',
        assetPath: COURT_ASSETS.bailiffNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'alert',
        postureHint: 'Snaps to attention awaiting the Judge’s command',
      },
    },
  },
  defendant: {
    id: 'defendant',
    name: 'The Accused Citizen',
    role: 'Defendant on the Dock',
    bengaliHonorific: 'কাঠগড়ায় দণ্ডায়মান অভিযুক্ত',
    personality:
      'Relatable, defensive, occasionally overconfident, and perpetually unprepared for cross-examination.',
    stagePosition: 'front-dock',
    visualTrait:
      'Everyday cream cotton panjabi kurta with a modest brown shawl, standing behind the carved wooden witness dock.',
    expressionOrder: ['neutral', 'nervous', 'pleading', 'shocked', 'overconfident'],
    expressions: {
      neutral: {
        key: 'neutral',
        label: 'Neutral',
        assetPath: COURT_ASSETS.defendantNeutral,
        hasDedicatedArtwork: true,
        comicCue: 'none',
        postureHint: 'Stands politely at the dock waiting for proceedings',
      },
      nervous: {
        key: 'nervous',
        label: 'Nervous',
        assetPath: COURT_ASSETS.defendantPleading,
        hasDedicatedArtwork: false,
        comicCue: 'nervous',
        postureHint: 'Fidgets nervously as the charges echo across the hall',
      },
      pleading: {
        key: 'pleading',
        label: 'Pleading',
        assetPath: COURT_ASSETS.defendantPleading,
        hasDedicatedArtwork: true,
        comicCue: 'pleading',
        postureHint: 'Presses palms together begging for judicial mercy',
      },
      shocked: {
        key: 'shocked',
        label: 'Shocked',
        assetPath: COURT_ASSETS.defendantNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'shock',
        postureHint: 'Stares wide-eyed at the absurdity of the sentence',
      },
      overconfident: {
        key: 'overconfident',
        label: 'Overconfident',
        assetPath: COURT_ASSETS.defendantNeutral,
        hasDedicatedArtwork: false,
        comicCue: 'overconfident',
        postureHint: 'Lifts chin boldly thinking the clever excuse worked',
      },
    },
  },
};

export const COURT_CHARACTER_LIST: CourtCharacterDefinition[] = [
  COURT_CHARACTERS.judge,
  COURT_CHARACTERS.announcer,
  COURT_CHARACTERS.bailiff,
  COURT_CHARACTERS.defendant,
];
