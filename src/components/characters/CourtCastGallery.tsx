import React, { useState } from 'react';
import { COURT_CHARACTER_LIST } from '../../characters/characterRegistry';
import {
  CharacterExpression,
  CharacterId,
} from '../../characters/characterTypes';
import { usePuppetAnimationController } from '../../characters/usePuppetAnimationController';
import { soundFX } from '../../engine/soundEffects';
import { CharacterPortrait } from './CharacterPortrait';

const DEFAULT_EXPRESSIONS: Record<CharacterId, CharacterExpression> = {
  judge: 'neutral',
  announcer: 'neutral',
  bailiff: 'neutral',
  defendant: 'neutral',
};

const SAMPLE_LINES: Record<CharacterId, Record<string, string>> = {
  judge: {
    neutral: 'Order! Order! এই আদালতে চুপচাপ বসে নিজের everyday অপরাধ বলুন!',
    angry: 'Preposterous! Bailiff, আসামির পাশবালিশটা এখনই arrest করো!',
    shocked: 'দুপুর বারোটা অবধি ঘুম?! এ তো Time Theft under Section 420-B!',
    amused: 'বাহ, অজুহাতটা বেশ poetic—কিন্তু আইনের চোখে একদম illegal!',
    suspicious: 'আমার চশমা বলছে এই excuse-টার পেছনে বড় গণ্ডগোল আছে…',
    facepalm: 'শুনতে শুনতে আমার নিজেরই মাথা ধরে গেল! এই logic চলবে না!',
  },
  announcer: {
    neutral: 'সাবধান! রাজদরবারের scroll খোলা হয়েছে, মামলা শুরু হতে চলেছে!',
    announcing: 'Presenting today’s most extraordinary criminal—এক সাধারণ কাজ, অসাধারণ নাটক!',
    excited: 'হুড়মুড় করে লিখে রাখুন! আজকের defence শুনে আদালত তোলপাড়!',
    shocked: 'Stop the tramways! আসামি সত্যি সত্যি এমন কথা স্বীকার করল?!',
  },
  bailiff: {
    neutral: 'হুজুর, আমি রাজদরবারের গেটে একদম straight দাঁড়িয়ে পাহারা দিচ্ছি!',
    confused: 'কিন্তু মহারাজ, alarm clock-টাকে কি সত্যি witness হিসেবে ডাকব?',
    nervous: 'বাপ রে, Justice Hojoborolo-র গোঁফ কাঁপছে… এখনই কিছু একটা হবে!',
    alert: 'Order! Witness Dock-এ সোজা হয়ে দাঁড়ান, মহারাজ তাকিয়ে আছেন!',
  },
  defendant: {
    neutral: 'Your Honour, আমি কিন্তু তেমন কিছু করিনি—জাস্ট একটা small habit!',
    nervous: 'সর্বনাশ! সবাই ম্যাগনিফাইং গ্লাস নিয়ে আমার দিকে তাকিয়ে আছে কেন?',
    pleading: 'হুজুর, আমি নির্দোষ! বিছানাটা সত্যি আমাকে ছাড়তেই চাইছিল না!',
    shocked: 'Fridge পাঁচবার খোলার জন্য এত বড় Certificate of Guilt?!',
    overconfident: 'দেখুন Your Honour, আমার philosophical logic শুনে সবাই কেমন চুপ!',
  },
};

export const CourtCastGallery: React.FC = () => {
  const [selectedExpressions, setSelectedExpressions] =
    useState<Record<CharacterId, CharacterExpression>>(DEFAULT_EXPRESSIONS);
  const { rigMap, setCharacterAnimation, isPaused } =
    usePuppetAnimationController();

  const handleExpressionChange = (
    id: CharacterId,
    expr: CharacterExpression
  ) => {
    soundFX.playClick();
    setSelectedExpressions((prev) => ({ ...prev, [id]: expr }));
    setCharacterAnimation(id, expr);
  };

  return (
    <section
      aria-labelledby="court-cast-heading"
      className="mt-10 rounded-2xl bg-[#24130e] border border-[#d4a853]/30 p-6 sm:p-8 shadow-xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d4a853]/20">
        <div>
          <p className="text-xs font-semibold text-[#d4a853]">
            Dramatis Personae · Royal Bengali Storybook Cast
          </p>
          <h2
            id="court-cast-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#f6efe0] mt-1 text-balance"
          >
            Meet the Courtroom Ensemble
          </h2>
          <p className="text-sm text-[#cbbba0] mt-1 max-w-2xl">
            Four permanent puppet performers preside over every absurdity. Preview each character’s courtroom expressions before taking your place at the dock.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6 items-stretch">
        {COURT_CHARACTER_LIST.map((character) => {
          const activeExpr = selectedExpressions[character.id];
          const sampleDialogue =
            SAMPLE_LINES[character.id]?.[activeExpr] ??
            character.expressions[activeExpr]?.postureHint;

          return (
            <article
              key={character.id}
              className="rounded-xl bg-[#1a0d09]/90 border border-[#d4a853]/25 p-5 flex flex-col justify-between"
            >
              <CharacterPortrait
                characterId={character.id}
                expression={activeExpr}
                dialogue={sampleDialogue}
                size="md"
                showPersonality
                allowExpressionSwitch
                rigState={rigMap[character.id]}
                isRigPaused={isPaused}
                onExpressionChange={(expr) =>
                  handleExpressionChange(character.id, expr)
                }
              />
            </article>
          );
        })}
      </div>
    </section>
  );
};
