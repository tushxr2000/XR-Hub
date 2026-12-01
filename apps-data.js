// =========================================================================
// XR-Hub App Catalog — Add or update apps here without editing index.html
// =========================================================================

const BEATXR_SITAR_SVG = `
<svg viewBox="0 0 108 108" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgWash" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#2E1065"/>
      <stop offset="45%" stop-color="#6D28D9"/>
      <stop offset="80%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#E9D5FF"/>
    </linearGradient>
    <radialGradient id="bloom1" cx="24%" cy="22%" r="60%">
      <stop offset="0%" stop-color="#F3E8FF" stop-opacity="0.88"/>
      <stop offset="55%" stop-color="#D8B4FE" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#C084FC" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bloom2" cx="80%" cy="80%" r="58%">
      <stop offset="0%" stop-color="#C084FC" stop-opacity="0.8"/>
      <stop offset="60%" stop-color="#9333EA" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#4C1D95" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="108" height="108" fill="url(#bgWash)"/>
  <rect width="108" height="108" fill="url(#bloom1)"/>
  <rect width="108" height="108" fill="url(#bloom2)"/>
  <g transform="rotate(42 54 54)">
    <path d="M51.5 25.5 C51.5 23.3 52.6 22.2 54 22.2 C55.4 22.2 56.5 23.3 56.5 25.5 L57.4 58.6 C63.4 61.5 66.6 66.7 66.3 72.4 C66 78.5 60.9 83.2 54 83.2 C47.1 83.2 42 78.5 41.7 72.4 C41.4 66.7 44.6 61.5 50.6 58.6 Z" fill="#FFFFFF"/>
    <path d="M56 28.5 L62 27 L62.4 28.7 L56.2 30 Z M56.2 33.2 L62.2 31.8 L62.6 33.5 L56.4 34.7 Z M52 30.5 L46 29.1 L45.6 30.8 L51.8 32 Z M51.8 35.3 L46.2 34.1 L45.8 35.8 L51.6 36.8 Z" fill="#F3E8FF"/>
    <path d="M50 37 Q54 38.4 58 37 M49.8 42 Q54 43.4 58.2 42 M49.7 47 Q54 48.4 58.3 47 M49.6 52 Q54 53.4 58.4 52 M49.5 57 Q54 58.4 58.5 57" stroke="#6D28D9" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <rect x="49" y="71.2" width="10" height="2.6" rx="1" fill="#5B21B6"/>
    <path d="M52.8 26.5 L52.8 81 M54 26 L54 81.2 M55.2 26.5 L55.2 81" stroke="#4C1D95" stroke-width="0.65" opacity="0.7"/>
  </g>
</svg>`;

const FUTURE_ICON_SVG = (emoji, c1, c2) => `
<svg viewBox="0 0 108 108" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g_${emoji.codePointAt(0)}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="108" height="108" fill="url(#g_${emoji.codePointAt(0)})"/>
  <text x="54" y="64" font-size="40" text-anchor="middle">${emoji}</text>
</svg>`;

window.XRHUB_APPS = [
  {
    id: "beat-xr",
    featured: true,
    name: "BEAT-XR",
    status: "LIVE",
    category: "Music & Audio",
    version: "v2.0.0",
    buildCode: 7,
    releaseDate: "December 2026",
    platform: "Android 7.0+ (API 24–36)",
    size: "18 MB",
    packageId: "com.mtushxr.player",
    tagline: "Ad-free global music player, Creator Studio publishing platform, and AES-256 encrypted offline vault.",
    downloadUrl: "downloads/BEAT-XR-v2.0.0-debug.apk",
    fileName: "BEAT-XR-v2.0.0-debug.apk",
    sha256: "",
    iconSvg: BEATXR_SITAR_SVG,
    highlights: [
      "3-layer parallel search across Deezer, iTunes 30s previews, Audius, Radio Browser, Internet Archive & local files",
      "Creator Studio: PBKDF2-SHA512 accounts to upload & publish your own songs and albums",
      "Typo-tolerant search with artist:, album:, and tag: filters + sort & scope chips",
      "Unlimited Offline Vault with Media3 ExoPlayer background playback & sleep timer",
      "Fluid-purple snake-rope launch intro & watercolor Indian sitar adaptive icon",
      "AES-256-GCM Hardware Keystore encryption, 4-digit PIN lock, Screen Shield & instant EN/ES UI"
    ],
    permissions: [
      "READ_MEDIA_AUDIO / READ_EXTERNAL_STORAGE — Scan and play local MP3, FLAC, WAV, and M4A files.",
      "INTERNET — Stream global open catalogs, 30s official previews, and live country radio.",
      "FOREGROUND_SERVICE_MEDIA_PLAYBACK & POST_NOTIFICATIONS — Uninterrupted background playback and media controls."
    ],
    changelog: [
      "v2.0.0 — Added Creator Studio (secure Sign Up / Log In, upload songs & albums, community feed, safety reporting), flexible search filters (artist:, album:, tag:), sort toggle, and Room v3 migration.",
      "v1.3.0 — Introduced 3-layer Discovery/Identity/Stream architecture with Deezer & iTunes 30s preview shelves, ISRC deduplication, Room stream caching, and remote kill switch.",
      "v1.2.0 — Rebranded to BEAT-XR with fluid-purple snake-rope intro animation, liquid-purple header, and watercolor Indian sitar icon.",
      "v1.1.1 — Added local + online unified search, recent search chips, and smart related-track queues."
    ]
  },
  {
    id: "xr-studio-tools",
    featured: false,
    name: "XR-Studio Notes",
    status: "COMING SOON",
    category: "Productivity",
    version: "In Design",
    buildCode: 0,
    releaseDate: "2027 Roadmap",
    platform: "Android 8.0+",
    size: "TBA",
    packageId: "com.xrhub.notes",
    tagline: "Private encrypted creative workspace for songwriters, lyrics, voice memos, and beat ideas.",
    downloadUrl: "",
    fileName: "",
    sha256: "",
    iconSvg: FUTURE_ICON_SVG("✦", "#312e81", "#7c3aed"),
    highlights: [
      "Hardware-encrypted local lyrics & idea vault",
      "Instant voice-memo capture linked to BEAT-XR projects",
      "100% offline-first, zero ads, bilingual EN/ES"
    ],
    permissions: ["To be announced before first beta release."],
    changelog: ["Currently in early architecture & UX planning on XR-Hub."]
  },
  {
    id: "xr-utility-suite",
    featured: false,
    name: "Next XR-Hub App",
    status: "COMING SOON",
    category: "Utilities",
    version: "Planned",
    buildCode: 0,
    releaseDate: "2027 Roadmap",
    platform: "Android & Web",
    size: "TBA",
    packageId: "com.xrhub.next",
    tagline: "Future native apps built under the XR-Hub studio will appear here automatically with verified downloads.",
    downloadUrl: "",
    fileName: "",
    sha256: "",
    iconSvg: FUTURE_ICON_SVG("⚡", "#581c87", "#db2777"),
    highlights: [
      "Clean Jetpack Compose & Material 3 craftsmanship",
      "Verified APK checksums & transparent permissions",
      "Direct downloads + Google Play releases"
    ],
    permissions: ["Minimal permissions required per app."],
    changelog: ["Add any new app to apps-data.js to publish it instantly on XR-Hub."]
  }
];
