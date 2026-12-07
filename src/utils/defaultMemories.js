// Curated romantic illustrated Polaroid artworks so Stage 4 feels magical immediately,
// while letting the user upload their own photos and edit captions seamlessly.

function svgToDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const DEFAULT_MEMORIES = [
  {
    id: 'mem-1',
    caption: 'forever & always',
    date: 'A favorite twilight',
    rotation: -3.2,
    image: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#351859"/>
            <stop offset="52%" stop-color="#a24c8a"/>
            <stop offset="100%" stop-color="#f7b2a6"/>
          </linearGradient>
          <radialGradient id="glow1" cx="50%" cy="62%" r="45%">
            <stop offset="0%" stop-color="#ffe6b8" stop-opacity="0.95"/>
            <stop offset="60%" stop-color="#ff99b8" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#ff99b8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="600" height="600" fill="url(#sky1)"/>
        <rect width="600" height="600" fill="url(#glow1)"/>
        <circle cx="140" cy="110" r="2.2" fill="#fff7dc" opacity="0.8"/>
        <circle cx="460" cy="95" r="2.6" fill="#fff7dc" opacity="0.9"/>
        <circle cx="310" cy="70" r="1.8" fill="#fff7dc" opacity="0.7"/>
        <circle cx="515" cy="175" r="2" fill="#fff7dc" opacity="0.85"/>
        <circle cx="95" cy="195" r="1.6" fill="#fff7dc" opacity="0.65"/>
        <circle cx="300" cy="360" r="85" fill="#ffd9a0" opacity="0.45"/>
        <path d="M0 440 Q160 390 320 430 T600 415 L600 600 L0 600 Z" fill="#4f235e" opacity="0.55"/>
        <path d="M0 480 Q210 445 400 475 T600 465 L600 600 L0 600 Z" fill="#2c123c" opacity="0.85"/>
        <g fill="#200b2d">
          <circle cx="268" cy="378" r="22"/>
          <path d="M242 480 C244 420 250 404 268 404 C286 404 292 422 294 480 Z"/>
          <circle cx="332" cy="386" r="20"/>
          <path d="M308 480 C310 426 316 410 332 410 C348 410 354 428 356 480 Z"/>
          <path d="M286 435 Q300 448 314 435" stroke="#200b2d" stroke-width="8" fill="none" stroke-linecap="round"/>
        </g>
        <path d="M300 280 C300 268 282 262 276 274 C270 286 286 298 300 310 C314 298 330 286 324 274 C318 262 300 268 300 280 Z" fill="#ffd6e8" opacity="0.9"/>
      </svg>
    `),
  },
  {
    id: 'mem-2',
    caption: 'our little adventure',
    date: 'Golden hour magic',
    rotation: 2.8,
    image: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#4e2472"/>
            <stop offset="48%" stop-color="#c46d9e"/>
            <stop offset="100%" stop-color="#ffcca8"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="url(#sky2)"/>
        <circle cx="430" cy="175" r="78" fill="#ffe6b5" opacity="0.65"/>
        <circle cx="430" cy="175" r="120" fill="#ffdfba" opacity="0.22"/>
        <path d="M0 390 Q150 340 310 380 T600 355 L600 600 L0 600 Z" fill="#703875" opacity="0.45"/>
        <path d="M0 445 Q180 410 350 445 T600 430 L600 600 L0 600 Z" fill="#4b2059" opacity="0.72"/>
        <path d="M0 505 Q200 480 430 505 T600 490 L600 600 L0 600 Z" fill="#2c103b"/>
        <g fill="#ffebf5" opacity="0.8">
          <circle cx="150" cy="465" r="4"/>
          <circle cx="195" cy="482" r="3"/>
          <circle cx="265" cy="458" r="5"/>
          <circle cx="385" cy="472" r="4"/>
          <circle cx="475" cy="455" r="3.5"/>
          <circle cx="520" cy="485" r="4.5"/>
        </g>
        <g opacity="0.92">
          <ellipse cx="170" cy="170" rx="22" ry="26" fill="#ff9cc2"/>
          <path d="M170 196 Q162 245 174 285" stroke="#ffeef6" stroke-width="2" fill="none"/>
          <ellipse cx="222" cy="135" rx="18" ry="22" fill="#c39bff"/>
          <path d="M222 157 Q215 205 225 245" stroke="#ffeef6" stroke-width="2" fill="none"/>
          <ellipse cx="262" cy="188" rx="15" ry="18" fill="#9de3ff"/>
          <path d="M262 206 Q256 245 264 280" stroke="#ffeef6" stroke-width="1.8" fill="none"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'mem-3',
    caption: 'moments full of sparkle',
    date: 'Underneath the stars',
    rotation: -2.1,
    image: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <defs>
          <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1d0d3a"/>
            <stop offset="60%" stop-color="#5d236b"/>
            <stop offset="100%" stop-color="#b44b89"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="url(#sky3)"/>
        <circle cx="300" cy="240" r="145" fill="#ff85c0" opacity="0.18"/>
        <circle cx="300" cy="240" r="95" fill="#ffd2ec" opacity="0.2"/>
        <g fill="#fff8de">
          <circle cx="95" cy="90" r="2.8"/><circle cx="185" cy="68" r="2"/>
          <circle cx="245" cy="118" r="2.5"/><circle cx="385" cy="78" r="3"/>
          <circle cx="495" cy="108" r="2.4"/><circle cx="525" cy="220" r="2"/>
          <circle cx="78" cy="238" r="2.2"/><circle cx="145" cy="310" r="1.8"/>
          <circle cx="465" cy="295" r="2.6"/><circle cx="330" cy="145" r="2.2"/>
        </g>
        <path d="M450 92 A48 48 0 1 0 502 152 A38 38 0 1 1 450 92 Z" fill="#fff2c9" opacity="0.92"/>
        <path d="M298 350 C255 320 205 260 220 210 C235 162 288 188 300 220 C312 188 365 162 380 210 C395 260 345 320 302 350 Z" fill="#ff7cb8" opacity="0.78"/>
        <path d="M300 326 C268 302 230 258 242 222 C252 188 292 208 300 232 C308 208 348 188 358 222 C370 258 332 302 300 326 Z" fill="#ffb8da" opacity="0.9"/>
        <path d="M0 475 Q170 430 330 475 T600 455 L600 600 L0 600 Z" fill="#230b36"/>
      </svg>
    `),
  },
  {
    id: 'mem-4',
    caption: 'love you more',
    date: 'Warmest smiles',
    rotation: 3.1,
    image: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <defs>
          <linearGradient id="sky4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6b327f"/>
            <stop offset="50%" stop-color="#d4729e"/>
            <stop offset="100%" stop-color="#ffd0bc"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="url(#sky4)"/>
        <circle cx="300" cy="270" r="165" fill="#fff0d8" opacity="0.28"/>
        <g fill="#ffe9f3" opacity="0.78">
          <path d="M180 180 C180 172 169 168 165 176 C161 184 171 192 180 200 C189 192 199 184 195 176 C191 168 180 172 180 180 Z"/>
          <path d="M415 155 C415 147 404 143 400 151 C396 159 406 167 415 175 C424 167 434 159 430 151 C426 143 415 147 415 155 Z"/>
          <path d="M300 112 C300 101 285 95 279 106 C273 117 288 128 300 139 C312 128 327 117 321 106 C315 95 300 101 300 112 Z"/>
        </g>
        <g fill="#fff8f2" opacity="0.92">
          <rect x="195" y="325" width="84" height="96" rx="14"/>
          <path d="M195 348 C170 348 170 392 195 392" stroke="#fff8f2" stroke-width="11" fill="none"/>
          <rect x="321" y="325" width="84" height="96" rx="14"/>
          <path d="M405 348 C430 348 430 392 405 392" stroke="#fff8f2" stroke-width="11" fill="none"/>
        </g>
        <path d="M235 300 Q225 275 240 252" stroke="#fff4fa" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.75"/>
        <path d="M362 300 Q372 275 358 252" stroke="#fff4fa" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.75"/>
        <rect x="0" y="420" width="600" height="180" fill="#3a174a" opacity="0.72"/>
      </svg>
    `),
  },
];
