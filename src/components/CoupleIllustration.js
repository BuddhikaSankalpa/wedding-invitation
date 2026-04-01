import React from 'react';

function CoupleIllustration() {
  return (
    <div className="couple-illustration">
      <svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="200" rx="70" ry="20" fill="rgba(201,169,110,0.1)"/>

        {/* GROOM (left) */}
        <rect x="55" y="170" width="14" height="40" rx="7" fill="#f5e6d3"/>
        <rect x="72" y="170" width="14" height="40" rx="7" fill="#f5e6d3"/>
        <path d="M48 130 Q62 175 70 210 Q78 175 78 130 Z" fill="white" stroke="#e8d5c0" strokeWidth="0.5"/>
        <rect x="46" y="100" width="40" height="50" rx="8" fill="white" stroke="#e8d5c0" strokeWidth="0.5"/>
        <rect x="60" y="88" width="14" height="18" rx="7" fill="#d4a574"/>
        <circle cx="67" cy="72" r="22" fill="#c8956a"/>
        <path d="M45 65 Q67 45 89 65 Q85 50 67 48 Q49 50 45 65Z" fill="#2c1810"/>
        <path d="M50 76 Q55 90 67 92 Q79 90 84 76 Q75 84 67 84 Q59 84 50 76Z" fill="#2c1810" opacity="0.7"/>
        <circle cx="59" cy="70" r="3" fill="white"/>
        <circle cx="75" cy="70" r="3" fill="white"/>
        <circle cx="60" cy="70" r="1.5" fill="#2c1810"/>
        <circle cx="76" cy="70" r="1.5" fill="#2c1810"/>
        <path d="M61 80 Q67 86 73 80" stroke="#2c1810" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M46 110 Q32 130 35 145" stroke="#c8956a" strokeWidth="10" fill="none" strokeLinecap="round"/>
        <path d="M86 110 Q98 130 96 145" stroke="#c8956a" strokeWidth="10" fill="none" strokeLinecap="round"/>
        <circle cx="96" cy="148" r="7" fill="#d4a574"/>

        {/* BRIDE (right) */}
        <rect x="120" y="170" width="14" height="40" rx="7" fill="#f5e6d3"/>
        <rect x="137" y="170" width="14" height="40" rx="7" fill="#f5e6d3"/>
        <path d="M112 130 Q125 175 130 210 Q140 175 155 130 Z" fill="white" stroke="#e8d5c0" strokeWidth="0.5"/>
        <path d="M112 130 Q125 175 130 210" stroke="#c9a96e" strokeWidth="2" fill="none"/>
        <path d="M155 130 Q150 180 130 210" stroke="#c9a96e" strokeWidth="2" fill="none"/>
        <rect x="113" y="100" width="40" height="40" rx="8" fill="white" stroke="#e8d5c0" strokeWidth="0.5"/>
        <path d="M113 105 Q100 115 105 130 Q113 125 113 105Z" fill="white" stroke="#c9a96e" strokeWidth="0.5"/>
        <rect x="126" y="88" width="14" height="18" rx="7" fill="#d4a574"/>
        <path d="M122 100 Q133 108 144 100" stroke="#c9a96e" strokeWidth="2" fill="none"/>
        <circle cx="133" cy="107" r="3" fill="#c9a96e"/>
        <circle cx="133" cy="72" r="22" fill="#c8956a"/>
        <path d="M111 68 Q133 48 155 68 Q150 52 133 50 Q116 52 111 68Z" fill="#1a0c08"/>
        <ellipse cx="133" cy="53" rx="8" ry="5" fill="#1a0c08"/>
        <circle cx="133" cy="50" r="4" fill="#c9a96e"/>
        <circle cx="133" cy="62" r="2.5" fill="#c9a96e"/>
        <circle cx="125" cy="70" r="3" fill="white"/>
        <circle cx="141" cy="70" r="3" fill="white"/>
        <circle cx="126" cy="70" r="1.5" fill="#1a0c08"/>
        <circle cx="142" cy="70" r="1.5" fill="#1a0c08"/>
        <path d="M122 67 Q125 65 128 67" stroke="#1a0c08" strokeWidth="1" fill="none"/>
        <path d="M138 67 Q141 65 144 67" stroke="#1a0c08" strokeWidth="1" fill="none"/>
        <path d="M127 80 Q133 86 139 80" stroke="#1a0c08" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M153 110 Q165 130 162 145" stroke="#c8956a" strokeWidth="10" fill="none" strokeLinecap="round"/>
        <circle cx="162" cy="148" r="14" fill="#e8c4b8" opacity="0.9"/>
        <circle cx="156" cy="142" r="9" fill="#f0a090"/>
        <circle cx="168" cy="142" r="9" fill="#e89090"/>
        <circle cx="162" cy="152" r="9" fill="#f5b0a0"/>
        <circle cx="162" cy="148" r="6" fill="#f8c5b5"/>
        <path d="M113 110 Q106 130 104 145" stroke="#c8956a" strokeWidth="10" fill="none" strokeLinecap="round"/>
        <circle cx="104" cy="148" r="7" fill="#d4a574"/>
        <ellipse cx="100" cy="152" rx="8" ry="6" fill="#d4a574" opacity="0.8"/>

        {/* Decorative petals */}
        <ellipse cx="30" cy="50" rx="5" ry="8" fill="rgba(201,169,110,0.3)" transform="rotate(-30 30 50)"/>
        <ellipse cx="175" cy="80" rx="4" ry="7" fill="rgba(201,169,110,0.3)" transform="rotate(20 175 80)"/>
        <ellipse cx="20" cy="150" rx="4" ry="6" fill="rgba(201,169,110,0.2)" transform="rotate(15 20 150)"/>
        <ellipse cx="185" cy="40" rx="3" ry="5" fill="rgba(201,169,110,0.25)" transform="rotate(-10 185 40)"/>
      </svg>
    </div>
  );
}

export default CoupleIllustration;