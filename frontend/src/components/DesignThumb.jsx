export default function DesignThumb({ colors = {}, className = '' }) {
  const upper = colors.upper || '#E6E2D9';
  const toeBox = colors.toeBox || upper;
  const sidePanels = colors.sidePanels || upper;
  const tongue = colors.tongue || upper;
  const collar = colors.collar || upper;
  const midsole = colors.midsole || '#FFFFFF';
  const outsole = colors.outsole || '#1A1A1A';
  const laces = colors.laces || '#FFFFFF';
  const logo = colors.logo || '#171717';
  const heel = colors.heel || upper;
  const stitching = colors.stitching || upper;
  const eyelets = colors.eyelets || logo;

  return (
    <svg viewBox="0 0 260 140" className={className} role="img" aria-label="Saved colourway preview">
      <ellipse cx="132" cy="124" rx="104" ry="10" fill="#171717" opacity="0.12" />
      <path
        d="M18 80 C22 70 38 66 56 63 C82 58 108 52 126 42 C140 34 148 23 162 20 C176 17 190 21 200 30 L226 50 C238 56 244 64 244 74 L244 84 L18 84 Z"
        fill={upper}
      />
      <path
        d="M18 80 C22 70 38 66 56 63 C74 60 90 56 104 51 L112 84 L18 84 Z"
        fill={toeBox}
      />
      <path
        d="M92 79 C118 73 144 64 170 50 L177 57 C151 71 124 80 96 84 Z"
        fill={sidePanels}
        opacity="0.9"
      />
      <path d="M206 32 C218 38 228 46 234 54 L236 82 L206 82 Z" fill={heel} />
      <path d="M150 26 C166 20 184 21 198 28 L204 38 C188 30 170 28 154 32 Z" fill={tongue} />
      <path
        d="M160 22 C176 18 190 22 200 30 L204 35 C190 27 176 25 162 29 Z"
        fill={collar}
      />
      <path d="M14 82 L246 82 L246 96 C246 102 241 106 234 106 L26 108 C18 108 12 103 13 96 Z" fill={midsole} />
      <path d="M14 104 L244 103 C250 103 251 107 247 111 L238 116 L28 118 C18 118 12 111 14 104 Z" fill={outsole} />
      <path
        d="M56 78 C90 72 134 62 182 44 C170 56 146 68 120 76 C96 82 72 82 56 78 Z"
        fill={logo}
      />
      <path
        d="M56 63 C74 60 90 56 104 51"
        fill="none"
        stroke={stitching}
        strokeWidth="1.6"
        strokeDasharray="4 3"
        strokeLinecap="round"
        opacity="0.9"
      />
      <g stroke={laces} strokeWidth="5" strokeLinecap="round">
        <path d="M104 50 L150 41" />
        <path d="M112 61 L158 51" />
        <path d="M120 71 L166 61" />
      </g>
      <g fill={eyelets}>
        <circle cx="103" cy="50" r="2.2" />
        <circle cx="111" cy="61" r="2.2" />
        <circle cx="119" cy="71" r="2.2" />
      </g>
    </svg>
  );
}
