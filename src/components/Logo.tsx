export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <defs>
        <linearGradient id="sealGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>

      {/* Outer Gear */}
      <path 
        d="M100 5
           C 105 5, 107 10, 112 12
           C 120 10, 128 15, 131 22
           C 139 24, 145 31, 146 39
           C 155 44, 159 52, 158 61
           C 166 68, 168 77, 165 86
           C 173 95, 173 105, 165 114
           C 168 123, 166 132, 158 139
           C 159 148, 155 156, 146 161
           C 145 169, 139 176, 131 178
           C 128 185, 120 190, 112 188
           C 107 190, 105 195, 100 195
           C 95 195, 93 190, 88 188
           C 80 190, 72 185, 69 178
           C 61 176, 55 169, 54 161
           C 45 156, 41 148, 42 139
           C 34 132, 32 123, 35 114
           C 27 105, 27 95, 35 86
           C 32 77, 34 68, 42 61
           C 41 52, 45 44, 54 39
           C 55 31, 61 24, 69 22
           C 72 15, 80 10, 88 12
           C 93 10, 95 5, 100 5 Z" 
        fill="url(#sealGradient)" 
      />

      {/* Inner White Circle */}
      <circle cx="100" cy="100" r="80" fill="white" />
      
      {/* Inner Orange Rings */}
      <circle cx="100" cy="100" r="75" fill="none" stroke="url(#sealGradient)" strokeWidth="3" />
      <circle cx="100" cy="100" r="45" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="4 4" />

      {/* Circular Text Top - Right Track NZ */}
      <path id="curve-top" d="M 35 100 A 65 65 0 0 1 165 100" fill="none" />
      <text fill="#ea580c" fontWeight="900" fontSize="18" letterSpacing="2" textAnchor="middle">
        <textPath href="#curve-top" startOffset="50%">
          RIGHT TRACK NZ
        </textPath>
      </text>

      {/* Circular Text Bottom - DRIVING SCHOOL */}
      <path id="curve-bottom" d="M 165 105 A 65 65 0 0 1 35 105" fill="none" />
      <text fill="#ea580c" fontWeight="900" fontSize="16" letterSpacing="4" textAnchor="middle">
        <textPath href="#curve-bottom" startOffset="50%">
          DRIVING SCHOOL
        </textPath>
      </text>

      {/* Inner Contact Number Arc */}
      <path id="curve-inner" d="M 60 90 A 40 40 0 0 1 140 90" fill="none" />
      <text fill="#f97316" fontWeight="bold" fontSize="12" letterSpacing="4" textAnchor="middle">
        <textPath href="#curve-inner" startOffset="50%">
          0224300100
        </textPath>
      </text>

      {/* Center Star */}
      <polygon 
        points="100,55 104,67 117,67 106,75 110,87 100,80 90,87 94,75 83,67 96,67" 
        fill="#f97316" 
      />

      {/* Center Banner */}
      <rect x="20" y="93" width="160" height="26" fill="#f97316" />
      <rect x="22" y="95" width="156" height="22" fill="none" stroke="#fbbf24" strokeWidth="1" />
      <text x="100" y="112" fill="white" fontWeight="900" fontSize="22" letterSpacing="8" textAnchor="middle" >
        RTNZ
      </text>
    </svg>
  );
}
