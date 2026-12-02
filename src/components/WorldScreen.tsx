import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  Gift,
  Heart,
  MailOpen,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BIRTHDAY_COUPONS,
  LOVE_LETTER,
  LOVE_NOTES,
  STORY_CHAPTERS,
} from '../data/storyContent';
import {
  BirthdayCakeSvg,
  BubuCharacter,
  BunnyCharacter,
  CoupleHugScene,
  DuduCharacter,
} from './CartoonCharacters';
import {
  clampChapterIndex,
  drawNextNoteIndex,
  getHugMilestoneMessage,
  markNoteAsRead,
  PersistedSurpriseState,
  redeemCoupon,
} from '../utils/surpriseState';

interface WorldScreenProps {
  state: PersistedSurpriseState;
  onUpdateState: (updater: (prev: PersistedSurpriseState) => PersistedSurpriseState) => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onReplayEntrance: () => void;
  onTriggerConfetti: () => void;
}

export function WorldScreen({
  state,
  onUpdateState,
  isMusicPlaying,
  onToggleMusic,
  onReplayEntrance,
  onTriggerConfetti,
}: WorldScreenProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [activeNoteIndex, setActiveNoteIndex] = useState<number | null>(
    state.readNoteIds.length > 0
      ? Math.max(
          0,
          LOVE_NOTES.findIndex((n) => n.id === state.readNoteIds[state.readNoteIds.length - 1]),
        )
      : null,
  );
  const [hugPulse, setHugPulse] = useState(false);

  const currentChapter = STORY_CHAPTERS[clampChapterIndex(chapterIndex, STORY_CHAPTERS.length)];
  const activeNote = activeNoteIndex !== null ? LOVE_NOTES[activeNoteIndex] : null;

  const handleToggleLetter = () => {
    onUpdateState((prev) => ({
      ...prev,
      letterOpened: !prev.letterOpened,
    }));
  };

  const handleSendHug = () => {
    setHugPulse(true);
    window.setTimeout(() => setHugPulse(false), 450);
    onUpdateState((prev) => ({
      ...prev,
      hugsSent: prev.hugsSent + 1,
    }));
  };

  const handleDrawNote = () => {
    const allIds = LOVE_NOTES.map((n) => n.id);
    const nextIdx = drawNextNoteIndex(activeNoteIndex, state.readNoteIds, allIds);
    const chosenId = LOVE_NOTES[nextIdx].id;
    setActiveNoteIndex(nextIdx);
    onUpdateState((prev) => ({
      ...prev,
      readNoteIds: markNoteAsRead(prev.readNoteIds, chosenId),
    }));
  };

  const handleToggleCandles = () => {
    const blowingOut = !state.candlesBlown;
    if (blowingOut) {
      onTriggerConfetti();
    }
    onUpdateState((prev) => ({
      ...prev,
      candlesBlown: blowingOut,
    }));
  };

  const handleRedeemCoupon = (couponId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      redeemedCouponIds: redeemCoupon(prev.redeemedCouponIds, couponId),
    }));
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col" data-screen="world">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FFFDF8]/95 border-b border-[#F1DCE5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand wordmark */}
          <a
            href="#love-letter"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#3D2831] whitespace-nowrap shrink-0"
          >
            Bubu × Dudu
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Birthday story sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#6D525D]"
          >
            <a
              href="#love-letter"
              className="hover:text-[#D14373] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Love Letter
            </a>
            <a
              href="#our-story"
              className="hover:text-[#D14373] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Our Story
            </a>
            <a
              href="#love-jar"
              className="hover:text-[#D14373] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Love Jar
            </a>
            <a
              href="#birthday-wish"
              className="hover:text-[#D14373] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Birthday Wish
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={isMusicPlaying}
              aria-label={isMusicPlaying ? 'Mute background music' : 'Play background music'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFEAF2] hover:bg-[#FFDCE9] border border-[#F2C7D8] text-xs sm:text-sm font-medium text-[#4D343E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D14373]"
            >
              {isMusicPlaying ? (
                <>
                  <Volume2 className="w-4 h-4 text-[#D14373]" aria-hidden="true" />
                  <span>Music On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-[#7A5C68]" aria-hidden="true" />
                  <span>Play Music</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-20 sm:space-y-24">
        {/* SECTION 1: HERO & DIGITAL LOVE LETTER */}
        <section id="love-letter" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left column: Dedication + Interactive Bear Hug */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#F0DCE5] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_rgba(199,138,166,0.08)]">
              <div>
                <p className="text-xs sm:text-sm font-medium text-[#B8436D] mb-3">
                  Your Birthday Keepsake · Forever Yours
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#3D2831] tracking-tight leading-[1.12] [text-wrap:balance]">
                  Happy Birthday, My Sweetest Bubu
                </h1>
                <p className="mt-4 text-sm sm:text-base text-[#6D525D] leading-relaxed">
                  Welcome inside our little pastel world. Read your letter, explore our favorite
                  chapters, draw love notes from the jar, and blow out your birthday candles.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#F2E3EA] flex flex-col items-center text-center">
                <div
                  className={`transition-transform duration-300 ${
                    hugPulse ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <CoupleHugScene className="w-52 h-36 sm:w-60 sm:h-40" />
                </div>

                <button
                  type="button"
                  onClick={handleSendHug}
                  className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D14373] hover:bg-[#BC3664] active:scale-[0.98] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2831]"
                >
                  <Heart className="w-4 h-4 fill-white" aria-hidden="true" />
                  <span>Send a Bear Hug</span>
                </button>
                <p className="mt-2.5 text-xs sm:text-sm font-medium text-[#6E4958] tabular-nums" role="status">
                  {getHugMilestoneMessage(state.hugsSent)}
                </p>
              </div>
            </div>

            {/* Right column: Tactile Unfolding Love Letter */}
            <div className="lg:col-span-7 flex flex-col justify-center bg-[#FFF9FB] border border-[#F0DCE5] rounded-3xl p-6 sm:p-10 shadow-[0_12px_32px_rgba(199,138,166,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F2E3EA]">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3D2831]">
                    A Letter from Dudu
                  </h2>
                  <p className="text-xs sm:text-sm text-[#7A5C68] mt-1">{LOVE_LETTER.dateLine}</p>
                </div>

                <button
                  type="button"
                  onClick={handleToggleLetter}
                  aria-expanded={state.letterOpened}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EBCAD8] text-xs sm:text-sm font-semibold text-[#B8436D] hover:bg-[#FFF0F6] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D14373]"
                >
                  <MailOpen className="w-4 h-4" aria-hidden="true" />
                  <span>{state.letterOpened ? 'Fold Letter' : 'Open Love Letter'}</span>
                </button>
              </div>

              {!state.letterOpened ? (
                <div
                  key="envelope-closed"
                  className="flex-1 py-10 sm:py-14 flex flex-col items-center justify-center text-center animate-fade-in"
                >
                  <button
                    type="button"
                    onClick={handleToggleLetter}
                    aria-label="Break the heart seal and open Dudu's love letter"
                    className="w-20 h-20 rounded-full bg-[#FFE0EC] border-2 border-[#E88BAE] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D14373]"
                  >
                    <Heart className="w-8 h-8 text-[#D14373] fill-[#EC598A]" aria-hidden="true" />
                  </button>
                  <p className="font-display text-2xl text-[#3D2831] mt-6">
                    Sealed with Love for Bubu
                  </p>
                  <p className="text-sm text-[#6D525D] mt-2 max-w-sm leading-relaxed">
                    Tap the heart seal or “Open Love Letter” above to unfold Dudu’s birthday letter.
                  </p>
                </div>
              ) : (
                <article
                  key="envelope-opened"
                  className="pt-6 space-y-4 text-[#4A343D] leading-[1.75] text-base animate-fade-in"
                >
                  <p className="font-display italic text-xl text-[#B8436D]">
                    {LOVE_LETTER.greeting}
                  </p>
                  {LOVE_LETTER.paragraphs.map((para, idx) => (
                    <p key={idx} className="max-w-[68ch]">
                      {para}
                    </p>
                  ))}
                  <div className="pt-4">
                    <p className="text-sm text-[#7A5C68]">{LOVE_LETTER.closing}</p>
                    <p className="font-display text-xl font-semibold text-[#3D2831] mt-0.5">
                      {LOVE_LETTER.signature}
                    </p>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 2: OUR LITTLE STORY (INTERACTIVE CHAPTERS) */}
        <section id="our-story" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#B8436D] mb-1.5">
                Storybook Memories · 4 Chapters
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2831] tracking-tight">
                Our Little Story Together
              </h2>
            </div>

            {/* Interactive chapter tabs */}
            <div
              role="tablist"
              aria-label="Story chapters"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#F0DCE5]"
            >
              {STORY_CHAPTERS.map((chap, idx) => {
                const selected = idx === chapterIndex;
                const shortLabels = ['01. First Hello', '02. Late Night', '03. Adventures', '04. Forever'];
                return (
                  <button
                    key={chap.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setChapterIndex(idx)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D14373] ${
                      selected
                        ? 'bg-[#FFE5EF] text-[#9E2B54] font-semibold'
                        : 'text-[#6D525D] hover:text-[#3D2831] hover:bg-[#FFF5F9]'
                    }`}
                  >
                    {shortLabels[idx] ?? `${chap.number}. ${chap.title}`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-[#F0DCE5] rounded-3xl p-6 sm:p-10 shadow-[0_12px_32px_rgba(199,138,166,0.08)]">
            <div
              key={currentChapter.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-fade-in"
            >
              {/* Illustrated vignette panel */}
              <div className="md:col-span-5 rounded-2xl bg-gradient-to-br from-[#FFEBF2] via-[#F2EEFF] to-[#E8F3FF] p-6 flex flex-col items-center justify-center min-h-60 border border-[#F0DCE5]">
                {currentChapter.sceneMood === 'hello' && (
                  <div className="flex items-end gap-3">
                    <BubuCharacter className="w-28 h-28" blushBoost />
                    <DuduCharacter className="w-28 h-28" holdingHeart />
                  </div>
                )}
                {currentChapter.sceneMood === 'latenight' && (
                  <div className="flex flex-col items-center">
                    <div className="flex items-end gap-2">
                      <DuduCharacter className="w-24 h-24" holdingHeart />
                      <BunnyCharacter className="w-16 h-20" blushBoost />
                      <BubuCharacter className="w-24 h-24" />
                    </div>
                  </div>
                )}
                {currentChapter.sceneMood === 'adventure' && (
                  <div className="flex items-end gap-3">
                    <BubuCharacter className="w-28 h-28" mood="celebrate" />
                    <BunnyCharacter className="w-16 h-20" />
                    <DuduCharacter className="w-28 h-28" mood="celebrate" holdingHeart />
                  </div>
                )}
                {currentChapter.sceneMood === 'forever' && (
                  <CoupleHugScene className="w-60 h-40" />
                )}
                <p className="mt-3 text-xs font-medium text-[#7A5C68] text-center">
                  {currentChapter.dateLabel}
                </p>
              </div>

              {/* Story copy */}
              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-[#B8436D]">
                    {currentChapter.subtitle}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3D2831] mt-1">
                    {currentChapter.number}. {currentChapter.title}
                  </h3>
                  <p className="mt-4 text-base text-[#4A343D] leading-relaxed max-w-[65ch]">
                    {currentChapter.body}
                  </p>
                  <p className="mt-4 text-sm italic text-[#7A5C68] pt-3 border-t border-[#F4E6EC]">
                    {currentChapter.duduNote}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setChapterIndex((i) => clampChapterIndex(i - 1, STORY_CHAPTERS.length))}
                    disabled={chapterIndex === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EBD6DF] text-xs sm:text-sm font-medium text-[#4D343E] hover:bg-[#FFF3F7] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <span className="text-xs font-medium text-[#7A5C68] tabular-nums">
                    {chapterIndex + 1} / {STORY_CHAPTERS.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => setChapterIndex((i) => clampChapterIndex(i + 1, STORY_CHAPTERS.length))}
                    disabled={chapterIndex === STORY_CHAPTERS.length - 1}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EBD6DF] text-xs sm:text-sm font-medium text-[#4D343E] hover:bg-[#FFF3F7] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Next Chapter</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: JAR OF LITTLE REASONS */}
        <section id="love-jar" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-br from-[#FFF4F8] via-[#FFFFFF] to-[#F1F6FF] border border-[#F0DCE5] rounded-3xl p-6 sm:p-10 shadow-[0_12px_32px_rgba(199,138,166,0.08)]">
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              {/* Cute SVG Glass Jar of Pastel Hearts */}
              <svg
                viewBox="0 0 180 200"
                className="w-40 h-44 sm:w-44 sm:h-48 animate-float-slow"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="56"
                  y="18"
                  width="68"
                  height="16"
                  rx="6"
                  fill="#F7C7D9"
                  stroke="#4D343E"
                  strokeWidth="3"
                />
                <path
                  d="M54 34 H126 L138 56 V164 C138 176 128 184 116 184 H64 C52 184 42 176 42 164 V56 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.82"
                  stroke="#4D343E"
                  strokeWidth="3.2"
                />
                {/* Tiny hearts tucked inside the jar */}
                <path
                  d="M72 146 C72 140, 62 138, 62 145 C62 151, 72 157, 72 157 C72 157, 82 151, 82 145 C82 138, 72 140, 72 146 Z"
                  fill="#F7A1C4"
                />
                <path
                  d="M108 150 C108 144, 98 142, 98 149 C98 155, 108 161, 108 161 C108 161, 118 155, 118 149 C118 142, 108 144, 108 150 Z"
                  fill="#B4D2FF"
                />
                <path
                  d="M90 122 C90 116, 80 114, 80 121 C80 127, 90 133, 90 133 C90 133, 100 127, 100 121 C100 114, 90 116, 90 122 Z"
                  fill="#D6C4FF"
                />
                <path
                  d="M68 106 C68 100, 58 98, 58 105 C58 111, 68 117, 68 117 C68 117, 78 111, 78 105 C78 98, 68 100, 68 106 Z"
                  fill="#FCE08B"
                />
                <path
                  d="M112 110 C112 104, 102 102, 102 109 C102 115, 112 121, 112 121 C112 121, 122 115, 122 109 C122 102, 112 104, 112 110 Z"
                  fill="#F48FB1"
                />
              </svg>

              <button
                type="button"
                onClick={handleDrawNote}
                className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D14373] hover:bg-[#BC3664] active:scale-[0.98] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2831]"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{activeNote ? 'Draw Another Note' : 'Draw a Love Note'}</span>
              </button>
              <p className="mt-2.5 text-xs text-[#7A5C68] tabular-nums">
                {state.readNoteIds.length} of {LOVE_NOTES.length} notes discovered
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-medium text-[#B8436D] mb-2">
                Jar of Little Reasons
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2831] tracking-tight">
                Reasons I Adore You
              </h2>

              <div className="mt-6 min-h-40 flex items-center">
                {activeNote ? (
                  <div
                    key={activeNote.id}
                    className="w-full rounded-2xl bg-white border border-[#EED7E1] p-6 sm:p-7 shadow-xs animate-fade-in"
                  >
                    <p className="text-xs font-medium text-[#B8436D]">
                      {activeNote.category} · Note #{activeNoteIndex! + 1}
                    </p>
                    <p className="font-display text-xl sm:text-2xl text-[#3D2831] mt-2 leading-snug">
                      “{activeNote.message}”
                    </p>
                  </div>
                ) : (
                  <div className="w-full rounded-2xl bg-white/75 border border-dashed border-[#E4C9D6] p-6 sm:p-7 text-[#6D525D]">
                    <p className="text-sm sm:text-base">
                      Tap <strong>Draw a Love Note</strong> to pull a little folded paper heart
                      out of the jar and read one of the things Dudu adores about you.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: BIRTHDAY CAKE & MAKE A WISH */}
        <section id="birthday-wish" className="scroll-mt-24">
          <div className="bg-white border border-[#F0DCE5] rounded-3xl p-6 sm:p-10 text-center shadow-[0_12px_32px_rgba(199,138,166,0.08)]">
            <p className="text-xs sm:text-sm font-medium text-[#B8436D]">
              Birthday Celebration · Make a Wish
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2831] tracking-tight mt-1.5">
              Time to Blow Out Your Candles
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6D525D] max-w-lg mx-auto">
              Close your eyes for a second, think of your sweetest wish for the year ahead, and tap
              the button below.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              <div className="hidden sm:block">
                <BubuCharacter
                  className="w-32 h-32"
                  partyHat
                  blushBoost={state.candlesBlown}
                  mood={state.candlesBlown ? 'celebrate' : 'happy'}
                />
              </div>

              <div className="flex flex-col items-center">
                <BirthdayCakeSvg candlesLit={!state.candlesBlown} className="w-52 h-48 sm:w-56 sm:h-52" />
              </div>

              <div className="hidden sm:block">
                <DuduCharacter
                  className="w-32 h-32"
                  partyHat
                  holdingHeart
                  blushBoost={state.candlesBlown}
                  mood={state.candlesBlown ? 'celebrate' : 'happy'}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={handleToggleCandles}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D14373] hover:bg-[#BC3664] active:scale-[0.98] text-white text-sm sm:text-base font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2831]"
              >
                {state.candlesBlown ? (
                  <>
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Relight Candles</span>
                  </>
                ) : (
                  <>
                    <Flame className="w-4 h-4" aria-hidden="true" />
                    <span>Blow Out the Candles</span>
                  </>
                )}
              </button>

              {state.candlesBlown && (
                <div
                  role="status"
                  className="max-w-lg rounded-2xl bg-[#FFF3F7] border border-[#F0C8D9] px-6 py-4 text-[#4D343E] animate-fade-in"
                >
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#B8436D]">
                    Happy Birthday, Bubu!
                  </p>
                  <p className="text-sm mt-1">
                    May every quiet dream in your heart bloom brightly this year—and may I get to
                    celebrate every single one right beside you.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 5: BIRTHDAY COUPONS */}
        <section id="coupons" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#B8436D] mb-1">
                From Dudu to Bubu · {state.redeemedCouponIds.length} of {BIRTHDAY_COUPONS.length}{' '}
                redeemed
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2831] tracking-tight">
                Your Birthday Love Coupons
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {BIRTHDAY_COUPONS.map((coupon) => {
              const redeemed = state.redeemedCouponIds.includes(coupon.id);
              return (
                <div
                  key={coupon.id}
                  className={`rounded-3xl p-6 border transition-colors flex flex-col justify-between gap-5 ${
                    redeemed
                      ? 'bg-[#FFF5F9] border-[#ECC5D5]'
                      : 'bg-white/85 border-[#F0DCE5] shadow-[0_8px_24px_rgba(199,138,166,0.06)]'
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#7A5C68]">{coupon.validity}</p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#3D2831] mt-1.5">
                      {coupon.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#6D525D] leading-relaxed">{coupon.detail}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#F4E6EC]">
                    <span className="text-xs font-medium text-[#7A5C68]">
                      {redeemed ? 'Saved in your keepsake' : 'Ready whenever you are'}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleRedeemCoupon(coupon.id)}
                      disabled={redeemed}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D14373] ${
                        redeemed
                          ? 'bg-[#FFE2EE] text-[#9E2B54] cursor-default'
                          : 'bg-[#3D2831] hover:bg-[#583B47] text-white cursor-pointer'
                      }`}
                    >
                      {redeemed ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Redeemed</span>
                        </>
                      ) : (
                        <>
                          <Gift className="w-4 h-4" aria-hidden="true" />
                          <span>Redeem Coupon</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#F1DCE5] bg-[#FFFDF8]/80 py-8 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#7A5C68]">
          <p>BUBU × DUDU · Made with all my love for your birthday</p>
          <button
            type="button"
            onClick={onReplayEntrance}
            className="inline-flex items-center gap-1.5 font-medium text-[#B8436D] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay Welcome Screen</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
