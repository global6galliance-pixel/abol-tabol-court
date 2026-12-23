import { MouthViseme } from '../characters/puppetRigTypes';

export const SPEECH_VISEME_INTERVAL_MS = 135;

/**
 * Generates an approximate sequence of mouth visemes from Bengali-English dialogue text.
 * Used for dialogue-timed puppet mouth animation during speech synthesis or silent text delivery.
 */
export function buildVisemeTimeline(text: string): MouthViseme[] {
  const cleaned = text.trim();
  if (!cleaned) return ['rest'];

  const frames: MouthViseme[] = [];
  const chars = Array.from(cleaned);

  for (let i = 0; i < chars.length; i += 2) {
    const ch = chars[i];
    const next = chars[i + 1] ?? '';
    const pair = `${ch}${next}`;

    if (/[\s,.;:!?—–-]/.test(ch)) {
      if (frames[frames.length - 1] !== 'rest') {
        frames.push('rest');
      }
      continue;
    }

    // Bengali & English rounded / open vowel cues
    if (/[অআাAa]/.test(pair)) {
      frames.push('ah');
    } else if (/[ওোOo]/.test(pair)) {
      frames.push('oh');
    } else if (/[উঊুূUu]/.test(pair)) {
      frames.push('oo');
    } else if (/[ইঈেৈিীEeIi]/.test(pair)) {
      frames.push('ee');
    } else if (/[মপবভMmPpBb]/.test(pair)) {
      frames.push('mm');
    } else {
      // Alternate natural conversational mouth shapes for consonant clusters
      const cycle: MouthViseme[] = ['ah', 'ee', 'oh', 'mm'];
      frames.push(cycle[frames.length % cycle.length]);
    }
  }

  if (frames.length === 0) return ['ah', 'mm', 'ah'];
  if (frames[frames.length - 1] !== 'rest') {
    frames.push('rest');
  }
  return frames;
}
