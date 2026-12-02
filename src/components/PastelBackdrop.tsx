import React from 'react';
import { ButterflySvg, CloudSvg, FlowerClusterSvg } from './CartoonCharacters';

const FLOATING_HEARTS = [
  { left: '7%', top: '18%', size: 'w-5 h-5', delay: '0s', color: '#F59BB8' },
  { left: '88%', top: '16%', size: 'w-6 h-6', delay: '1.1s', color: '#E88BAE' },
  { left: '14%', top: '68%', size: 'w-4 h-4', delay: '2.2s', color: '#C6B4FC' },
  { left: '83%', top: '64%', size: 'w-5 h-5', delay: '0.7s', color: '#9CC6FA' },
  { left: '50%', top: '11%', size: 'w-4 h-4', delay: '1.6s', color: '#F59BB8' },
];

const TWINKLE_STARS = [
  { left: '19%', top: '13%', size: 'w-4 h-4', delay: '0.3s' },
  { left: '75%', top: '12%', size: 'w-5 h-5', delay: '1.2s' },
  { left: '28%', top: '34%', size: 'w-3.5 h-3.5', delay: '2.0s' },
  { left: '70%', top: '38%', size: 'w-4 h-4', delay: '0.8s' },
  { left: '91%', top: '42%', size: 'w-3.5 h-3.5', delay: '1.5s' },
  { left: '9%', top: '46%', size: 'w-4 h-4', delay: '2.4s' },
];

export function PastelBackdrop({ variant = 'welcome' }: { variant?: 'welcome' | 'world' }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* Soft pastel sky wash: pink, baby blue, lavender, and cream */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === 'welcome'
              ? 'radial-gradient(circle at 18% 18%, #FFE5F0 0%, transparent 46%), radial-gradient(circle at 84% 22%, #E3F0FF 0%, transparent 45%), radial-gradient(circle at 52% 80%, #EFE8FF 0%, transparent 50%), #FFFDF8'
              : 'radial-gradient(circle at 12% 14%, #FFE9F2 0%, transparent 42%), radial-gradient(circle at 88% 18%, #E6F1FF 0%, transparent 42%), radial-gradient(circle at 50% 60%, #F4EEFF 0%, transparent 52%), #FFFDF8',
        }}
      />

      {/* Drifting pastel clouds */}
      <div className="absolute top-8 left-[4%] animate-cloud-drift opacity-90">
        <CloudSvg className="w-28 sm:w-36 h-auto" />
      </div>
      <div
        className="absolute top-14 right-[6%] animate-cloud-drift opacity-85"
        style={{ animationDelay: '2.5s' }}
      >
        <CloudSvg className="w-24 sm:w-32 h-auto" />
      </div>
      <div
        className="hidden md:block absolute top-40 left-[16%] animate-cloud-drift opacity-65"
        style={{ animationDelay: '4.5s' }}
      >
        <CloudSvg className="w-24 h-auto" />
      </div>

      {/* Tiny twinkling stars */}
      {TWINKLE_STARS.map((star, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className={`absolute ${star.size} animate-twinkle`}
          style={{ left: star.left, top: star.top, animationDelay: star.delay }}
          fill="#F5C469"
        >
          <path d="M12 1.5 L14.6 9.4 L22.5 12 L14.6 14.6 L12 22.5 L9.4 14.6 L1.5 12 L9.4 9.4 Z" />
        </svg>
      ))}

      {/* Floating hearts */}
      {FLOATING_HEARTS.map((heart, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className={`absolute ${heart.size} animate-float-drift opacity-75`}
          style={{ left: heart.left, top: heart.top, animationDelay: heart.delay }}
          fill={heart.color}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}

      {/* Fluttering butterflies */}
      <div className="absolute top-[24%] left-[10%] sm:left-[14%] animate-butterfly">
        <ButterflySvg className="w-9 h-9 sm:w-11 sm:h-11" color="#F7B3CF" accent="#CBE1FF" />
      </div>
      <div
        className="absolute top-[28%] right-[9%] sm:right-[13%] animate-butterfly"
        style={{ animationDelay: '2.2s' }}
      >
        <ButterflySvg className="w-8 h-8 sm:w-10 sm:h-10" color="#D6C4FF" accent="#FFD9E8" />
      </div>

      {/* Swaying meadow flowers along bottom edge */}
      <div className="absolute bottom-0 left-2 sm:left-8 opacity-90">
        <FlowerClusterSvg className="w-20 h-16 sm:w-28 sm:h-20" />
      </div>
      <div className="absolute bottom-0 right-2 sm:right-8 opacity-90">
        <FlowerClusterSvg className="w-20 h-16 sm:w-28 sm:h-20" />
      </div>
    </div>
  );
}
