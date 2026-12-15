/**
 * Tenant (per-company) app configuration.
 *
 * Every company that uses SLAB gets one row in `company_app_config`. The app
 * deep-merges that row over DEFAULT_TENANT_CONFIG, so a company only stores
 * what differs from SLAB's own look and rules.
 */

export type AppStyle = 'game' | 'simple'

export interface TenantColors {
  /** Screen background (flat) */
  background: string
  /** Screen background gradient stops, top to bottom */
  backgroundGradient: [string, string, string]
  /** Cards and sheets on top of the background */
  surface: string
  /** Raised surfaces (pressed cards, inputs) */
  surfaceRaised: string
  /** Brand accent: active tab, XP, buttons */
  accent: string
  /** Translucent accent for fills behind accent text */
  accentSoft: string
  /** Hairline borders in the accent color */
  accentLine: string
  /** Text drawn on top of the accent color */
  onAccent: string
  text: string
  textMuted: string
  header: string
  tabBar: string
  danger: string
  success: string
}

export interface TenantTheme {
  /** Name shown in the app, e.g. "SLAB" */
  brandName: string
  /** Optional co-brand line, e.g. "SLAB x ACE" */
  cobrand: string | null
  logoUrl: string | null
  wordmarkUrl: string | null
  /** SLAB's own logo in one of the company's colors (Ace: its gold, ProTerra: its pink); null keeps SLAB's true white and orange */
  slabLogo?: string | null
  /** Status bar content over the header */
  statusBar: 'light' | 'dark'
  colors: TenantColors
  /**
   * How reps' pixel gear is branded. Nulls fall back to the brand name, its
   * first letters and the accent color.
   */
  gear: {
    /** Word in gear names, e.g. "Ace" in "Ace hoodie" */
    name: string | null
    /** Up to 4 letters printed across the back of tees, hoodies and varsities */
    letters: string | null
    /** Logo/trim color */
    primary: string | null
    /** Dark base color of branded gear */
    dark: string
  }
  /**
   * The AI/hype coach reps chat with. `fullName` is shown in the chat header; `spriteUrl` is a 4x2
   * pixel sheet on magenta (idle, blink, think A/B, four talk frames) that takes Marshall's place in
   * the game's chat and nav. Nulls keep Marshall's. `vaultTag` gives the coach their own card in the
   * Vault (with that line under their name), next to Marshall and Rylan; their published days fill it.
   */
  coach: { name: string; avatarUrl: string | null; fullName?: string | null; spriteUrl?: string | null; vaultTag?: string | null; vaultFirst?: boolean }
  /**
   * More top reps with their own Vault card after Marshall and Rylan (e.g. Ronin in Cade's app): a 4x2
   * sheet like the coach's and the line under their name. Their published days fill the card.
   */
  vaultGuests?: { name: string; tag?: string | null; spriteUrl: string }[]
  /** A green street sign at the top of the Lab's street (e.g. Sunderland Ln crossing Slab Ave) */
  streetSign?: { street: string; cross: string } | null
  /**
   * A whole-app look on top of the colors (tools/game/militia.js). 'military': stencil type, camo
   * top and nav bars, XP ranks from Recruit to General, military copy and free camo gear (Militia
   * Marketing, 2026-11-21). 'zak': warm blacks and cream, with an orange neon flicker on the logo
   * (tools/game/zak.js, Zak Kornfeld, 2026-12-08). Null keeps SLAB's own.
   */
  skin?: 'military' | 'zak' | null
  /** Default app style for reps of this company; reps may switch */
  appStyle: AppStyle
}

export interface StreakTier {
  days: number
  mult: number
}

export interface TenantFeatures {
  street: boolean
  vault: boolean
  vaultUnlockXp: number
  chatUnlockXp: number
  aiCoach: boolean
  rides: boolean
  bossFights: boolean
  bookTests: boolean
  rookieVet: boolean
  monthlyPrize: boolean
  /** The Library tab opens; false keeps it locked ("coming soon") while the company's library is being filled */
  library?: boolean
  /** The Library carries Ace's resource library, restyled in this company's colors (tools/game/cade.js) */
  aceLibrary?: boolean
  /** Extra rides this company's reps can unlock with XP, on top of the Segway and e-scooter (e.g. ['skateboard']) */
  extraRides?: string[]
  /** Extra gear this company's reps get free in the locker (e.g. ['tux', 'pencap'] for Cade) */
  extraGear?: string[]
  /** false switches off the screenshot/recording protection and email watermark for this company (on by default; components/common/CaptureGuard) */
  captureProtection?: boolean
  /** The street runs the company's own training videos instead of the standard SLAB levels */
  companyLessons: boolean
  /** Marshall's training videos on his page in the Vault (always on for reps with no company; Ace has them as its own) */
  marshallVideos?: boolean
  /** Reels play over muted gameplay with a title card and one-word captions (tools/game/reels_bg.js).
   *  On for every company (2026-11-28, after Cade's company tried it); a company can switch it off
   *  with features.reelsGameplay = false, and each rep can hide the footage under Tune */
  reelsGameplay?: boolean
  /** What the owner set in the Owner view's Training tab (required units and books, pass scores) */
  training?: Record<string, unknown> | null
  /** Rookies pick their summer start date and must pass off the Lab's required units before it (tools/game/summer.js) */
  summerPassOff?: boolean
  /** "Coming soon" stand-ins wherever content will go (Lab houses, Vault cards, Library rows), for a brand
   *  set up before any of its content exists (tools/game/zak.js) */
  placeholders?: boolean
  /** How many numbered lessons the company's course will have ("Module 8 · …" titles). Numbers with no video yet
   *  show as "Coming soon" houses in their spot, skipped on the path and left out of progress (Ace: 20, 2026-12-15) */
  plannedLessons?: number
  powerHour: { enabled: boolean; startHour: number; multiplier: number }
  streakTiers: StreakTier[]
  xp: {
    lesson: number
    askCoach: number
    askCoachDailyCap: number
    book: number
    bossFirstWin: number
    bossRematch: number
    vaultPerMinute: number
    vaultDailyCap: number
    libraryFirstOpen: number
  }
}

export type TabKey = 'lab' | 'vault' | 'chat' | 'leaderboard' | 'library'

export interface TenantLabels {
  tabs: Record<TabKey, string>
}

export interface TenantConfig {
  theme: TenantTheme
  features: TenantFeatures
  labels: TenantLabels
}

/** Any subset of a config, as stored in the database */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly unknown[] ? T[K] : T[K] extends object ? DeepPartial<T[K]> : T[K]
}

export type TenantConfigOverride = DeepPartial<TenantConfig>

/** Row shape of the `company_app_config` table */
export interface CompanyAppConfigRow {
  company_id: string
  theme: DeepPartial<TenantTheme> | null
  features: DeepPartial<TenantFeatures> | null
  labels: DeepPartial<TenantLabels> | null
  updated_at: string
}
