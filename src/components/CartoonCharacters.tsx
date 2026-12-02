import React from 'react';

interface CharacterProps {
  className?: string;
  blushBoost?: boolean;
  holdingHeart?: boolean;
  partyHat?: boolean;
  mood?: 'happy' | 'shy' | 'celebrate';
}

export function BubuCharacter({
  className = 'w-32 h-32',
  blushBoost = false,
  partyHat = false,
  mood = 'happy',
}: CharacterProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft ground shadow */}
      <ellipse cx="90" cy="164" rx="48" ry="8" fill="#E9D5DF" opacity="0.65" />

      {/* Ears */}
      <circle cx="48" cy="52" r="21" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3.2" />
      <circle cx="48" cy="52" r="11" fill="#FAD2DF" />
      <circle cx="132" cy="52" r="21" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3.2" />
      <circle cx="132" cy="52" r="11" fill="#FAD2DF" />

      {/* Optional pastel birthday hat */}
      {partyHat && (
        <g transform="translate(68, 8)">
          <path
            d="M22 0 L42 36 Q22 41 2 36 Z"
            fill="#F6A6C1"
            stroke="#4D343E"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M11 22 Q22 18 33 22" stroke="#FFFDF8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="22" cy="2" r="6" fill="#FCE08B" stroke="#4D343E" strokeWidth="2.4" />
        </g>
      )}

      {/* Chubby body */}
      <ellipse cx="90" cy="134" rx="42" ry="30" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3.2" />
      {/* Little feet */}
      <ellipse cx="64" cy="158" rx="14" ry="9" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3" />
      <ellipse cx="116" cy="158" rx="14" ry="9" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3" />

      {/* Head */}
      <ellipse cx="90" cy="88" rx="54" ry="46" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3.2" />

      {/* Cute little ribbon bow near right ear */}
      <g transform="translate(115, 36) rotate(14)">
        <path
          d="M12 10 C4 2, 0 14, 12 12 C24 14, 20 2, 12 10 Z"
          fill="#F48FB1"
          stroke="#4D343E"
          strokeWidth="2.2"
        />
        <circle cx="12" cy="11" r="3.2" fill="#FFD6E4" stroke="#4D343E" strokeWidth="2" />
      </g>

      {/* Eyes */}
      {mood === 'celebrate' ? (
        <>
          <path d="M62 84 Q69 76 76 84" stroke="#4D343E" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M104 84 Q111 76 118 84" stroke="#4D343E" strokeWidth="3.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="68" cy="84" r="5.5" fill="#4D343E" />
          <circle cx="66.5" cy="82" r="2" fill="#FFFFFF" />
          <circle cx="112" cy="84" r="5.5" fill="#4D343E" />
          <circle cx="110.5" cy="82" r="2" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse
        cx="52"
        cy="96"
        rx={blushBoost ? 11 : 8.5}
        ry={blushBoost ? 6.5 : 5}
        fill="#F9A8C4"
        opacity={blushBoost ? 0.92 : 0.72}
      />
      <ellipse
        cx="128"
        cy="96"
        rx={blushBoost ? 11 : 8.5}
        ry={blushBoost ? 6.5 : 5}
        fill="#F9A8C4"
        opacity={blushBoost ? 0.92 : 0.72}
      />

      {/* Snout & sweet smile */}
      <ellipse cx="90" cy="96" rx="13" ry="9.5" fill="#FFEBF1" />
      <ellipse cx="90" cy="92" rx="4.5" ry="3.2" fill="#4D343E" />
      <path
        d="M83 99 Q90 105 97 99"
        stroke="#4D343E"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Paws */}
      <ellipse
        cx="54"
        cy="128"
        rx="12"
        ry="9"
        transform="rotate(-20 54 128)"
        fill="#FFF8F4"
        stroke="#4D343E"
        strokeWidth="3"
      />
      <ellipse
        cx="126"
        cy="128"
        rx="12"
        ry="9"
        transform="rotate(20 126 128)"
        fill="#FFF8F4"
        stroke="#4D343E"
        strokeWidth="3"
      />

      {/* Tiny floating heart when blushing */}
      {blushBoost && (
        <path
          d="M90 30 C90 25, 82 22, 82 28 C82 33, 90 38, 90 38 C90 38, 98 33, 98 28 C98 22, 90 25, 90 30 Z"
          fill="#EC598A"
        />
      )}
    </svg>
  );
}

export function DuduCharacter({
  className = 'w-32 h-32',
  blushBoost = false,
  holdingHeart = true,
  partyHat = false,
  mood = 'happy',
}: CharacterProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="90" cy="164" rx="48" ry="8" fill="#E1D2CE" opacity="0.65" />

      {/* Ears */}
      <circle cx="48" cy="52" r="20" fill="#B58367" stroke="#4D343E" strokeWidth="3.2" />
      <circle cx="48" cy="52" r="10" fill="#E3BCA6" />
      <circle cx="132" cy="52" r="20" fill="#B58367" stroke="#4D343E" strokeWidth="3.2" />
      <circle cx="132" cy="52" r="10" fill="#E3BCA6" />

      {partyHat && (
        <g transform="translate(68, 8)">
          <path
            d="M22 0 L42 36 Q22 41 2 36 Z"
            fill="#9EC8F8"
            stroke="#4D343E"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M11 22 Q22 18 33 22" stroke="#FFFDF8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="22" cy="2" r="6" fill="#FCE08B" stroke="#4D343E" strokeWidth="2.4" />
        </g>
      )}

      {/* Body */}
      <ellipse cx="90" cy="134" rx="43" ry="30" fill="#B58367" stroke="#4D343E" strokeWidth="3.2" />
      <ellipse cx="90" cy="137" rx="26" ry="20" fill="#E7C6B3" />

      {/* Feet */}
      <ellipse cx="64" cy="158" rx="14" ry="9" fill="#B58367" stroke="#4D343E" strokeWidth="3" />
      <ellipse cx="116" cy="158" rx="14" ry="9" fill="#B58367" stroke="#4D343E" strokeWidth="3" />

      {/* Head */}
      <ellipse cx="90" cy="88" rx="54" ry="46" fill="#B58367" stroke="#4D343E" strokeWidth="3.2" />

      {/* Eyes */}
      {mood === 'celebrate' ? (
        <>
          <path d="M62 84 Q69 76 76 84" stroke="#4D343E" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M104 84 Q111 76 118 84" stroke="#4D343E" strokeWidth="3.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="68" cy="84" r="5.5" fill="#4D343E" />
          <circle cx="66.5" cy="82" r="2" fill="#FFFFFF" />
          <circle cx="112" cy="84" r="5.5" fill="#4D343E" />
          <circle cx="110.5" cy="82" r="2" fill="#FFFFFF" />
        </>
      )}

      {/* Cheeks */}
      <ellipse
        cx="52"
        cy="96"
        rx={blushBoost ? 11 : 8.5}
        ry={blushBoost ? 6.5 : 5}
        fill="#F28FA8"
        opacity={blushBoost ? 0.92 : 0.7}
      />
      <ellipse
        cx="128"
        cy="96"
        rx={blushBoost ? 11 : 8.5}
        ry={blushBoost ? 6.5 : 5}
        fill="#F28FA8"
        opacity={blushBoost ? 0.92 : 0.7}
      />

      {/* Snout */}
      <ellipse cx="90" cy="96" rx="14" ry="10" fill="#F6E0D3" />
      <ellipse cx="90" cy="92" rx="4.5" ry="3.2" fill="#4D343E" />
      <path
        d="M83 99 Q90 105 97 99"
        stroke="#4D343E"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Paws */}
      <ellipse
        cx="56"
        cy="128"
        rx="12"
        ry="9"
        transform="rotate(-24 56 128)"
        fill="#B58367"
        stroke="#4D343E"
        strokeWidth="3"
      />
      <ellipse
        cx="124"
        cy="128"
        rx="12"
        ry="9"
        transform="rotate(24 124 128)"
        fill="#B58367"
        stroke="#4D343E"
        strokeWidth="3"
      />

      {/* Little heart held in center */}
      {holdingHeart && (
        <path
          d="M90 120 C90 112, 76 108, 76 118 C76 127, 90 137, 90 137 C90 137, 104 127, 104 118 C104 108, 90 112, 90 120 Z"
          fill="#EC598A"
          stroke="#4D343E"
          strokeWidth="2.4"
        />
      )}

      {blushBoost && (
        <path
          d="M90 26 C90 21, 82 18, 82 24 C82 29, 90 34, 90 34 C90 34, 98 29, 98 24 C98 18, 90 21, 90 26 Z"
          fill="#EC598A"
        />
      )}
    </svg>
  );
}

export function BunnyCharacter({
  className = 'w-20 h-20',
  blushBoost = false,
}: {
  className?: string;
  blushBoost?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="60" cy="128" rx="30" ry="6" fill="#DDD4EA" opacity="0.65" />
      {/* Long bunny ears */}
      <ellipse
        cx="44"
        cy="34"
        rx="10"
        ry="26"
        transform="rotate(-10 44 34)"
        fill="#F6F0FF"
        stroke="#4D343E"
        strokeWidth="2.8"
      />
      <ellipse
        cx="44"
        cy="35"
        rx="5"
        ry="16"
        transform="rotate(-10 44 35)"
        fill="#F8C8DC"
      />
      <ellipse
        cx="76"
        cy="34"
        rx="10"
        ry="26"
        transform="rotate(10 76 34)"
        fill="#F6F0FF"
        stroke="#4D343E"
        strokeWidth="2.8"
      />
      <ellipse
        cx="76"
        cy="35"
        rx="5"
        ry="16"
        transform="rotate(10 76 35)"
        fill="#F8C8DC"
      />

      {/* Body */}
      <ellipse cx="60" cy="105" rx="26" ry="22" fill="#F6F0FF" stroke="#4D343E" strokeWidth="2.8" />
      {/* Head */}
      <ellipse cx="60" cy="72" rx="34" ry="29" fill="#F6F0FF" stroke="#4D343E" strokeWidth="2.8" />
      {/* Eyes */}
      <circle cx="46" cy="70" r="4" fill="#4D343E" />
      <circle cx="45" cy="68.8" r="1.4" fill="#FFFFFF" />
      <circle cx="74" cy="70" r="4" fill="#4D343E" />
      <circle cx="73" cy="68.8" r="1.4" fill="#FFFFFF" />
      {/* Cheeks */}
      <ellipse
        cx="36"
        cy="79"
        rx={blushBoost ? 8 : 6}
        ry="4"
        fill="#F9A8C4"
        opacity={blushBoost ? 0.95 : 0.72}
      />
      <ellipse
        cx="84"
        cy="79"
        rx={blushBoost ? 8 : 6}
        ry="4"
        fill="#F9A8C4"
        opacity={blushBoost ? 0.95 : 0.72}
      />
      {/* Nose & mouth */}
      <ellipse cx="60" cy="76" rx="3" ry="2.2" fill="#F07AA1" />
      <path d="M55 81 Q60 85 65 81" stroke="#4D343E" strokeWidth="2.2" strokeLinecap="round" />
      {/* Tiny carrot or heart */}
      <circle cx="60" cy="106" r="6" fill="#FFD9E6" />
    </svg>
  );
}

export function CoupleHugScene({ className = 'w-64 h-44' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="140" cy="166" rx="96" ry="10" fill="#E9D6DF" opacity="0.65" />

      {/* Bubu left leaning in */}
      <g transform="translate(36, 18)">
        <circle cx="34" cy="36" r="16" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3" />
        <circle cx="34" cy="36" r="8" fill="#FAD2DF" />
        <circle cx="96" cy="36" r="16" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3" />
        <circle cx="96" cy="36" r="8" fill="#FAD2DF" />
        <ellipse cx="66" cy="112" rx="36" ry="28" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3" />
        <ellipse cx="66" cy="68" rx="44" ry="38" fill="#FFF8F4" stroke="#4D343E" strokeWidth="3" />
        <path d="M44 64 Q50 57 56 64" stroke="#4D343E" strokeWidth="3" strokeLinecap="round" />
        <path d="M76 64 Q82 57 88 64" stroke="#4D343E" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="36" cy="75" rx="7" ry="4.5" fill="#F9A8C4" opacity="0.82" />
        <ellipse cx="94" cy="75" rx="7" ry="4.5" fill="#F9A8C4" opacity="0.82" />
        <ellipse cx="66" cy="73" rx="3.8" ry="2.6" fill="#4D343E" />
        <path d="M60 79 Q66 84 72 79" stroke="#4D343E" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Dudu right leaning in */}
      <g transform="translate(114, 18)">
        <circle cx="34" cy="36" r="16" fill="#B58367" stroke="#4D343E" strokeWidth="3" />
        <circle cx="34" cy="36" r="8" fill="#E3BCA6" />
        <circle cx="96" cy="36" r="16" fill="#B58367" stroke="#4D343E" strokeWidth="3" />
        <circle cx="96" cy="36" r="8" fill="#E3BCA6" />
        <ellipse cx="66" cy="112" rx="36" ry="28" fill="#B58367" stroke="#4D343E" strokeWidth="3" />
        <ellipse cx="66" cy="68" rx="44" ry="38" fill="#B58367" stroke="#4D343E" strokeWidth="3" />
        <path d="M44 64 Q50 57 56 64" stroke="#4D343E" strokeWidth="3" strokeLinecap="round" />
        <path d="M76 64 Q82 57 88 64" stroke="#4D343E" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="38" cy="75" rx="7" ry="4.5" fill="#F28FA8" opacity="0.8" />
        <ellipse cx="96" cy="75" rx="7" ry="4.5" fill="#F28FA8" opacity="0.8" />
        <ellipse cx="66" cy="74" rx="11" ry="8" fill="#F6E0D3" />
        <ellipse cx="66" cy="71" rx="3.8" ry="2.6" fill="#4D343E" />
        <path d="M60 77 Q66 82 72 77" stroke="#4D343E" strokeWidth="2.5" strokeLinecap="round" />
        {/* Hugging arm */}
        <ellipse
          cx="16"
          cy="104"
          rx="15"
          ry="9"
          transform="rotate(-12 16 104)"
          fill="#B58367"
          stroke="#4D343E"
          strokeWidth="2.8"
        />
      </g>

      {/* Big floating heart above both */}
      <path
        d="M140 22 C140 12, 124 8, 124 20 C124 31, 140 41, 140 41 C140 41, 156 31, 156 20 C156 8, 140 12, 140 22 Z"
        fill="#EC598A"
        stroke="#4D343E"
        strokeWidth="2.4"
      />
    </svg>
  );
}

export function CloudSvg({ className = 'w-32 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 70" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 56 H112 C124 56 132 48 132 37 C132 27 124 19 114 19 C110 8 98 2 85 4 C76 5 69 10 65 16 C59 12 50 11 42 15 C34 19 29 27 30 35 C20 36 14 43 14 50 C14 54 20 56 28 56 Z"
        fill="#FFFFFF"
        fillOpacity="0.88"
      />
    </svg>
  );
}

export function ButterflySvg({
  className = 'w-10 h-10',
  color = '#E89AC7',
  accent = '#C7D9FF',
}: {
  className?: string;
  color?: string;
  accent?: string;
}) {
  return (
    <svg viewBox="0 0 64 54" fill="none" className={className} aria-hidden="true">
      <g className="animate-wing">
        <path
          d="M30 26 C18 8, 4 12, 8 26 C11 35, 22 33, 30 28 Z"
          fill={color}
          stroke="#4D343E"
          strokeWidth="2"
        />
        <path
          d="M34 26 C46 8, 60 12, 56 26 C53 35, 42 33, 34 28 Z"
          fill={color}
          stroke="#4D343E"
          strokeWidth="2"
        />
        <path
          d="M30 29 C18 32, 12 46, 22 47 C29 48, 30 36, 31 30 Z"
          fill={accent}
          stroke="#4D343E"
          strokeWidth="2"
        />
        <path
          d="M34 29 C46 32, 52 46, 42 47 C35 48, 34 36, 33 30 Z"
          fill={accent}
          stroke="#4D343E"
          strokeWidth="2"
        />
      </g>
      <rect x="30" y="18" width="4" height="22" rx="2" fill="#4D343E" />
      <path d="M31 18 Q26 10 22 11" stroke="#4D343E" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M33 18 Q38 10 42 11" stroke="#4D343E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function FlowerClusterSvg({ className = 'w-24 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 80" fill="none" className={className} aria-hidden="true">
      <g className="animate-sway">
        <path d="M36 78 Q34 52 38 34" stroke="#80B38D" strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx="28" cy="58" rx="8" ry="4" transform="rotate(-25 28 58)" fill="#A3D1AE" />
        <circle cx="38" cy="24" r="7" fill="#FAD2E0" />
        <circle cx="48" cy="32" r="7" fill="#FAD2E0" />
        <circle cx="44" cy="43" r="7" fill="#FAD2E0" />
        <circle cx="32" cy="43" r="7" fill="#FAD2E0" />
        <circle cx="28" cy="32" r="7" fill="#FAD2E0" />
        <circle cx="38" cy="34" r="6" fill="#FCE08B" />
      </g>
      <g className="animate-sway" style={{ animationDelay: '0.8s' }}>
        <path d="M74 78 Q76 56 72 40" stroke="#80B38D" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="83" cy="60" rx="7" ry="3.5" transform="rotate(24 83 60)" fill="#A3D1AE" />
        <circle cx="72" cy="31" r="6" fill="#D5C6FF" />
        <circle cx="80" cy="38" r="6" fill="#D5C6FF" />
        <circle cx="77" cy="47" r="6" fill="#D5C6FF" />
        <circle cx="67" cy="47" r="6" fill="#D5C6FF" />
        <circle cx="64" cy="38" r="6" fill="#D5C6FF" />
        <circle cx="72" cy="40" r="5" fill="#FCE08B" />
      </g>
    </svg>
  );
}

export function BirthdayCakeSvg({
  candlesLit,
  className = 'w-56 h-56',
}: {
  candlesLit: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 240 230" fill="none" className={className} aria-hidden="true">
      {/* Plate */}
      <ellipse cx="120" cy="202" rx="94" ry="14" fill="#F2E4EC" stroke="#4D343E" strokeWidth="3" />

      {/* Bottom cake tier */}
      <rect
        x="46"
        y="134"
        width="148"
        height="64"
        rx="18"
        fill="#FFD8E6"
        stroke="#4D343E"
        strokeWidth="3.2"
      />
      {/* Bottom frosting drips */}
      <path
        d="M46 148 Q64 162 82 148 Q100 164 120 148 Q140 164 158 148 Q176 162 194 148 V134 H46 Z"
        fill="#FFFDF8"
        stroke="#4D343E"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Top cake tier */}
      <rect
        x="68"
        y="84"
        width="104"
        height="52"
        rx="14"
        fill="#D9E8FF"
        stroke="#4D343E"
        strokeWidth="3.2"
      />
      <path
        d="M68 96 Q84 109 102 96 Q120 110 138 96 Q156 109 172 96 V84 H68 Z"
        fill="#FFFDF8"
        stroke="#4D343E"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Little strawberry & heart garnish */}
      <circle cx="90" cy="176" r="4" fill="#E87DA5" />
      <circle cx="120" cy="178" r="4" fill="#9EC2FA" />
      <circle cx="150" cy="176" r="4" fill="#C4B0FA" />

      {/* 3 Birthday Candles */}
      {[92, 120, 148].map((cx, i) => (
        <g key={cx}>
          <rect
            x={cx - 5}
            y="48"
            width="10"
            height="36"
            rx="4"
            fill={i === 1 ? '#F7A1C4' : i === 0 ? '#B7D5FF' : '#D4C3FF'}
            stroke="#4D343E"
            strokeWidth="2.6"
          />
          <line x1={cx} y1="48" x2={cx} y2="41" stroke="#4D343E" strokeWidth="2.4" />
          {candlesLit ? (
            <g className="animate-candle" style={{ animationDelay: `${i * 0.2}s` }}>
              <path
                d={`M${cx} 20 C${cx + 7} 30, ${cx + 6} 41, ${cx} 41 C${cx - 6} 41, ${cx - 7} 30, ${cx} 20 Z`}
                fill="#FFB84D"
              />
              <path
                d={`M${cx} 27 C${cx + 3.5} 33, ${cx + 3} 39, ${cx} 39 C${cx - 3} 39, ${cx - 3.5} 33, ${cx} 27 Z`}
                fill="#FFF4B8"
              />
            </g>
          ) : (
            <path
              d={`M${cx} 38 Q${cx + 4} 31 ${cx - 1} 24`}
              stroke="#B7A3AE"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
          )}
        </g>
      ))}
    </svg>
  );
}
