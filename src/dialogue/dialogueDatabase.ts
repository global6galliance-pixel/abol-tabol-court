import { CategoryDialoguePack } from './dialogueTypes';
import { RECORDED_CATEGORY_DIALOGUE } from './recordedDialogue';
import { CATEGORY_PACKS_PART_1 } from './packs/categoriesPart1';
import { CATEGORY_PACKS_PART_2 } from './packs/categoriesPart2';
import {
  COURT_CLOSING_LINES,
  COURT_ENTRY_DIALOGUE,
  CUSTOM_DEFENCE_LINES,
  JURY_REACTION_LINES,
  VERDICT_DIALOGUE_LINES,
} from './packs/sharedStageLines';

export {
  COURT_ENTRY_DIALOGUE,
  JURY_REACTION_LINES,
  VERDICT_DIALOGUE_LINES,
  COURT_CLOSING_LINES,
  CUSTOM_DEFENCE_LINES,
};

/**
 * Authoritative dialogue pack registry for all 14 Abol Tabol Court statutes.
 * Every statute category owns its own dedicated pack (no silent cross-category inheritance).
 */
export const CATEGORY_DIALOGUE_PACKS: Record<string, CategoryDialoguePack> = {
  ...CATEGORY_PACKS_PART_1,
  ...CATEGORY_PACKS_PART_2,
};

export const FALLBACK_DIALOGUE_PACK: CategoryDialoguePack =
  CATEGORY_DIALOGUE_PACKS['general-mischief'];


// Recorded audio is selected by dialogueEngine at runtime; original rich packs remain intact.

// The Statute Book contains a dedicated procrastination category. Give it an
// explicit dialogue pack instead of silently routing it through general mischief.
if (!CATEGORY_DIALOGUE_PACKS.procrastination) {
  const base = CATEGORY_DIALOGUE_PACKS['general-mischief'];
  const recorded = RECORDED_CATEGORY_DIALOGUE.procrastination;
  CATEGORY_DIALOGUE_PACKS.procrastination = {
    ...base,
    announcerCharge: recorded ? [recorded.announcer, ...base.announcerCharge] : [...base.announcerCharge],
    judgeChargeQuestion: [...base.judgeChargeQuestion],
  };
}
