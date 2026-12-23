import { CharacterId } from '../characters/characterTypes';
import { DialogueLineTemplate, DialogueStageKey } from './dialogueTypes';

/**
 * Mulberry32 deterministic PRNG so tests can pass a fixed seed and get
 * reproducible, non-repeating dialogue rotation across trials.
 */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface PickTemplateParams {
  pool: DialogueLineTemplate[];
  character: CharacterId;
  stage: DialogueStageKey;
  categoryKey?: string;
  trialId?: string;
  preferredKeyword?: string;
  fallbackText?: string;
  fallbackVoiceAssetId?: string;
}

export interface VariationHistorySnapshot {
  buckets: Record<string, string[]>;
  trialUsedCount: Record<string, number>;
}

/**
 * Manages non-repeating dialogue selection with:
 * - Separate rotation history per (character, stage, category) bucket
 * - Per-trial `usedInTrialIds` guard so NO template repeats within a single trial
 * - Weighted random pick among unseen alternatives before rotating oldest-used-first
 * - Deterministic execution when constructed with a numeric seed
 */
export class DialogueVariationManager {
  private readonly bucketHistory = new Map<string, string[]>();
  private readonly trialUsedIds = new Map<string, Set<string>>();
  private readonly maxGlobalTrialsTracked = 12;
  private readonly trialOrder: string[] = [];
  private seed?: number;
  private rng: () => number;

  constructor(seed?: number) {
    this.seed = seed;
    this.rng = seed !== undefined ? createSeededRandom(seed) : Math.random;
  }

  public setSeed(seed?: number): void {
    this.seed = seed;
    this.rng = seed !== undefined ? createSeededRandom(seed) : Math.random;
  }

  public resetSession(seed?: number): void {
    this.bucketHistory.clear();
    this.trialUsedIds.clear();
    this.trialOrder.length = 0;
    if (seed !== undefined) {
      this.setSeed(seed);
    } else if (this.seed !== undefined) {
      this.rng = createSeededRandom(this.seed);
    }
  }

  public resetTrial(trialId: string): void {
    this.trialUsedIds.delete(trialId);
  }

  public buildBucketKey(
    character: CharacterId,
    stage: DialogueStageKey,
    categoryKey?: string
  ): string {
    return `${character}::${stage}::${categoryKey ?? 'shared'}`;
  }

  public getHistorySnapshot(): VariationHistorySnapshot {
    const buckets: Record<string, string[]> = {};
    this.bucketHistory.forEach((list, key) => {
      buckets[key] = [...list];
    });
    const trialUsedCount: Record<string, number> = {};
    this.trialUsedIds.forEach((set, id) => {
      trialUsedCount[id] = set.size;
    });
    return { buckets, trialUsedCount };
  }

  private getOrCreateBucket(bucketKey: string): string[] {
    let list = this.bucketHistory.get(bucketKey);
    if (!list) {
      list = [];
      this.bucketHistory.set(bucketKey, list);
    }
    return list;
  }

  private getOrCreateTrialSet(trialId?: string): Set<string> | null {
    if (!trialId) return null;
    let set = this.trialUsedIds.get(trialId);
    if (!set) {
      set = new Set<string>();
      this.trialUsedIds.set(trialId, set);
      this.trialOrder.push(trialId);
      while (this.trialOrder.length > this.maxGlobalTrialsTracked) {
        const evicted = this.trialOrder.shift();
        if (evicted) this.trialUsedIds.delete(evicted);
      }
    }
    return set;
  }

  private pickWeighted(candidates: DialogueLineTemplate[]): DialogueLineTemplate {
    if (candidates.length === 1) return candidates[0];
    const totalWeight = candidates.reduce(
      (sum, item) => sum + Math.max(0.1, item.weight ?? 1),
      0
    );
    let roll = this.rng() * totalWeight;
    for (const candidate of candidates) {
      roll -= Math.max(0.1, candidate.weight ?? 1);
      if (roll <= 0) return candidate;
    }
    return candidates[candidates.length - 1];
  }

  public pick(params: PickTemplateParams): {
    template: DialogueLineTemplate;
    bucketKey: string;
  } {
    const {
      pool,
      character,
      stage,
      categoryKey,
      trialId,
      preferredKeyword,
      fallbackText,
      fallbackVoiceAssetId,
    } = params;
    const bucketKey = this.buildBucketKey(character, stage, categoryKey);

    if (pool.length === 0) {
      return {
        bucketKey,
        template: {
          id: `default-${character}-${stage}`,
          text: fallbackText ?? 'Order! এই আদালতে শুনানি চলছে!',
          emotion: 'neutral',
          voiceAssetId: fallbackVoiceAssetId ?? 'judge/entry_order_1',
        },
      };
    }

    const bucketList = this.getOrCreateBucket(bucketKey);
    const trialSet = this.getOrCreateTrialSet(trialId);

    let scoped = pool;
    if (preferredKeyword) {
      const kw = preferredKeyword.toLowerCase();
      const matched = pool.filter(
        (item) =>
          item.id.toLowerCase().includes(kw) ||
          item.text.toLowerCase().includes(kw)
      );
      const unseenMatched = matched.filter(
        (item) =>
          (!trialSet || !trialSet.has(item.id)) &&
          !bucketList.includes(item.id)
      );
      if (unseenMatched.length > 0) {
        scoped = unseenMatched;
      }
    }

    // Priority 1: never used in this trial AND never used in current bucket cycle
    let candidates = scoped.filter(
      (item) =>
        (!trialSet || !trialSet.has(item.id)) &&
        !bucketList.includes(item.id)
    );

    // Priority 2: if bucket cycle exhausted, clear bucket cycle but still forbid in-trial repeat
    if (candidates.length === 0) {
      const notInTrial = scoped.filter(
        (item) => !trialSet || !trialSet.has(item.id)
      );
      if (notInTrial.length > 0) {
        // Rotate oldest-used-first from this bucket to prevent immediate back-to-back repeats
        const lastUsedId = bucketList[bucketList.length - 1];
        const withoutImmediateRepeat =
          notInTrial.length > 1
            ? notInTrial.filter((item) => item.id !== lastUsedId)
            : notInTrial;
        // Pick the least recently used among eligible candidates
        const sortedByRecency = [...withoutImmediateRepeat].sort((a, b) => {
          const idxA = bucketList.indexOf(a.id);
          const idxB = bucketList.indexOf(b.id);
          return idxA - idxB;
        });
        const oldestIndex = bucketList.indexOf(sortedByRecency[0].id);
        candidates = sortedByRecency.filter(
          (item) => bucketList.indexOf(item.id) === oldestIndex
        );
      } else {
        // Last-resort fallback only if caller exhausted pool within one single trial
        const lastUsedId = bucketList[bucketList.length - 1];
        candidates =
          scoped.length > 1
            ? scoped.filter((item) => item.id !== lastUsedId)
            : scoped;
      }
    }

    const chosen = this.pickWeighted(candidates);

    // Record inside per-(character, stage, category) bucket without overwriting other buckets
    const existingIdx = bucketList.indexOf(chosen.id);
    if (existingIdx !== -1) {
      bucketList.splice(existingIdx, 1);
    }
    bucketList.push(chosen.id);

    // Trim bucket to pool size so rotation cycles cleanly across the entire pool
    while (bucketList.length > Math.max(pool.length, 1)) {
      bucketList.shift();
    }

    trialSet?.add(chosen.id);
    return { template: chosen, bucketKey };
  }
}

export const defaultVariationManager = new DialogueVariationManager();
