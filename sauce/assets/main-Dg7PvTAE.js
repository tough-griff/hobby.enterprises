(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" role="group" aria-labelledby="scene-title" aria-describedby="scene-desc" class="room">
  <title id="scene-title">Hobby Hot Sauce: the office</title>
  <desc id="scene-desc">A cluttered home office with wood-paneled walls and green shag carpet. A window behind the desk shows a red wacky waving inflatable tube man flailing in the yard. A standing desk holds a monitor split between a Hobbypedia page about the Hobby Party and a Hobby Games screen. Under the desk: a beige computer tower, Dirt the dog, and an open mini fridge packed with hot sauce, next to a sparking wall outlet.</desc>

  <defs>
    <linearGradient id="wall-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0.18"/>
      <stop offset="0.45" stop-color="#000" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.5"/>
    </linearGradient>
    <linearGradient id="room-vignette" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="0.45"/>
      <stop offset="0.3" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.7" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.45"/>
    </linearGradient>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#27325e"/>
      <stop offset="0.6" stop-color="#7a4f7a"/>
      <stop offset="1" stop-color="#f08a4b"/>
    </linearGradient>
    <radialGradient id="lamp-glow">
      <stop offset="0" stop-color="#ffd27a" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#ffd27a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="day-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6fa3dd"/>
      <stop offset="1" stop-color="#cfe3f3"/>
    </linearGradient>
    <radialGradient id="fire-glow">
      <stop offset="0" stop-color="#ffb43a" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/>
    </radialGradient>
    <path id="flame-shape" d="M0 2 C-13 2 -15 -12 -9 -21 C-8 -14 -4 -13 -3 -18 C-4 -28 2 -36 4 -44 C6 -34 14 -28 13 -16 C16 -20 17 -12 14 -6 C12 0 7 2 0 2Z"/>
    <clipPath id="back-window-clip"><rect x="255" y="26" width="128" height="100"/></clipPath>
    <filter id="back-window-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <linearGradient id="window-trim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e9e2d0"/>
      <stop offset="0.5" stop-color="#f7f3e8"/>
      <stop offset="1" stop-color="#e2dac6"/>
    </linearGradient>
    <clipPath id="window-clip"><rect x="1124" y="164" width="192" height="292"/></clipPath>
  </defs>

  <!-- 1. Wall. Desktop: the full wall photo (the armchair in it sits below y 788). Portrait
       screens: the close-up crop from the mock-up, tiled with mirrored edges. See scene.css. -->
  <g id="wall">
    <image id="wall-desktop" href="./assets/wall-paneling-full.webp" x="0" y="0" width="1440" height="788" preserveAspectRatio="xMidYMin slice"/>
    <g id="wall-mobile">
      <image href="./assets/wall-paneling.webp" x="120" y="0" width="400" height="788" preserveAspectRatio="none" transform="matrix(-1 0 0 1 640 0)"/>
      <image href="./assets/wall-paneling.webp" x="520" y="0" width="400" height="788" preserveAspectRatio="none"/>
      <image href="./assets/wall-paneling.webp" x="920" y="0" width="400" height="788" preserveAspectRatio="none" transform="matrix(-1 0 0 1 2240 0)"/>
    </g>
    <rect x="0" y="0" width="1440" height="788" fill="url(#wall-shade)"/>
  </g>

  <!-- 2a. Room decor on the wall (outside the safe column, set dressing only) -->
  <g id="room-decor-wall" aria-hidden="true">
    <g id="frame-deer" transform="translate(-30 0)">
      <rect x="300" y="190" width="160" height="124" rx="3" fill="#3b2410"/>
      <rect x="310" y="200" width="140" height="104" fill="#efe3c4"/>
      <!-- The owner's photo: a buck in the snow outside the cabin (art/buck-frame.jpg). -->
      <image href="./assets/buck-frame.webp" x="320" y="210" width="120" height="84" preserveAspectRatio="xMidYMid slice"/>
      <rect x="320" y="210" width="120" height="84" fill="none" stroke="#000" stroke-opacity="0.25"/>
      <line x1="380" y1="170" x2="306" y2="192" stroke="#222" stroke-width="1"/>
      <line x1="380" y1="170" x2="454" y2="192" stroke="#222" stroke-width="1"/>
      <circle cx="380" cy="170" r="3" fill="#888"/>
    </g>

    <g id="window" transform="translate(1158 0) scale(0.9 1) translate(-1110 0)">
      <rect x="1110" y="150" width="220" height="320" fill="#f4f1e8"/>
      <rect x="1124" y="164" width="192" height="292" fill="url(#dusk)"/>
      <g clip-path="url(#window-clip)" fill="#1d2433">
        <path d="M1124 456 V410 L1140 380 L1150 405 L1165 360 L1182 402 L1198 390 L1214 420 L1232 370 L1250 408 L1268 386 L1288 412 L1316 376 V456Z"/>
      </g>
      <circle cx="1270" cy="210" r="11" fill="#fff6d8"/>
      <rect x="1216" y="164" width="8" height="292" fill="#f4f1e8"/>
      <rect x="1124" y="306" width="192" height="8" fill="#f4f1e8"/>
      <rect x="1100" y="466" width="240" height="14" fill="#e8e3d4"/>
    </g>

    <g id="frame-fish" transform="translate(1056 284) scale(0.78) translate(-1017 -296)">
      <!-- Portrait frame for the owner's photo: a big fish on the beach (art/fish-frame.jpg). -->
      <rect x="970" y="244" width="94" height="120" rx="3" fill="#3b2410"/>
      <rect x="975" y="249" width="84" height="110" fill="#efe3c4"/>
      <image href="./assets/fish-frame.webp" x="980" y="254" width="74" height="98.7" preserveAspectRatio="xMidYMid slice"/>
      <rect x="980" y="254" width="74" height="98.7" fill="none" stroke="#000" stroke-opacity="0.25"/>
      <line x1="1017" y1="232" x2="975" y2="246" stroke="#222" stroke-width="1"/>
      <line x1="1017" y1="232" x2="1059" y2="246" stroke="#222" stroke-width="1"/>
      <circle cx="1017" cy="232" r="3" fill="#888"/>
    </g>
  </g>

  <!-- Safe column, back layers. The phone mock-up (380x700) is placed here at 1.0526x so its
       400-unit width fills x 520-920 and its carpet line lands on y 788. -->
  <g id="column-back" transform="translate(520 163) scale(1.0526316)">
    <g id="sign">
      <rect x="55" y="-68" width="270" height="70" rx="8" fill="#24160b" stroke="#ff8a1f" stroke-width="2"/>
      <circle cx="66" cy="-57" r="2.5" fill="#bbb"/><circle cx="314" cy="-57" r="2.5" fill="#bbb"/>
      <text x="190" y="-28" text-anchor="middle" class="sign-title">Hobby Hot Sauce</text>
      <text x="190" y="-9" text-anchor="middle" class="sign-tagline">small batch. big mess.</text>
    </g>

    <g id="outlet">
      <ellipse cx="340" cy="398" rx="12" ry="7" fill="#3b2412" opacity="0.6"/>
      <rect x="318" y="400" width="22" height="34" rx="3" fill="#efe6cf" stroke="#a89c80"/>
      <rect x="324" y="420" width="2" height="6" fill="#555"/><rect x="332" y="420" width="2" height="6" fill="#555"/>
      <rect x="321" y="405" width="16" height="10" rx="2" fill="#222"/>
      <path id="outlet-scorch" d="M336 404 q6 -6 12 -2 q4 6 -2 10 q-6 4 -10 -2z" fill="#1a1208" opacity="0.55"/>
    </g>

    <g id="cables-back" fill="none" stroke-linecap="round">
      <path d="M130 327 C 110 380, 160 400, 120 466" stroke="#222" stroke-width="3"/>
      <path d="M200 327 C 210 380, 150 360, 160 420 C 170 470, 120 440, 140 470" stroke="#111" stroke-width="3"/>
      <path d="M260 327 C 330 340, 250 380, 300 400 S 340 380, 329 410" stroke="#333" stroke-width="3"/>
      <path d="M290 327 C 380 360, 280 420, 340 450 C 390 480, 300 520, 330 560 C 345 580, 320 590, 318 590" stroke="#e5e5e5" stroke-width="2.5"/>
    </g>

    <!-- Window behind the desk, at the right edge of most phone screens (slightly off it on narrow ones). The monitor hides its lower
         half and the base of the Wacky Wavy Man (an animated GIF cut out of the owner's video). -->
    <g id="back-window" aria-hidden="true" transform="translate(32 0)">
      <!-- shadow on the wall -->
      <rect x="246" y="12" width="154" height="134" fill="#000" opacity="0.35" filter="url(#back-window-shadow)"/>
      <!-- casing (outer trim) -->
      <rect x="243" y="14" width="152" height="128" fill="url(#window-trim)"/>
      <rect x="243.5" y="14.5" width="151" height="127" fill="none" stroke="#c9c0a8" stroke-width="1"/>
      <!-- sash frame, set back from the casing -->
      <rect x="249" y="20" width="140" height="116" fill="#d6cdb7"/>
      <rect x="251.5" y="22.5" width="135" height="111" fill="#fbf8f0"/>
      <g clip-path="url(#back-window-clip)">
        <rect x="255" y="26" width="128" height="100" fill="url(#day-sky)"/>
        <path d="M255 92 Q264 78 275 86 Q285 72 298 82 Q309 70 322 80 Q335 68 348 79 Q360 71 371 82 Q378 76 383 80 V126 H255Z" fill="#3f6b35"/>
        <rect x="255" y="98" width="128" height="28" fill="#6c9a45"/>
        <image id="wacky-wavy" href="./assets/wacky-wavy.gif" x="262.5" y="28" width="113" height="86"/>
        <!-- glass: a soft glint and a shadow from the frame along the top and left -->
        <polygon points="255,26 285,26 255,62" fill="#fff" opacity="0.18"/>
        <polygon points="300,26 312,26 262,126 255,126 255,116" fill="#fff" opacity="0.1"/>
        <rect x="255" y="26" width="128" height="3" fill="#000" opacity="0.18"/>
        <rect x="255" y="26" width="3" height="100" fill="#000" opacity="0.12"/>
      </g>
      <rect x="255" y="26" width="128" height="100" fill="none" stroke="#bfb59c" stroke-width="1"/>
      <!-- sill and apron (only seen beside the monitor) -->
      <rect x="238" y="136" width="162" height="7" rx="1" fill="#f4efe2"/>
      <rect x="238" y="136" width="162" height="1.5" fill="#fffdf7"/>
      <rect x="246" y="143" width="146" height="6" fill="#e2dac6"/>
      <rect x="238" y="143" width="162" height="1.2" fill="#000" opacity="0.2"/>
      <!-- header board with a small ledge -->
      <rect x="237" y="6" width="164" height="10" rx="1" fill="#f8f4ea"/>
      <rect x="237" y="6" width="164" height="2" rx="1" fill="#fffdf7"/>
      <rect x="240" y="16" width="158" height="3" fill="#cfc6af"/>
    </g>

    <g id="desk-frame">
      <rect x="26" y="327" width="14" height="262" fill="#161616"/><rect x="340" y="327" width="14" height="262" fill="#161616"/>
      <rect x="16" y="584" width="34" height="9" rx="3" fill="#101010"/><rect x="330" y="584" width="34" height="9" rx="3" fill="#101010"/>
      <rect x="18" y="320" width="344" height="8" fill="#161616"/>
    </g>

    <g id="desk-top">
      <polygon points="14,300 366,300 376,310 4,310" fill="#dcbd90"/>
      <g stroke="#c9a676" stroke-width="0.8" fill="none"><path d="M30 303 Q120 301 200 304 T 360 303"/><path d="M60 307 Q150 305 240 307 T 368 306"/></g>
      <rect x="4" y="310" width="372" height="10" fill="#c9a574"/>
      <g stroke="#9e7b4d" stroke-width="0.8"><line x1="4" y1="313" x2="376" y2="313"/><line x1="4" y1="316.5" x2="376" y2="316.5"/></g>
    </g>

    <g id="monitor">
      <image href="./assets/monitor-cutout.webp" x="6.2" y="105.2" width="367.5" height="195.8" preserveAspectRatio="none"/>
      <g id="monitor-wiki">
        <image href="./assets/hobbypedia-screen-small.webp" x="20.4" y="116.5" width="170" height="128.2" preserveAspectRatio="xMidYMid slice"/>
      </g>
      <g id="monitor-games">
        <g transform="translate(190.4,116.5) scale(1.328,0.971) translate(-190,-118)">
          <rect x="190" y="118" width="128" height="132" fill="#20123f"/>
          <text x="254" y="136" text-anchor="middle" class="games-title">Hobby Games</text>
          <g id="games-chili">
            <g fill="#e53935"><rect x="243" y="164" width="6" height="6"/><rect x="249" y="164" width="6" height="6"/><rect x="237" y="170" width="6" height="6"/><rect x="243" y="170" width="6" height="6"/><rect x="249" y="170" width="6" height="6"/><rect x="255" y="170" width="6" height="6"/><rect x="243" y="176" width="6" height="6"/><rect x="249" y="176" width="6" height="6"/><rect x="255" y="176" width="6" height="6"/><rect x="249" y="182" width="6" height="6"/><rect x="255" y="182" width="6" height="6"/><rect x="261" y="188" width="6" height="6"/></g>
            <g fill="#43c45a"><rect x="249" y="158" width="6" height="6"/><rect x="255" y="152" width="6" height="6"/></g>
            <rect x="243" y="170" width="3" height="3" fill="#fff"/>
          </g>
          <rect x="196" y="214" width="116" height="6" fill="#43c45a"/>
          <text id="games-press-start" x="254" y="240" text-anchor="middle" class="games-start">press start</text>
        </g>
      </g>
      <rect x="189.9" y="116.5" width="1" height="128.2" fill="#000"/>
    </g>

    <g id="desk-items">
      <g id="keyboard">
        <ellipse cx="168" cy="311" rx="97" ry="2.5" fill="#000" opacity="0.35"/>
        <image href="./assets/keyboard-cutout.webp" x="72" y="288" width="192" height="24"/>
      </g>
      <g id="mouse">
        <ellipse cx="298" cy="311.5" rx="15" ry="2" fill="#000" opacity="0.35"/>
        <image href="./assets/mouse-cutout.webp" x="282" y="288" width="32.4" height="26"/>
      </g>
      <g id="headphones">
        <path d="M286 336 Q298 304 312 336" fill="none" stroke="#1b1b1b" stroke-width="3.5"/>
        <ellipse cx="286" cy="340" rx="7" ry="9" fill="#1b1b1b"/><ellipse cx="312" cy="340" rx="7" ry="9" fill="#1b1b1b"/>
      </g>
    </g>
  </g>

  <!-- 10. Carpet: the shag photo tiled at the mock-up's scale, mirrored so the seams match -->
  <g id="carpet">
    <image href="./assets/carpet-shag.webp" x="-280" y="788" width="400" height="158" preserveAspectRatio="none"/>
    <image href="./assets/carpet-shag.webp" x="120" y="788" width="400" height="158" preserveAspectRatio="none" transform="matrix(-1 0 0 1 640 0)"/>
    <image href="./assets/carpet-shag.webp" x="520" y="788" width="400" height="158" preserveAspectRatio="none"/>
    <image href="./assets/carpet-shag.webp" x="920" y="788" width="400" height="158" preserveAspectRatio="none" transform="matrix(-1 0 0 1 2240 0)"/>
    <image href="./assets/carpet-shag.webp" x="1320" y="788" width="400" height="158" preserveAspectRatio="none"/>
    <rect x="0" y="788" width="1440" height="8.4" fill="#000" opacity="0.35"/>
    <rect x="0" y="788" width="1440" height="3.2" fill="#000" opacity="0.35"/>
  </g>

  <!-- 2b. Room decor on the floor -->
  <g id="room-decor-floor" aria-hidden="true">
    <g id="bed" transform="translate(24 0) scale(0.94 1) translate(-24 0)">
      <rect x="24" y="560" width="22" height="236" rx="3" fill="#4a2c12"/>
      <rect x="30" y="580" width="10" height="150" fill="#5e3a17"/>
      <rect x="440" y="680" width="18" height="116" rx="3" fill="#4a2c12"/>
      <rect x="46" y="736" width="394" height="26" fill="#5e3a17"/>
      <rect x="60" y="762" width="14" height="32" fill="#3b2410"/><rect x="410" y="762" width="14" height="32" fill="#3b2410"/>
      <rect x="46" y="700" width="394" height="38" rx="6" fill="#f1ece0"/>
      <path d="M56 690 Q70 668 110 672 Q150 668 156 690 Q150 704 108 704 Q66 706 56 690Z" fill="#fbf8f0" stroke="#d8d0bd"/>
      <path d="M130 700 C 160 672, 200 690, 230 676 C 270 660, 300 690, 340 674 C 380 662, 420 680, 446 690 L 452 772 C 420 786, 400 770, 380 782 C 350 792, 330 772, 300 784 C 270 792, 250 776, 220 782 L 150 770 C 140 740, 120 726, 130 700Z" fill="#a33a2c"/>
      <g stroke="#7a2a20" stroke-width="3" fill="none" opacity="0.8">
        <path d="M170 690 L 200 778"/><path d="M250 676 L 262 786"/><path d="M330 678 L 336 786"/><path d="M410 676 L 414 778"/>
        <path d="M140 724 C 220 712, 330 726, 448 716"/><path d="M146 752 C 230 744, 330 760, 450 748"/>
      </g>
      <path d="M236 712 C 260 700, 290 716, 270 730" stroke="#7a2a20" stroke-width="2" fill="none"/>
    </g>
    <g id="sock">
      <path d="M180 808 l 26 -4 l 4 10 l -14 6 c -8 3 -16 0 -16 -6z" fill="#e9e4d8" stroke="#bfb7a6"/>
    </g>

    <g id="trash-can" transform="translate(46 0)">
      <ellipse cx="1012" cy="792" rx="44" ry="5" fill="#000" opacity="0.4"/>
      <path d="M972 712 H1052 L1044 792 H980Z" fill="#6b7178"/>
      <g stroke="#555b61" stroke-width="2"><line x1="990" y1="718" x2="994" y2="788"/><line x1="1012" y1="718" x2="1012" y2="788"/><line x1="1034" y1="718" x2="1030" y2="788"/></g>
      <rect x="968" y="706" width="88" height="8" rx="3" fill="#7d848b"/>
      <g fill="#f2efe6" stroke="#cfc9b8">
        <circle cx="990" cy="702" r="12"/><circle cx="1014" cy="696" r="14"/><circle cx="1038" cy="702" r="11"/>
        <circle cx="1002" cy="684" r="10"/><circle cx="1026" cy="682" r="9"/>
        <circle cx="1084" cy="796" r="10"/><circle cx="944" cy="800" r="8"/>
      </g>
      <path d="M1006 690 l6 -4 l5 5 M1024 699 l5 3" stroke="#cfc9b8" fill="none"/>
    </g>

    <g id="floor-lamp" transform="translate(4 0)">
      <circle cx="1380" cy="380" r="160" fill="url(#lamp-glow)"/>
      <ellipse cx="1380" cy="792" rx="34" ry="6" fill="#000" opacity="0.45"/>
      <ellipse cx="1380" cy="786" rx="30" ry="6" fill="#2a2a2a"/>
      <rect x="1377" y="400" width="6" height="386" fill="#3a3a3a"/>
      <path d="M1346 336 H1414 L1432 404 H1328Z" fill="#e9d8a6"/>
      <path d="M1328 404 H1432" stroke="#c9b680" stroke-width="3"/>
    </g>

    <g id="cables-room" fill="none" stroke-linecap="round">
      <path d="M868 784 C 920 790, 960 800, 1000 806 S 1120 800, 1180 806 S 1320 812, 1376 788" stroke="#1d1d1d" stroke-width="3"/>
    </g>
  </g>

  <!-- Safe column, front layers (same placement as column-back) -->
  <g id="column-front" transform="translate(520 163) scale(1.0526316)">
    <g id="pc">
      <ellipse cx="71" cy="612" rx="44" ry="4" fill="#000" opacity="0.45"/>
      <image href="./assets/pc-cutout.webp" x="31.4" y="460" width="79.3" height="152"/>
      <circle id="pc-led" cx="55" cy="534.2" r="1.1" fill="#57e36b"/>
    </g>
    <g id="pc-floppies"></g>

    <g id="cables-front" fill="none" stroke-linecap="round">
      <path d="M330 345 C 300 380, 370 420, 320 470 C 280 510, 370 540, 350 588" stroke="#c0392b" stroke-width="2.5"/>
      <path d="M290 440 C 310 420, 360 500, 324 520 C 296 534, 304 482, 332 492 C 360 502, 360 570, 340 588" stroke="#555" stroke-width="3"/>
      <path d="M150 598 C 200 610, 240 590, 300 596" stroke="#111" stroke-width="2.5"/>
    </g>

    <g id="fridge">
      <ellipse cx="236" cy="619" rx="60" ry="4" fill="#000" opacity="0.5"/>
      <image href="./assets/fridge-cutout.webp" x="185" y="432.7" width="210" height="225.4"/>
    </g>

    <!-- Dirt the dog: a calm photo and a smiling/panting photo of the same pose, swapped by
         dog.ts. Both sit 3 units lower than the paw line so the paws sink into the shag. -->
    <g id="dog">
      <defs>
        <radialGradient id="dog-shadow-soft">
          <stop offset="0" stop-color="#000" stop-opacity="0.6"/>
          <stop offset="0.6" stop-color="#000" stop-opacity="0.3"/>
          <stop offset="1" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="dog-tail-fill" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#7a5232"/>
          <stop offset="1" stop-color="#a8723f"/>
        </linearGradient>
      </defs>
      <!-- Where he sits: a soft pool under his rear plus a tighter contact shadow. -->
      <ellipse cx="158" cy="621" rx="50" ry="12" fill="url(#dog-shadow-soft)"/>
      <ellipse cx="156" cy="629" rx="38" ry="4" fill="#000" opacity="0.35"/>
      <g id="dog-body">
        <g id="dog-tail" opacity="0">
          <path transform="translate(4 -7)" d="M186 612 C 197 612, 210 611, 220 605 C 224 603, 227 605, 224 608 C 215 615, 201 620, 187 621 Z" fill="url(#dog-tail-fill)"/>
        </g>
        <g id="dog-calm">
          <ellipse cx="146" cy="621" rx="8" ry="2.2" fill="#000" opacity="0.55"/>
          <ellipse cx="177" cy="630" rx="9" ry="2.4" fill="#000" opacity="0.55"/>
          <image href="./assets/dog-cutout.webp" x="112.4" y="439" width="85.1" height="192"/>
        </g>
        <!-- 10% bigger than the calm photo, scaled from the paws (bottom centre 155, 631). -->
        <g id="dog-happy" opacity="0">
          <ellipse cx="116.5" cy="619" rx="9" ry="2.4" fill="#000" opacity="0.55"/>
          <ellipse cx="178" cy="630" rx="11" ry="2.6" fill="#000" opacity="0.55"/>
          <ellipse cx="197" cy="618" rx="10" ry="3.3" fill="#000" opacity="0.35"/>
          <image href="./assets/dirt-smile.webp" x="106.5" y="449.5" width="97" height="181.5"/>
        </g>
      </g>
      <g id="dog-hearts"></g>
    </g>

    <g id="puddles"></g>
    <g id="floor-bottles"></g>

    <!-- 11. Effects -->
    <g id="fx">
      <!-- Outlet fire: lit by tapping the outlet, put out by tapping it three times (outlet.ts).
           Drawn flames: three nested layers, each flickering at its own speed (scene.css). -->
      <g id="outlet-fire" opacity="0">
        <g transform="translate(345 404)">
          <g class="fire-grow">
            <ellipse class="fire-glow" cx="0" cy="-16" rx="30" ry="28" fill="url(#fire-glow)"/>
            <g transform="translate(-10 2) scale(0.55)"><use href="#flame-shape" class="flame flame-b" fill="#d9381e"/></g>
            <g transform="translate(10 2) scale(0.5) scale(-1 1)"><use href="#flame-shape" class="flame flame-c" fill="#d9381e"/></g>
            <use href="#flame-shape" class="flame flame-a" fill="#e2380b"/>
            <g transform="scale(0.72)"><use href="#flame-shape" class="flame flame-b" fill="#ff8a1f"/></g>
            <g transform="translate(0 1) scale(0.44)"><use href="#flame-shape" class="flame flame-c" fill="#ffe14d"/></g>
          </g>
        </g>
      </g>
      <g id="fire-smoke"></g>
      <g id="outlet-spark">
        <polygon points="346,396 349,402 356,401 350,406 353,413 346,408 340,413 342,406 336,401 343,402" fill="#ffe14d"/>
        <line x1="356" y1="392" x2="364" y2="386" stroke="#fff6a0" stroke-width="2"/>
        <line x1="352" y1="414" x2="360" y2="420" stroke="#fff6a0" stroke-width="2"/>
        <circle cx="362" cy="404" r="1.8" fill="#ffb300"/>
      </g>
    </g>

    <g id="hint">
      <rect x="8" y="636" width="180" height="44" rx="4" fill="#2a1a0e"/>
      <rect x="12" y="640" width="172" height="36" rx="2" fill="none" stroke="#4a3220" stroke-dasharray="2 2"/>
      <text id="hint-text" x="98" y="655" text-anchor="middle" class="hint-text hint-title">Tap around the room!</text>
      <text id="hint-sub" x="98" y="669" text-anchor="middle" class="hint-text hint-sub">The fridge, the dog, the outlet…</text>
    </g>
  </g>

  <rect id="lights-flicker" x="0" y="0" width="1440" height="900" fill="#000" opacity="0" pointer-events="none"/>
  <rect id="room-vignette-overlay" x="0" y="0" width="1440" height="900" fill="url(#room-vignette)" pointer-events="none"/>
</svg>
`,t={wallMobile:`wall-mobile`,wallDesktop:`wall-desktop`,sign:`sign`,outlet:`outlet`,outletSpark:`outlet-spark`,outletScorch:`outlet-scorch`,outletFire:`outlet-fire`,fireSmoke:`fire-smoke`,monitor:`monitor`,monitorWiki:`monitor-wiki`,monitorGames:`monitor-games`,gamesChili:`games-chili`,gamesPressStart:`games-press-start`,keyboard:`keyboard`,mouse:`mouse`,headphones:`headphones`,pc:`pc`,pcLed:`pc-led`,pcFloppies:`pc-floppies`,dog:`dog`,dogBody:`dog-body`,dogCalm:`dog-calm`,dogHappy:`dog-happy`,dogTail:`dog-tail`,dogHearts:`dog-hearts`,puddles:`puddles`,floorBottles:`floor-bottles`,fridge:`fridge`,fx:`fx`,hint:`hint`,hintText:`hint-text`,hintSub:`hint-sub`,lightsFlicker:`lights-flicker`};function n(e){let t=document.getElementById(e);if(!t)throw Error(`room.svg is missing #${e}`);return t}function r(e,t){return e+Math.random()*(t-e)}function i(e){return e[Math.floor(Math.random()*e.length)]}function a(e,t,n){let i=0,a=()=>{i=window.setTimeout(()=>{!document.hidden&&!s()&&n(),a()},r(e,t))};return a(),()=>window.clearTimeout(i)}var o=!1;window.matchMedia(`(prefers-reduced-motion: reduce)`);function s(){return o}function c(e,t,n){let r={fill:`forwards`,...n};return s()&&(r.duration=0,r.delay=0),e.animate(t,r)}function l(e){let t=()=>e.classList.toggle(`is-paused`,document.hidden);document.addEventListener(`visibilitychange`,t),t()}var u=`http://www.w3.org/2000/svg`,d=44,f=!1,p=[];function m(e){p.push(e)}function h(e,t,n,r={}){e.setAttribute(`role`,`button`),e.setAttribute(`tabindex`,`0`),e.setAttribute(`aria-label`,t),r.opensDialog&&e.setAttribute(`aria-haspopup`,`dialog`),e.classList.add(`hotspot`);let i=e.getBBox(),a=d/g(e),o=Math.max(4,(a-i.width)/2),s=Math.max(4,(a-i.height)/2),c=document.createElementNS(u,`rect`);c.setAttribute(`class`,`hit`),c.setAttribute(`x`,String(i.x-o)),c.setAttribute(`y`,String(i.y-s)),c.setAttribute(`width`,String(i.width+o*2)),c.setAttribute(`height`,String(i.height+s*2)),c.setAttribute(`rx`,`6`),e.append(c);let l=()=>{e.getAttribute(`aria-disabled`)!==`true`&&(f||(f=!0,p.forEach(e=>e())),n())};e.addEventListener(`click`,l),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())})}function g(e){let t=e.getScreenCTM();return t?Math.hypot(t.a,t.b):1}function _(e,t){e.classList.toggle(`is-gone`,t),e.setAttribute(`tabindex`,t?`-1`:`0`),e.setAttribute(`aria-hidden`,String(t)),e.setAttribute(`aria-disabled`,String(t))}var v=`http://www.w3.org/2000/svg`,y=4,b={x:66,y:530};function x(){let e=n(t.pc),r=n(t.pcFloppies);h(e,`Beige computer tower: eject a floppy`,()=>{r.childElementCount>=y?C(e,2):ee(r)}),h(n(t.keyboard),`Keyboard: type something`,()=>{c(n(t.keyboard).querySelector(`image`),[0,1.2,0,.8,0,1.4,0].map(e=>({transform:`translateY(${e}px)`})),{duration:450,fill:`none`})}),h(n(t.mouse),`Mouse: jiggle it`,()=>{C(n(t.mouse).querySelector(`image`),3)})}function S(){n(t.pcFloppies).replaceChildren()}function ee(e){let t=e.childElementCount,n=document.createElementNS(v,`g`);n.setAttribute(`transform`,`translate(${b.x} ${b.y})`),n.setAttribute(`class`,`floppy`);let i=[`#1f3b73`,`#222`,`#b0302a`,`#2f6d3a`];n.innerHTML=`
    <g>
      <rect x="-20" y="-20" width="40" height="40" rx="2.5" fill="${i[t%i.length]}"/>
      <rect x="-10" y="-20" width="20" height="14" fill="#c9ccd1"/>
      <rect x="-4" y="-19" width="5" height="11" fill="#6b6f75"/>
      <rect x="-14" y="1" width="28" height="17" fill="#f3f0e6"/>
      <rect x="-11.5" y="5" width="23" height="1.2" fill="#9aa3b5"/>
      <rect x="-11.5" y="10" width="16" height="1.2" fill="#9aa3b5"/>
    </g>`,e.append(n);let a=r(-22,30),o=612-b.y+r(0,18),s=r(-200,200);c(n.firstElementChild,[{transform:`translate(0px, 0px) scale(0.2, 0.05) rotate(0deg)`,opacity:0},{transform:`translate(0px, 4px) scale(0.9, 0.9) rotate(0deg)`,opacity:1,offset:.25},{transform:`translate(${a*.5}px, -6px) scale(1, 1) rotate(${s*.5}deg)`,offset:.5,easing:`ease-in`},{transform:`translate(${a}px, ${o}px) scale(1, 0.55) rotate(${s}deg)`}],{duration:850,easing:`linear`})}function C(e,t){c(e,[0,-t,t,-t*.6,t*.6,0].map(e=>({transform:`translateX(${e}px)`})),{duration:360,fill:`none`})}var te=`http://www.w3.org/2000/svg`,ne=[[{transform:`rotate(0deg)`},{transform:`rotate(-3deg)`,offset:.3},{transform:`rotate(-3deg)`,offset:.7},{transform:`rotate(0deg)`}],[{transform:`translateX(0px)`},{transform:`translateX(1.5px)`,offset:.25},{transform:`translateX(-1px)`,offset:.5},{transform:`translateX(0px)`}],[{transform:`translateY(0px) scaleY(1)`},{transform:`translateY(-3px) scaleY(1.02)`,offset:.35},{transform:`translateY(0px) scaleY(1)`}]],w=[{transform:`rotate(0deg)`},{transform:`rotate(3deg)`,offset:.15},{transform:`rotate(-3deg)`,offset:.35},{transform:`rotate(2.5deg)`,offset:.55},{transform:`rotate(-2deg)`,offset:.75},{transform:`rotate(0deg)`}],T=[{transform:`translateY(0px) rotate(0deg)`},{transform:`translateY(-14px) rotate(-4deg)`,offset:.3,easing:`ease-in`},{transform:`translateY(0px) rotate(2deg)`,offset:.55},{transform:`translateY(-5px) rotate(0deg)`,offset:.75,easing:`ease-in`},{transform:`translateY(0px) rotate(0deg)`}],E=[{transform:`rotate(4deg)`},{transform:`rotate(-22deg)`},{transform:`rotate(4deg)`}];function re(){let e=n(t.dog),r=n(t.dogBody),o=n(t.dogCalm),l=n(t.dogHappy),u=n(t.dogTail),d=n(t.dogHearts),f=0,p=0,m=null,g=e=>{let t=s()?0:120;for(let[n,r]of[[l,e],[o,!e],[u,e]])n.animate([{opacity:+!!r}],{duration:t,fill:`forwards`});r.classList.toggle(`is-panting`,e),m?.cancel(),m=null,e&&!s()&&(m=u.animate(E,{duration:260,iterations:1/0,easing:`ease-in-out`}))},_=e=>{f=Math.max(f,performance.now()+e),p||g(!0),window.clearTimeout(p),p=window.setTimeout(()=>{p=0,g(!1)},f-performance.now())};a(3e3,8e3,()=>{p||(Math.random()<.3?(_(3500+Math.random()*2500),r.animate(w,{duration:900,easing:`ease-in-out`})):r.animate(i(ne),{duration:1400,easing:`ease-in-out`}))}),h(e,`Dirt the dog: pet`,()=>{_(4500),c(r,T,{duration:700,fill:`none`}).finished.then(()=>{s()||r.animate(w,{duration:900,easing:`ease-in-out`})}),D(d)})}function D(e){let t=document.createElementNS(te,`path`),n=150+Math.random()*16;t.setAttribute(`d`,`M${n} 470 c -2 -3 -7 -2 -7 2 c 0 3 4 5 7 8 c 3 -3 7 -5 7 -8 c 0 -4 -5 -5 -7 -2z`),t.setAttribute(`fill`,`#e53935`),e.append(t),c(t,[{transform:`translateY(0px)`,opacity:0},{transform:`translateY(-8px)`,opacity:1,offset:.2},{transform:`translateY(-34px)`,opacity:0}],{duration:1100,easing:`ease-out`}).finished.then(()=>t.remove())}var O=[{slug:`tube-man-racha`,name:`Tube Man Racha`,short:`TMR`,color:`#d7261e`,cap:`#1f8f3a`,heat:`2 out of 5`,description:`New for 2026, and named after the inflatable tube man we bought to keep deer out of the Hobby garden. A garlicky copy of a certain rooster sauce with a green lid (don't rat us out). Great with breakfast, lunch, dinner and Asian food.`,sizes:[`4.5 oz`,`8 oz`],label:`tube-man-racha.webp`},{slug:`vole`,name:`Vole 2X Spicy`,short:`Vole`,color:`#d9381e`,cap:`#f58a3c`,heat:`5 out of 5`,description:`Extra spicy. Bright, acidic and brings the heat. The 2026 batch is way spicier than the 2023 and 2024 versions. Great on tacos, burritos and eggs, or stirred into soups and chili.`,sizes:[`4.5 oz`,`8 oz`],label:`vole.webp`},{slug:`toad`,name:`Toad`,short:`Toad`,color:`#6a8f2a`,cap:`#1d6b2a`,heat:`3 out of 5`,description:`A Hobby staple. A smoky, savory green sauce that goes great with anything. The 2026 batch is much hotter than previous years.`,sizes:[`4.5 oz`,`8 oz`],label:`toad.webp`},{slug:`oops`,name:`Oops`,short:`Oops`,color:`#e0a21a`,cap:`#2b231c`,heat:`4 out of 5`,description:`Also known as Oops, I Did It Again. Bright, with a rich herby flavor that goes great with steak, tacos, chicken and rice bowls. We keep trying to make a yellow sauce with flakes of herbs, but we always make an oops and it turns out this color.`,sizes:[`4.5 oz`,`8 oz`],label:`oops.webp`},{slug:`j5`,name:`J5`,short:`J5`,color:`#d4220f`,cap:`#c1121f`,heat:`3 out of 5`,description:`Juice 5, the longest-running sauce in the Hobby lineup. Tamarind and lime juice are wonderful complements to the heat. Named Juice because it's so good you could drink it.`,sizes:[`4.5 oz`,`8 oz`],label:`j5.webp`}],ie=`[OWNER TO PROVIDE]`,k={name:`Hobby Party 2026`,date:`Saturday, December 12, 2026`,time:`Potluck at 1 PM`,place:`Hobby HQ, Glen Arm, Maryland`,bring:`A hot or cold dish, savory or sweet. Come early, come hungry.`,newSauce:`Tube Man`,signUpUrl:`https://docs.google.com/spreadsheets/d/1OkOa4McbhzU7HtlQ-TmiqsbcxQg1mX9Vfeqpq3e3Skg/edit?gid=0#gid=0`};function A(e){let t=document.createElement(`dialog`);t.id=e.id,t.className=`overlay ${e.className??``}`.trim(),t.setAttribute(`aria-labelledby`,`${e.id}-title`),t.innerHTML=`
    <div class="overlay-frame">
      <header class="overlay-header">
        <h2 id="${e.id}-title">${e.title}</h2>
        <button type="button" class="overlay-close" aria-label="Close">✕</button>
      </header>
      <div class="overlay-body"></div>
    </div>`,document.body.append(t);let n=t.querySelector(`.overlay-body`),r=null,i=()=>t.close();return t.querySelector(`.overlay-close`).addEventListener(`click`,i),t.addEventListener(`click`,e=>{e.target===t&&i()}),t.addEventListener(`close`,()=>{(r instanceof HTMLElement||r instanceof SVGElement)&&r.focus(),r=null}),{dialog:t,body:n,open:()=>{r=document.activeElement,t.showModal(),n.scrollTop=0},close:i}}var j=new Map;function M(e){let t=j.get(e.slug);t||(t=ae(e),j.set(e.slug,t)),t.open()}function ae(e){let t=A({id:`sauce-${e.slug}`,title:e.name,className:`sauce`});t.dialog.style.setProperty(`--sauce`,e.color);let n=e=>!e||e===`[OWNER TO PROVIDE]`?`<span class="placeholder">${ie}</span>`:e;return t.body.innerHTML=`
    <div class="sauce-card${e.label?` has-label`:``}">
      <div class="sauce-art">
        ${e.label?`<img src="./assets/labels/${e.label}" alt="The ${e.name} label" width="900" height="675" />`:`<svg viewBox="-12 -26 24 52" width="72" height="156" aria-hidden="true">${N(e)}</svg>`}
      </div>
      <div class="sauce-info">
        <p class="sauce-desc">${n(e.description)}</p>
        <dl>
          <dt>Heat</dt><dd>${n(e.heat)}</dd>
          <dt>Sizes</dt><dd>${e.sizes.join(`, `)}</dd>
        </dl>
        <p class="sauce-get">Get some at the Hobby Party, ${k.date.replace(/^\w+, /,``)}.</p>
      </div>
    </div>`,t}function N(e){return`
    <rect class="bottle-cap" x="-3.6" y="-22" width="7.2" height="6.5" rx="1.2" fill="${e.cap}"/>
    <rect x="-3" y="-16" width="6" height="7" fill="${e.color}"/>
    <path d="M-3 -10 C -3 -7 -7.5 -6 -7.5 -2 V 20 Q -7.5 22 -5.5 22 H 5.5 Q 7.5 22 7.5 20 V -2 C 7.5 -6 3 -7 3 -10 Z" fill="${e.color}"/>
    ${e.label?`<rect x="-6.6" y="0.5" width="13.2" height="19" rx="0.8" fill="#fff"/>
    <image href="./assets/labels/${e.slug}-front.webp" x="-6.2" y="0.9" width="12.4" height="18.2" preserveAspectRatio="xMidYMid meet"/>`:`<rect x="-6.2" y="1.5" width="12.4" height="12.5" rx="1" fill="#f5ecd6"/>
    <text x="0" y="9.6" text-anchor="middle" font-size="${e.short.length>3?4.4:5.4}" font-weight="700" font-family="Georgia, serif" fill="${e.color}">${e.short}</text>`}
    <rect x="-5.6" y="-3" width="1.4" height="22" rx="0.7" fill="#fff" opacity="0.28"/>`}var P=`http://www.w3.org/2000/svg`,F={x:240,y:545},I=1.4,oe=[{x:262,y:642,angle:96},{x:222,y:660,angle:84},{x:318,y:655,angle:88},{x:352,y:633,angle:-97},{x:268,y:672,angle:92}],L=[],R=!1;function z(e){let r=n(t.fridge);h(r,`Mini fridge full of hot sauce: knock a Hobby bottle out`,()=>{R||(L.length>=O.length?H(r):B(O[L.length],oe[L.length],e))})}function B(e,r,i){R=!0;let a=n(t.floorBottles),o=n(t.puddles),s=Math.sign(r.angle),l=r.angle*Math.PI/180,u=22*I,d={x:r.x+u*Math.sin(l),y:r.y-u*Math.cos(l)},f=document.createElementNS(P,`ellipse`);f.setAttribute(`cx`,String(d.x+s*12)),f.setAttribute(`cy`,String(r.y+6.5*I)),f.setAttribute(`rx`,String(17*I)),f.setAttribute(`ry`,String(4.2*I)),f.setAttribute(`fill`,e.color),f.setAttribute(`class`,`puddle`),f.style.opacity=`0`,o.append(f);let p=document.createElementNS(P,`g`);p.setAttribute(`transform`,`translate(${r.x} ${r.y})`),p.setAttribute(`class`,`fallen-bottle`),p.dataset.slug=e.slug;let m=document.createElementNS(P,`g`);m.innerHTML=`<g transform="scale(${I})">${N(e)}</g>`,p.append(m),a.append(p);let g=F.x-r.x,_=F.y-r.y,v=r.angle,y=c(m,[{transform:`translate(${g}px, ${_}px) rotate(0deg) scale(0.55)`,opacity:0},{transform:`translate(${g}px, ${_}px) rotate(0deg) scale(0.7)`,opacity:1,offset:.08},{transform:`translate(${g*.45}px, ${_-46}px) rotate(${v*.55}deg) scale(1)`,offset:.5,easing:`cubic-bezier(.5,0,.9,.6)`},{transform:`translate(0px, 0px) rotate(${v+s*14}deg) scale(1)`,offset:.78},{transform:`translate(0px, -5px) rotate(${v-s*6}deg) scale(1)`,offset:.9},{transform:`translate(0px, 0px) rotate(${v}deg) scale(1)`,opacity:1}],{duration:900,easing:`linear`}),b=m.querySelector(`.bottle-cap`),x={x:Math.sin(l),y:Math.cos(l)};c(b,[{transform:`translate(0px, 0px) rotate(0deg)`},{transform:`translate(${x.x*-6}px, -12px) rotate(${s*120}deg)`,offset:.45},{transform:`translate(${x.x*5}px, -7px) rotate(${s*200}deg)`}],{duration:500,delay:760,easing:`ease-out`}),c(f,[{transform:`scale(0, 0)`,opacity:.9},{transform:`scale(1, 1)`,opacity:.9}],{duration:1100,delay:820,easing:`cubic-bezier(.2,.8,.3,1)`});let S={sauce:e,group:p,bottle:m,puddle:f};L.push(S),y.finished.then(()=>{h(p,`${e.name}, spilled on the carpet: open its card`,()=>M(e),{opensDialog:!0}),R=!1,i()})}async function V(){R=!0;let e=L.splice(0);await Promise.all(e.map(async({group:e,bottle:t,puddle:n})=>{let r=e.transform.baseVal.consolidate()?.matrix,i=F.x-(r?.e??0),a=F.y-(r?.f??0),o=c(n,[{transform:`scale(0, 0)`,opacity:0}],{duration:500,easing:`ease-in`}),s=c(t,[{transform:`translate(${i}px, ${a}px) rotate(0deg) scale(0.55)`,opacity:0}],{duration:650,easing:`cubic-bezier(.5,0,.5,1)`});await Promise.all([o.finished,s.finished]),e.remove(),n.remove()})),R=!1}function H(e){c(e,[{transform:`translateX(0px)`},{transform:`translateX(-3px)`},{transform:`translateX(3px)`},{transform:`translateX(-2px)`},{transform:`translateX(0px)`}],{duration:320,fill:`none`})}var U=null,W=[{title:`Toad's Whack-A-Vole`,blurb:`Voles are raiding the pepper patch. Whack them before they get away.`,url:`https://www.hobby.enterprises/games/whackavole/`,image:`./assets/games/whackavole.webp`,width:640,height:400},{title:`Pepper Patrol`,blurb:`You are a wacky waving inflatable tube man guarding the pepper patch. Flail to scare off the deer, voles and raccoons.`,note:`Multiplayer. Best on a computer: uses the keyboard.`,url:`https://www.hobby.enterprises/games/pepperpatrol/`,image:`./assets/games/pepperpatrol.webp`,width:640,height:336}];function G(){U??=K(),U.open()}function K(){let e=A({id:`games`,title:`Hobby Games`,className:`games`});return e.body.innerHTML=`
    <div class="arcade">
      <p class="arcade-blink">SELECT GAME</p>
      <ul class="game-list">
        ${W.map(e=>`
          <li class="game-card">
            <a href="${e.url}" target="_blank" rel="noopener">
              <img src="${e.image}" alt="" width="${e.width}" height="${e.height}" loading="lazy" />
              <span class="game-title">${e.title}</span>
            </a>
            <p class="game-blurb">${e.blurb}</p>
            ${e.note?`<p class="game-note">${e.note}</p>`:``}
            <a class="game-play" href="${e.url}" target="_blank" rel="noopener"
              >PLAY<span class="sr-only"> ${e.title} (opens in a new tab)</span> ▶</a
            >
          </li>`).join(``)}
      </ul>
      <p class="arcade-small">
        © HOBBY ENTERTAINMENT STUDIOS ·
        <a href="https://www.hobby.enterprises/games/" target="_blank" rel="noopener">ALL GAMES</a>
      </p>
    </div>`,e}var q=null;function se(){q??=ce(),q.open()}function ce(){let e=A({id:`wiki`,title:`Hobbypedia: Hobby Party`,className:`wiki`});return e.body.innerHTML=`
    <div class="party-facts">
      <p><strong>${k.date}</strong> · ${k.time}<br />${k.place}</p>
      <p>${k.bring} New this year: <strong>${k.newSauce}</strong>.</p>
      <a class="cta" href="${k.signUpUrl}" target="_blank" rel="noopener">Sign up for the potluck</a>
    </div>
    <figure class="wiki-shot">
      <img src="./assets/hobbypedia-screen.webp" width="1714" height="1288" decoding="async"
        alt="Hobbypedia article: Hobby Party, the annual Hobby Hot Sauce release party and potluck. December 12, 2026 at Hobby HQ, Glen Arm, Maryland. Guests arrive at 1 PM with a dish; the new sauce is Tube Man. Includes a QR code for the sign-up spreadsheet." />
      <figcaption>Pinch to zoom. The QR code goes to the same sign-up sheet.</figcaption>
    </figure>`,e}function le(){h(n(t.monitorWiki),`Hobbypedia: Hobby Party details and potluck sign-up`,se,{opensDialog:!0}),h(n(t.monitorGames),`Hobby Games: press start`,G,{opensDialog:!0})}var ue=`http://www.w3.org/2000/svg`,J=[{opacity:0,transform:`scale(0.6)`},{opacity:1,transform:`scale(1.1)`,offset:.15},{opacity:.2,transform:`scale(0.8)`,offset:.35},{opacity:1,transform:`scale(1)`,offset:.5},{opacity:0,transform:`scale(0.7)`}],de=3,fe=1.2,Y=2.4,pe=.2,me=2500,X={x:345,y:385};function he(){let e=n(t.outlet),r=n(t.outletSpark),i=n(t.lightsFlicker),o=n(t.outletFire),l=o.querySelector(`.fire-grow`),u=n(t.fireSmoke),d=n(t.outletScorch),f=-1/0,p=!1,m=0,g=0,v=0,y=(e,t)=>{l.animate([{transform:`scale(${e})`}],{duration:t,easing:`cubic-bezier(.2,.8,.3,1)`,fill:`forwards`}),g=e},b=()=>{p||(p=!0,m=de,o.classList.add(`is-burning`),l.animate([{transform:`scale(0.15)`}],{duration:0,fill:`forwards`}),o.animate([{opacity:1}],{duration:150,fill:`forwards`}),y(fe,700),_(o,!1),v=window.setInterval(()=>{g<Y&&y(Math.min(Y,g+pe),900)},me))};h(o,`Fire! Tap to put it out`,()=>{p&&(--m,Z(u,3),m>0?y(Math.max(.45,g*.6),250):(p=!1,window.clearInterval(v),_(o,!0),y(0,300),o.animate([{opacity:0}],{duration:300,delay:150,fill:`forwards`}),window.setTimeout(()=>o.classList.remove(`is-burning`),500),Z(u,7),d.style.display=`inline`))}),_(o,!0),a(4e3,12e3,()=>{r.animate(J,{duration:380,easing:`linear`})}),h(e,`Sketchy wall outlet: poke it`,()=>{let e=performance.now();e-f<900||(f=e,s()?(c(r,[{opacity:1,transform:`scale(1.6)`}],{duration:0,fill:`forwards`}),setTimeout(()=>c(r,[{opacity:0}],{duration:0}),700)):(r.animate(J.map(e=>({...e,transform:String(e.transform).replace(/scale\(([\d.]+)\)/,(e,t)=>`scale(${t*2})`)})),{duration:520,easing:`linear`}),i.animate([{opacity:0},{opacity:.55,offset:.1},{opacity:.1,offset:.25},{opacity:.45,offset:.4},{opacity:0,offset:.55},{opacity:.3,offset:.7},{opacity:0}],{duration:600,easing:`steps(1, end)`}),window.setTimeout(b,300)))})}function Z(e,t){for(let n=0;n<t;n++){let t=document.createElementNS(ue,`circle`);t.setAttribute(`cx`,String(X.x+r(-10,10))),t.setAttribute(`cy`,String(X.y+r(-14,4))),t.setAttribute(`r`,String(r(4,7))),t.setAttribute(`fill`,n%2?`#8a8580`:`#b5b0aa`),t.setAttribute(`class`,`smoke-puff`),e.append(t),c(t,[{transform:`translate(0px, 0px) scale(0.6)`,opacity:.8},{transform:`translate(${r(-12,12)}px, ${r(-46,-28)}px) scale(${r(2,3)})`,opacity:0}],{duration:r(800,1300),delay:n*60,easing:`ease-out`}).finished.then(()=>t.remove())}}var Q=document.querySelector(`#stage`);if(Q){Q.innerHTML=e,l(Q.querySelector(`svg`)),le(),x(),he(),re(),z(ge);let r=n(t.hint);r.setAttribute(`aria-hidden`,`true`),m(()=>r.classList.add(`is-gone`))}var $=!1;function ge(){let e=n(t.hint),r=n(t.hintText);r.textContent=`Clean up this mess.`,r.setAttribute(`y`,`662`),n(t.hintSub).textContent=``,$||($=!0,h(e,`Clean up this mess`,async()=>{_(e,!0),S(),await V()})),_(e,!1)}