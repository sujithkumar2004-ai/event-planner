export default function OpulentCrestLogo({ className = "w-11 h-11" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top Finial & Flourish */}
      <path
        d="M60 8C57 14 54 19 60 24C66 19 63 14 60 8Z"
        fill="currentColor"
      />
      <path
        d="M60 24C52 17 41 18 37 26C44 25 51 27 56 32"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M60 24C68 17 79 18 83 26C76 25 69 27 64 32"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Ornate Cartouche Frame (No Text Inside) */}
      <path
        d="M60 29C68 34 78 33 84 37C87 43 85 52 88 58C85 64 87 73 84 79C78 83 68 82 60 87C52 82 42 83 36 79C33 73 35 64 32 58C35 52 33 43 36 37C42 33 52 34 60 29Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M60 35C66 39 74 38 79 41C81 46 80 53 82 58C80 63 81 70 79 75C74 78 66 77 60 81C54 77 46 78 41 75C39 70 40 63 38 58C40 53 39 46 41 41C46 38 54 39 60 35Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />

      {/* Inner Minimal Diamond Emblem */}
      <path
        d="M60 47L68 58L60 69L52 58L60 47Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="60" cy="58" r="2.6" fill="currentColor" />

      {/* Left & Right Chandelier Drape Swags */}
      <path
        d="M32 54C22 52 15 58 14 68"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M88 54C98 52 105 58 106 68"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Hanging Crystal Drops — Left */}
      <circle cx="14" cy="74" r="2.1" fill="currentColor" />
      <circle cx="14" cy="81" r="1.6" fill="currentColor" />
      <path d="M14 86L17 92L14 98L11 92L14 86Z" fill="currentColor" />

      {/* Hanging Crystal Drops — Right */}
      <circle cx="106" cy="74" r="2.1" fill="currentColor" />
      <circle cx="106" cy="81" r="1.6" fill="currentColor" />
      <path d="M106 86L109 92L106 98L103 92L106 86Z" fill="currentColor" />

      {/* Bottom Center Chandelier Drops */}
      <circle cx="48" cy="92" r="2" fill="currentColor" />
      <path d="M48 97L50.5 103L48 109L45.5 103L48 97Z" fill="currentColor" />

      <circle cx="60" cy="94" r="2.4" fill="currentColor" />
      <path d="M60 100L63 107L60 114L57 107L60 100Z" fill="currentColor" />

      <circle cx="72" cy="92" r="2" fill="currentColor" />
      <path d="M72 97L74.5 103L72 109L69.5 103L72 97Z" fill="currentColor" />
    </svg>
  );
}
