/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { PastelBackdrop } from './components/PastelBackdrop';
import { ConfettiBurst } from './components/ConfettiBurst';
import { UnlockScreen } from './components/UnlockScreen';
import { WorldScreen } from './components/WorldScreen';
import { musicBox } from './utils/musicBox';
import {
  parsePersistedState,
  PersistedSurpriseState,
  shouldAutostartFromSearch,
} from './utils/surpriseState';

const STORAGE_KEY = 'bubu_dudu_birthday_state_v1';

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return shouldAutostartFromSearch(window.location.search);
  });
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const [state, setState] = useState<PersistedSurpriseState>(() => {
    if (typeof window === 'undefined') {
      return parsePersistedState(null);
    }
    return parsePersistedState(window.localStorage.getItem(STORAGE_KEY));
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [state]);

  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  const triggerConfetti = () => {
    setConfettiActive(true);
    musicBox.playSparkle();
    window.setTimeout(() => {
      setConfettiActive(false);
    }, 1150);
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      musicBox.stop();
      setIsMusicPlaying(false);
    } else {
      const started = musicBox.start();
      setIsMusicPlaying(started);
    }
  };

  const handleUnlock = () => {
    triggerConfetti();
    setUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayEntrance = () => {
    setUnlocked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen relative text-[#3D2831]"
      data-state={unlocked ? 'world' : 'unlock'}
    >
      <PastelBackdrop variant={unlocked ? 'world' : 'welcome'} />
      <ConfettiBurst active={confettiActive} />

      {!unlocked ? (
        <div key="screen-unlock" className="animate-fade-in">
          <UnlockScreen
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
            onUnlock={handleUnlock}
          />
        </div>
      ) : (
        <div key="screen-world" className="animate-fade-in">
          <WorldScreen
            state={state}
            onUpdateState={setState}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
            onReplayEntrance={handleReplayEntrance}
            onTriggerConfetti={triggerConfetti}
          />
        </div>
      )}
    </div>
  );
}
