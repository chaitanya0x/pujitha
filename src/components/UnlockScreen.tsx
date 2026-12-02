import React, { useState } from 'react';
import { Heart, LockKeyholeOpen, Volume2, VolumeX } from 'lucide-react';
import { BubuCharacter, BunnyCharacter, DuduCharacter } from './CartoonCharacters';
import { CHARACTER_QUIPS } from '../data/storyContent';

interface UnlockScreenProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onUnlock: () => void;
}

export function UnlockScreen({
  isMusicPlaying,
  onToggleMusic,
  onUnlock,
}: UnlockScreenProps) {
  const [bubuTapCount, setBubuTapCount] = useState(0);
  const [duduTapCount, setDuduTapCount] = useState(0);
  const [bunnyTapCount, setBunnyTapCount] = useState(0);
  const [activeBubble, setActiveBubble] = useState<{
    who: 'bubu' | 'dudu' | 'bunny';
    text: string;
  } | null>(null);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleCharacterTap = (who: 'bubu' | 'dudu' | 'bunny') => {
    if (who === 'bubu') {
      const next = bubuTapCount + 1;
      setBubuTapCount(next);
      setActiveBubble({
        who: 'bubu',
        text: CHARACTER_QUIPS.bubu[(next - 1) % CHARACTER_QUIPS.bubu.length],
      });
    } else if (who === 'dudu') {
      const next = duduTapCount + 1;
      setDuduTapCount(next);
      setActiveBubble({
        who: 'dudu',
        text: CHARACTER_QUIPS.dudu[(next - 1) % CHARACTER_QUIPS.dudu.length],
      });
    } else {
      const next = bunnyTapCount + 1;
      setBunnyTapCount(next);
      setActiveBubble({
        who: 'bunny',
        text: CHARACTER_QUIPS.bunny[(next - 1) % CHARACTER_QUIPS.bunny.length],
      });
    }
  };

  const handleUnlockClick = () => {
    if (isUnlocking) return;
    setIsUnlocking(true);
    window.setTimeout(() => {
      onUnlock();
    }, 650);
  };

  return (
    <main
      className="relative z-10 min-h-screen flex flex-col justify-between px-4 sm:px-8 py-6 max-w-5xl mx-auto"
      data-screen="unlock"
    >
      {/* Top quiet utility row */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm font-medium text-[#7A5C68]">
          Birthday Edition · Made for Bubu
        </p>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={isMusicPlaying}
          aria-label={isMusicPlaying ? 'Mute background music' : 'Play background music'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 border border-[#EED9E2] text-xs sm:text-sm font-medium text-[#4D343E] shadow-xs hover:bg-[#FFF0F6] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D14373]"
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

      {/* Main focal welcome stage */}
      <section className="my-auto py-8 flex flex-col items-center text-center">
        <div className="max-w-2xl mx-auto animate-fade-in">
          <p className="text-sm font-medium text-[#B8436D] tracking-wide mb-3">
            A Special Digital Love Letter
          </p>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#3D2831] tracking-tight leading-[1.1] [text-wrap:balance]">
            BUBU × DUDU
          </h1>
          <p className="font-display italic text-xl sm:text-2xl text-[#6E4958] mt-2 [text-wrap:balance]">
            A Little World Made Just for You
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#6D525D] max-w-md mx-auto leading-relaxed">
            Tap our little bears to say hello, then unlock the heart seal to step inside your
            birthday surprise.
          </p>
        </div>

        {/* Interactive cartoon characters & central heart seal */}
        <div className="relative mt-8 sm:mt-10 w-full max-w-2xl">
          {/* Speech bubble feedback */}
          <div className="min-h-11 flex items-center justify-center mb-2">
            {activeBubble ? (
              <div
                key={`${activeBubble.who}-${activeBubble.text}`}
                className="px-4 py-2 rounded-2xl bg-white border border-[#ECCBD8] shadow-sm text-sm font-medium text-[#4D343E] animate-fade-in"
                role="status"
              >
                {activeBubble.text}
              </div>
            ) : (
              <p className="text-xs text-[#8A6A76]">
                Tip: Tap Bubu, Dudu, or the little bunny!
              </p>
            )}
          </div>

          <div className="bg-white/95 border border-[#F0DCE5] rounded-3xl px-3 sm:px-8 py-7 sm:py-9 shadow-[0_14px_40px_rgba(199,138,166,0.12)]">
            <div className="flex items-end justify-center gap-1.5 sm:gap-6">
              {/* Bubu interactive button */}
              <button
                type="button"
                onClick={() => handleCharacterTap('bubu')}
                aria-label="Say hello to Bubu"
                className="group relative flex flex-col items-center cursor-pointer transition-transform duration-150 hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D14373] rounded-2xl p-1"
              >
                <div className="animate-float-slow">
                  <BubuCharacter
                    className="w-22 h-22 sm:w-36 sm:h-36"
                    partyHat
                    blushBoost={activeBubble?.who === 'bubu'}
                    mood={isUnlocking ? 'celebrate' : 'happy'}
                  />
                </div>
                <span className="mt-1 text-xs font-semibold text-[#6E4958]">Bubu</span>
              </button>

              {/* Center Heart Seal */}
              <div className="flex flex-col items-center self-center px-0.5 sm:px-3">
                <button
                  type="button"
                  onClick={handleUnlockClick}
                  aria-label="Unlock the heart seal to enter your birthday world"
                  className={`w-13 h-13 sm:w-20 sm:h-20 rounded-full bg-[#FFE4EE] border-2 border-[#F49AB9] flex items-center justify-center shadow-sm hover:bg-[#FFD4E5] hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D14373] ${
                    isUnlocking ? 'scale-110' : ''
                  }`}
                >
                  <Heart
                    className="w-6 h-6 sm:w-9 sm:h-9 text-[#D14373] fill-[#EC598A]"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Dudu interactive button */}
              <button
                type="button"
                onClick={() => handleCharacterTap('dudu')}
                aria-label="Say hello to Dudu"
                className="group relative flex flex-col items-center cursor-pointer transition-transform duration-150 hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D14373] rounded-2xl p-1"
              >
                <div className="animate-float-slow" style={{ animationDelay: '0.6s' }}>
                  <DuduCharacter
                    className="w-22 h-22 sm:w-36 sm:h-36"
                    holdingHeart
                    blushBoost={activeBubble?.who === 'dudu'}
                    mood={isUnlocking ? 'celebrate' : 'happy'}
                  />
                </div>
                <span className="mt-1 text-xs font-semibold text-[#6E4958]">Dudu</span>
              </button>

              {/* Little Bunny companion */}
              <button
                type="button"
                onClick={() => handleCharacterTap('bunny')}
                aria-label="Say hello to Little Bunny"
                className="flex flex-col items-center cursor-pointer transition-transform duration-150 hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D14373] rounded-2xl p-1"
              >
                <div className="animate-float-drift">
                  <BunnyCharacter
                    className="w-14 h-16 sm:w-20 sm:h-24"
                    blushBoost={activeBubble?.who === 'bunny'}
                  />
                </div>
                <span className="mt-1 text-xs font-medium text-[#7A5C68]">Bunny</span>
              </button>
            </div>

            {/* Single unmistakable Primary CTA */}
            <div className="mt-7 flex flex-col items-center">
              <button
                type="button"
                onClick={handleUnlockClick}
                disabled={isUnlocking}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D14373] hover:bg-[#BC3664] active:scale-[0.98] text-white text-sm sm:text-base font-semibold shadow-[0_8px_22px_rgba(209,67,115,0.28)] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3D2831]"
              >
                <LockKeyholeOpen className="w-4 h-4" aria-hidden="true" />
                <span>{isUnlocking ? 'Opening Your World…' : 'Open Our Little World'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet footer */}
      <footer className="text-center text-xs text-[#8A6A76] pb-2">
        Happy Birthday · Crafted with all my love
      </footer>
    </main>
  );
}
