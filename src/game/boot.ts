import * as Notifications from 'expo-notifications'
import { supabase } from '../utils/supabase'
import { getNotificationPreferences } from '../services/notifications.service'
import { getCompanyLeaderboard } from '../services/stats.service'
import * as avatarService from '../services/avatar.service'
import type { TenantFeatures, TenantLabels, TenantTheme } from '../tenant'
import type { Company, UserProfile } from '../types'
import type { RepLook } from '../avatar'
import { gearBrand } from '../avatar'
import { loadVault, VaultData } from './vault'

/** The rep's plan, as my_plan() returns it (slabtech sql/solo-plans-migration.sql) */
export interface GamePlan {
  plan: 'pro' | 'free'
  source: 'company' | 'admin' | 'subscription' | 'free'
  status?: string | null
  trial_end?: string | null
  current_period_end?: string | null
  cancel_at_period_end?: boolean
  trial_available?: boolean
}

/**
 * The Free and Pro plans, ads and Throwdown Thursday are in the app but not open to reps yet.
 * While this is false only SLAB admins see them (and can test as a Free or Pro rep from their plan card);
 * every other rep's app is unchanged. Flip to true (with JOIN_LIVE in tools/game/login.js) to launch.
 */
const PLANS_LIVE = true

/** A house ad or sponsor spot for Free reps (slabtech sql/pro-perks-and-ads-migration.sql, managed at /ads) */
export interface GameAd {
  id: string
  sponsor: string | null
  title: string
  body: string
  cta: string
  /** an https link, 'pro' for the Go Pro sheet, or null for no button */
  url: string | null
  image: string | null
  weight: number
  /** the spots it may show in (board, vault, lesson, quiz, break, reward); empty = every spot */
  placements: string[]
  /** the sponsor's color, #rrggbb, or null for SLAB orange */
  accent: string | null
}

/** The ads running today; empty for Pro reps, and until the table exists */
export async function loadAds(plan: GamePlan | null, always = false): Promise<GameAd[]> {
  if (!always && (!plan || plan.plan !== 'free')) return []
  const { data, error } = await supabase.from('house_ads').select('*').eq('active', true).limit(40)
  if (error) return []
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Denver' })
  return ((data ?? []) as any[])
    .filter((a) => (!a.starts_on || a.starts_on <= today) && (!a.ends_on || a.ends_on >= today))
    .map((a) => ({
      id: a.id,
      sponsor: a.sponsor ?? null,
      title: a.title,
      body: a.body ?? '',
      cta: a.cta_label || 'Learn more',
      url: a.url === 'pro' || /^https:\/\//i.test(a.url ?? '') ? a.url : null,
      image: /^https:\/\//i.test(a.image_url ?? '') ? a.image_url : null,
      weight: a.weight ?? 1,
      // select('*') so the app keeps working before sql/ad-placements-migration.sql adds these
      placements: Array.isArray(a.placements) ? a.placements.filter((x: unknown) => typeof x === 'string') : [],
      accent: /^#[0-9a-f]{6}$/i.test(a.accent ?? '') ? a.accent : null,
    }))
}

export async function loadPlan(): Promise<GamePlan | null> {
  const { data, error } = await supabase.rpc('my_plan')
  if (error || !data || (data.plan !== 'pro' && data.plan !== 'free')) return null
  return data as GamePlan
}

const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL || 'https://www.slabtraining.com').replace(/\/$/, '')
import { voiceAvailable } from './voice'
import { encode as base64Encode } from 'base64-arraybuffer'
import { aceDeck } from './decks'

/**
 * Builds window.SLAB_APP, the data the game page (assets/game/game.html, built by
 * tools/game/build.py) starts from. Shapes match what the demo's code expects.
 */

export interface GameQuizItem {
  q: string
  o: string[]
  a: number
  e: string
}

export interface GameLesson {
  id: string
  title: string
  description: string | null
  status: 'done' | 'active' | 'locked'
  video: { type: 'youtube' | 'upload' | 'drive'; url: string | null; duration: number | null }
  /** A "Coming soon" stand-in for a numbered lesson with no video yet (features.plannedLessons), or a numbered
   *  video whose title ends in "Coming soon": never opens, skipped on the path and left out of progress */
  soon?: boolean
  quiz?: GameQuizItem[]
  passMark?: number
  /** The lesson's slides, to read without the video (./decks) */
  deck?: string
}

export interface GameUnit {
  title: string
  meta: string
  subs: GameLesson[]
}

export interface GameLeader {
  name: string
  streak: number
  xp: number
  you?: boolean
  look?: Partial<RepLook> | null
  /** Global leaderboard only: the rep's company, null for solo reps */
  company?: string | null
  /** Golden Doors won (rep_awards, set by SLAB admins on the website); 0 or missing for most reps */
  goldenDoors?: number
}

export interface GameBoot {
  me: {
    id: string
    name: string
    email: string | null
    xp: number
    streakDays: number
    roleLabel: string
    role: 'rep' | 'manager' | 'owner'
    level: 'rookie' | 'vet'
    companyName: string | null
    /** Not registered with a company: company features are locked and show why */
    solo: boolean
    /** SLAB admin: may switch which company the app shows (admin_switch_company) */
    superAdmin: boolean
    /** Every outfit, ride and limited item unlocked: super admins and merch managers */
    allGear: boolean
    /** Owners: the company's Billing page on the website (opens in the browser), else null */
    billingUrl: string | null
    look: Partial<RepLook> | null
    /** Golden Doors won (rep_awards): badge, shiny row, golden doorway and exclusive gear */
    goldenDoors: number
    /** The day the rep heads out for the summer (user_profiles.season_start_date, YYYY-MM-DD), or null */
    seasonStart: string | null
  }
  /** Free or Pro (tools/game/plan.js); null when the database has no my_plan() yet, which shows nothing */
  plan: GamePlan | null
  /** Ads for Free reps; empty for everyone else */
  ads: GameAd[]
  /** library: false keeps the Library tab locked while the company's library is being filled */
  features: { vaultUnlockXp: number; chatUnlockXp: number; monthlyPrize: boolean; companyLessons: boolean; library: boolean; aceLibrary: boolean; extraRides: string[]; extraGear: string[]; summerPassOff: boolean; throwdown: boolean; placeholders: boolean; bossXp: number; bossRematchXp: number }
  brand: {
    cobrand: string
    accent: string
    isAce: boolean
    logoUrl: string | null
    /** SLAB's logo tinted this color for the company, or null for its true colors */
    slabLogo: string | null
    /** Page background (the tenant theme's), so a company can run on pure black */
    background: string
    /** Company name for the opening splash (SLAB × their logo), set when the company has its own co-brand and logo */
    splash: string | null
    /** The company runs on a light background: the page swaps to its light theme (bridge.js) */
    light: boolean
    /** Text color on the light theme (the tenant theme's text) */
    ink: string
    /**
     * The coach in the chat and nav. `sprite` is their 4x2 sheet as a data URL (the page keys and
     * crops it on a canvas, which a remote image would taint), or null to keep Marshall.
     */
    coach: { name: string; fullName: string; sprite: string | null; vaultTag: string | null; vaultFirst: boolean }
    /** More top reps' Vault cards (theme.vaultGuests), each sheet a data URL like the coach's */
    vaultGuests: { name: string; tag: string | null; sprite: string }[]
    /** The green street sign at the top of the Lab's street, or null */
    streetSign: { street: string; cross: string } | null
    /** The company's whole-app skin (theme.skin, e.g. 'military'), or null for SLAB's own */
    skin: string | null
    /** Bottom-bar names that differ from SLAB's (labels.tabs), keyed by the page's tab ids */
    tabs: Partial<Record<'courses' | 'recordings' | 'chat' | 'leaderboard' | 'library', string>>
    gear: { name: string; letters: string; primary: string; dark: string }
  }
  /** Base URL for the Vault's audio pack (ends with /), or null when it isn't hosted yet */
  media: string | null
  /** Published days for the Vault (the pipeline's vault_days), or null to keep the pack in the app */
  vault: VaultData | null
  /** The Reels gameplay backgrounds' list (slab-pipeline backgrounds.py writes it to the public
   *  reel-backgrounds bucket): each reel plays a random one, muted, behind the rep's audio.
   *  null keeps the old Reels (features.reelsGameplay is off) */
  reelBackgrounds: string | null
  /** Filmed clips that play in Reels as they are (Marshall Clip 1-4; slabtech sql/reel-videos-migration.sql) */
  reelVideos: { id: string; title: string; duration: number | null; thumb: string | null }[]
  /** Which update the phone runs, shown under Sign out */
  build: string
  /** The phone can turn speech into chat text (src/game/voice.ts): the chat shows a mic */
  voice: boolean
  /** False when the company has no training of its own yet: every door on the street stays locked */
  labOpen: boolean
  /** The company's own lessons (only when features.companyLessons); otherwise the street keeps the standard levels */
  lessons: GameUnit[]
  /** Lessons the rep has finished, by the source id their XP was granted under */
  doneLessons: string[]
  /** Units whose boss the rep has beaten (boss_win XP source ids), so wins stay won after a reload */
  bossWins: string[]
  leaders: GameLeader[]
  /** Every rep in SLAB ranked by total XP (global_leaderboard), the rep always included; null if it couldn't load */
  globalLeaders: GameLeader[] | null
  /** Marshall's videos for his page in the Vault (Ace's training videos), grouped by playlist */
  vaultVideos: { title: string; videos: { id: string; title: string; duration: number | null }[] }[]
  /** The owner's Training tab settings, or null for the defaults */
  training: Record<string, unknown> | null
  /** The profile's notification switches: push is on when this phone has permission */
  notif: { push: boolean; company: boolean; platform: boolean; chat: boolean; streak: boolean; rank: boolean }
}

/** Lesson id -> where its video lives, kept natively so signed URLs are made on demand */
export type VideoIndex = Record<string, { type: 'youtube' | 'upload' | 'drive'; youtubeUrl?: string | null; storagePath?: string | null }>

/** The coach's sprite sheet as a data URL, or null (no sheet set, or it couldn't load: Marshall stays) */
async function loadCoachSprite(url: string | null | undefined): Promise<string | null> {
  if (!url) return null
  const res = await fetch(url)
  if (!res.ok) throw new Error(`coach sprite ${res.status}`)
  const type = res.headers.get('content-type')?.split(';')[0] || (/\.png$/i.test(url) ? 'image/png' : 'image/webp')
  return `data:${type};base64,${base64Encode(await res.arrayBuffer())}`
}

/** labels.tabs in the page's own tab ids, only the names that differ from SLAB's */
const PAGE_TAB_IDS = { lab: 'courses', vault: 'recordings', chat: 'chat', leaderboard: 'leaderboard', library: 'library' } as const
const SLAB_TAB_NAMES: Record<string, string> = { lab: 'The Lab', vault: 'The Vault', chat: 'Chat', leaderboard: 'Leaderboard', library: 'Library' }
function pageTabs(labels?: TenantLabels): GameBoot['brand']['tabs'] {
  const out: GameBoot['brand']['tabs'] = {}
  const tabs = (labels?.tabs ?? {}) as Record<string, unknown>
  for (const [k, id] of Object.entries(PAGE_TAB_IDS)) {
    const v = tabs[k]
    if (typeof v === 'string' && v.trim() && v !== SLAB_TAB_NAMES[k]) out[id] = v.trim().slice(0, 16)
  }
  return out
}

/** A light background (white, cream): the page runs its light theme */
function isLight(color: string): boolean {
  const m = /^#?([0-9a-f]{6})$/i.exec(color.trim())
  if (!m) return false
  const n = parseInt(m[1], 16)
  return 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 160
}

/** Sampled from the Ace logo */
const ACE_GOLD = '#daae5d'

const ROLE_LABELS: Record<UserProfile['role'], string> = {
  user: 'Rep',
  manager: 'Manager',
  company_admin: 'Owner',
  // SLAB admins own every company
  super_admin: 'Owner · SLAB admin',
}

/** The page's three views: rep, manager, owner */
const PAGE_ROLES: Record<UserProfile['role'], 'rep' | 'manager' | 'owner'> = {
  user: 'rep',
  manager: 'manager',
  company_admin: 'owner',
  super_admin: 'owner',
}

/** Ace runs its own library and prize; matched the same way the SQL seed matches it */
export const isAceCompany = (company: Company | null) =>
  !!company && (/^ace/i.test(company.slug || '') || /^ace/i.test(company.name || ''))

/** A Google Drive share link (video_type 'drive', kept in youtube_url) as Drive's embeddable player. The file has
 *  to be shared as "Anyone with the link"; the website's Training > Manage page says so (slabtech src/utils/driveVideo.ts) */
export function driveEmbedUrl(url: string): string | null {
  if (!/drive\.google\.com|docs\.google\.com/.test(url)) return null
  const m = url.match(/\/file\/d\/([\w-]{10,})/) || url.match(/[?&]id=([\w-]{10,})/)
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : null
}

/** Turns any YouTube link into an embeddable player URL */
export function youtubeEmbedUrl(url: string): string | null {
  const m =
    url.match(/[?&]v=([\w-]{6,})/) ||
    url.match(/youtu\.be\/([\w-]{6,})/) ||
    url.match(/youtube\.com\/(?:shorts|embed|live)\/([\w-]{6,})/)
  return m ? `https://www.youtube.com/embed/${m[1]}?playsinline=1&rel=0&modestbranding=1` : null
}

const LETTER_IDX = ['A', 'B', 'C', 'D']

/** The company's training as units of lessons: playlists in order, then anything not in a playlist */
/** The lesson's number from a "Module 8 · …" title */
const lessonNumber = (title: string) => {
  const m = String(title || '').match(/\bmodule\s*(\d+)/i)
  return m ? Number(m[1]) : null
}

/** Fills the numbers 1..planned that have no video with "Coming soon" stand-ins, each placed right after the lesson
 *  (or stand-in) numbered just below it, or before the one just above it */
function addComingSoon(units: GameUnit[], planned: number) {
  const at = (n: number) => {
    for (const u of units) { const i = u.subs.findIndex((s) => lessonNumber(s.title) === n); if (i >= 0) return { u, i } }
    return null
  }
  if (!units.some((u) => u.subs.some((s) => lessonNumber(s.title) != null))) return
  for (let n = 1; n <= planned; n++) {
    if (at(n)) continue
    const soon: GameLesson = { id: `soon-${n}`, title: `Module ${n} · Coming soon`, description: null, status: 'locked', soon: true, video: { type: 'drive', url: null, duration: null } }
    let below: { u: GameUnit; i: number } | null = null
    for (let k = n - 1; k >= 1 && !below; k--) below = at(k)
    if (below) { below.u.subs.splice(below.i + 1, 0, soon); continue }
    let above: { u: GameUnit; i: number } | null = null
    for (let k = n + 1; k <= planned + 50 && !above; k++) above = at(k)
    if (above) above.u.subs.splice(above.i, 0, soon)
  }
}

async function loadLessons(companyId: string, userId: string, planned?: number, ace = false): Promise<{ units: GameUnit[]; videos: VideoIndex; extras: GameUnit[] }> {
  const [videosRes, playlistsRes, completionsRes] = await Promise.all([
    supabase.from('training_videos').select('*').eq('company_id', companyId).order('created_at', { ascending: true }),
    supabase.from('training_playlists').select('id, name, created_at').eq('company_id', companyId).order('created_at', { ascending: true }),
    supabase.from('video_completions').select('video_id').eq('user_id', userId),
  ])
  const videos = (videosRes.data ?? []) as any[]
  if (!videos.length) return { units: [], videos: {}, extras: [] }

  const playlists = (playlistsRes.data ?? []) as any[]
  const done = new Set(((completionsRes.data ?? []) as any[]).map((c) => c.video_id))
  const videoIds = videos.map((v) => v.id)

  const [linksRes, questionsRes, settingsRes] = await Promise.all([
    playlists.length
      ? supabase.from('playlist_videos').select('playlist_id, video_id, position').in('playlist_id', playlists.map((p) => p.id)).order('position', { ascending: true })
      : Promise.resolve({ data: [] as any[] }),
    supabase.from('video_quiz_questions').select('*').in('video_id', videoIds).order('position', { ascending: true }),
    supabase.from('video_quiz_settings').select('video_id, passing_score').in('video_id', videoIds),
  ])

  const questionsByVideo = new Map<string, GameQuizItem[]>()
  for (const q of (questionsRes.data ?? []) as any[]) {
    const list = questionsByVideo.get(q.video_id) ?? []
    list.push({
      q: q.question_text,
      o: [q.option_a, q.option_b, q.option_c, q.option_d],
      a: Math.max(0, LETTER_IDX.indexOf(q.correct_answer)),
      e: '',
    })
    questionsByVideo.set(q.video_id, list)
  }
  const passScore = new Map<string, number>(((settingsRes.data ?? []) as any[]).map((s) => [s.video_id, s.passing_score]))

  const byId = new Map(videos.map((v) => [v.id, v]))
  const index: VideoIndex = {}
  const toLesson = (v: any): GameLesson => {
    index[v.id] = { type: v.video_type, youtubeUrl: v.youtube_url, storagePath: v.storage_path }
    const quiz = questionsByVideo.get(v.id)
    const lesson: GameLesson = {
      id: v.id,
      title: v.title,
      description: v.description ?? null,
      status: done.has(v.id) ? 'done' : 'locked',
      video: {
        type: v.video_type,
        url: !v.youtube_url ? null : v.video_type === 'youtube' ? youtubeEmbedUrl(v.youtube_url) : v.video_type === 'drive' ? driveEmbedUrl(v.youtube_url) : null,
        duration: v.duration ?? null,
      },
    }
    if (ace) lesson.deck = aceDeck(lessonNumber(v.title))
    // A numbered video titled "… · Coming soon" holds its spot as a stand-in under its real name until it's ready
    // (Ace's Module 2 had no audio, 2026-12-15): it never opens, like the ones addComingSoon makes
    if (lessonNumber(v.title) != null && /coming soon\s*$/i.test(v.title)) {
      lesson.soon = true
      lesson.status = 'locked'
      lesson.video = { ...lesson.video, url: null }
      return lesson
    }
    if (quiz?.length) {
      lesson.quiz = quiz
      lesson.passMark = Math.max(1, Math.ceil((quiz.length * (passScore.get(v.id) ?? 67)) / 100))
    }
    return lesson
  }

  let units: GameUnit[] = []
  const placed = new Set<string>()
  for (const p of playlists) {
    const subs = ((linksRes.data ?? []) as any[])
      .filter((l) => l.playlist_id === p.id && byId.has(l.video_id) && !placed.has(l.video_id))
      .map((l) => {
        placed.add(l.video_id)
        return toLesson(byId.get(l.video_id))
      })
    if (subs.length) units.push({ title: p.name, meta: '', subs })
  }
  const loose = videos.filter((v) => !placed.has(v.id)).map(toLesson)
  if (loose.length) units.push({ title: units.length ? 'More lessons' : 'Lessons', meta: '', subs: loose })

  // A numbered course (features.plannedLessons): the Lab is the "Module N" videos, and the company's other videos
  // (Ace: Marshall's pitch clips) stay in the Vault only, as they were before the course went in
  let extras: GameUnit[] = []
  if (planned && planned > 0) {
    const numbered = (s: GameLesson) => lessonNumber(s.title) != null
    extras = units.map((u) => ({ ...u, subs: u.subs.filter((s) => !numbered(s)) })).filter((u) => u.subs.length)
    if (extras.length === 1 && extras[0].title === 'More lessons') extras[0].title = 'Lessons'
    units = units.map((u) => ({ ...u, subs: u.subs.filter(numbered) })).filter((u) => u.subs.length)
    addComingSoon(units, Math.min(200, Math.floor(planned)))
  }

  // One path: everything done stays done, the first lesson left is up next, the rest wait their turn
  // ("Coming soon" stand-ins stay locked and are stepped over)
  let activeSet = false
  for (const u of units) {
    const real = u.subs.filter((s) => !s.soon).length
    u.meta = `${real} lesson${real === 1 ? '' : 's'}`
    for (const s of u.subs) {
      if (s.status === 'done' || s.soon) continue
      s.status = activeSet ? 'locked' : 'active'
      activeSet = true
    }
  }
  return { units, videos: index, extras }
}

/** Every rep in SLAB, ranked by total XP (slabtech sql/solo-mode-migration.sql) */
async function loadGlobalLeaders(): Promise<GameLeader[] | null> {
  const { data, error } = await supabase.rpc('global_leaderboard', { p_limit: 50 })
  if (error) {
    // Function not migrated yet: the page keeps the company board only
    console.warn('Global leaderboard unavailable:', error.message)
    return null
  }
  return ((data ?? []) as any[]).map((r) => ({
    name: r.name || 'Rep',
    streak: r.streak ?? 0,
    xp: r.total_xp ?? 0,
    you: !!r.is_me,
    look: r.look ?? null,
    company: r.company_name ?? null,
    // global_leaderboard carries the count inside the look (slabtech sql/golden-door-migration.sql)
    goldenDoors: Number(r.look?.goldenDoors) || 0,
  }))
}

/** Marshall's videos for reps outside Ace (Ace reps read them straight from their own library) */
async function loadMarshallVideos(): Promise<{ groups: GameBoot['vaultVideos']; videos: VideoIndex }> {
  const { data, error } = await supabase.rpc('marshall_videos')
  if (error) {
    console.warn("Marshall's videos unavailable:", error.message)
    return { groups: [], videos: {} }
  }
  const groups: GameBoot['vaultVideos'] = []
  const videos: VideoIndex = {}
  for (const v of (data ?? []) as any[]) {
    // Ace's numbered course ("Module N") belongs to the Lab, not Marshall's Videos (Alston, 2026-12-16)
    if (lessonNumber(v.title) != null) continue
    videos[v.id] = { type: v.video_type, youtubeUrl: v.youtube_url, storagePath: v.storage_path }
    let g = groups.find((x) => x.title === v.playlist)
    if (!g) groups.push((g = { title: v.playlist, videos: [] }))
    g.videos.push({ id: v.id, title: v.title, duration: v.duration ?? null })
  }
  return { groups, videos }
}

/** Marshall's videos marked for Reels; empty until reel-videos-migration.sql has run */
async function loadReelVideos(): Promise<{ list: GameBoot['reelVideos']; videos: VideoIndex }> {
  const { data, error } = await supabase.rpc('marshall_reel_videos')
  if (error) return { list: [], videos: {} }
  const videos: VideoIndex = {}
  const list: GameBoot['reelVideos'] = []
  for (const v of (data ?? []) as any[]) {
    videos[v.id] = { type: v.video_type, youtubeUrl: v.youtube_url, storagePath: v.storage_path }
    if (v.video_type === 'upload') list.push({ id: v.id, title: v.title, duration: v.duration ?? null, thumb: v.thumbnail_url ?? null })
  }
  return { list, videos }
}

/** Every lesson the rep has been paid XP for; the standard levels are granted under their titles */
/** Merch managers (slabtech sql/merch-managers.sql) get every outfit and ride like a SLAB super admin */
async function loadMerchManager(): Promise<boolean> {
  const { data, error } = await supabase.rpc('can_manage_merch')
  return !error && data === true
}

async function loadDoneLessons(userId: string): Promise<{ lessons: string[]; bosses: string[] }> {
  const { data } = await supabase.from('xp_events').select('reason, source_id').eq('user_id', userId).in('reason', ['lesson_complete', 'boss_win'])
  const rows = ((data ?? []) as any[]).filter((r) => r.source_id)
  return {
    lessons: rows.filter((r) => r.reason === 'lesson_complete').map((r) => r.source_id),
    bosses: [...new Set(rows.filter((r) => r.reason === 'boss_win').map((r) => r.source_id as string))],
  }
}

/** Golden Doors won, by user id (slabtech sql/golden-door-migration.sql); empty if not migrated yet */
async function loadGoldenDoors(ids: string[]): Promise<Map<string, number>> {
  if (!ids.length) return new Map()
  const { data, error } = await supabase.from('rep_awards').select('user_id, golden_doors').in('user_id', ids)
  if (error) return new Map()
  return new Map(((data ?? []) as any[]).filter((r) => r.golden_doors > 0).map((r) => [r.user_id, r.golden_doors as number]))
}

/** Company reps ranked by total XP, with their saved looks */
export async function loadLeaders(companyId: string, me: { id: string; name: string; xp: number; streak: number }): Promise<GameLeader[]> {
  const [board, xpRes] = await Promise.all([
    getCompanyLeaderboard(companyId),
    supabase.from('user_xp_totals').select('user_id, total_xp').eq('company_id', companyId),
  ])
  const xpBy = new Map(((xpRes.data ?? []) as any[]).map((r) => [r.user_id, r.total_xp as number]))
  const ids = Array.from(new Set([...board.map((b) => b.user_id), ...xpBy.keys()]))
  const [looks, doors, proRes] = await Promise.all([
    avatarService.getLooks(ids).catch(() => ({} as Record<string, Partial<RepLook>>)),
    loadGoldenDoors(ids).catch(() => new Map<string, number>()),
    // Reps paying for Pro themselves carry a PRO chip (slabtech sql/solo-plans-migration.sql); none until it runs
    supabase.rpc('pro_reps', { p_ids: ids.slice(0, 500) }),
  ])
  const pro = new Set<string>(Array.isArray(proRes.data) ? (proRes.data as string[]) : [])

  const leaders: GameLeader[] = []
  const seen = new Set<string>()
  for (const b of board) {
    if (b.user_id === me.id || seen.has(b.user_id)) continue
    seen.add(b.user_id)
    leaders.push({
      name: b.display_name || (b.email ? b.email.split('@')[0] : 'Rep'),
      streak: b.current_streak ?? 0,
      xp: xpBy.get(b.user_id) ?? 0,
      look: pro.has(b.user_id) ? ({ ...(looks[b.user_id] ?? {}), pro: true } as any) : looks[b.user_id] ?? null,
      goldenDoors: doors.get(b.user_id) ?? 0,
    })
  }
  // The top reps, and always the rep themselves (the page needs their row even when they're far down)
  const top = leaders.sort((a, b) => b.xp - a.xp).slice(0, 29)
  return [...top, { name: me.name, streak: me.streak, xp: me.xp, you: true }]
}

async function loadNotif(userId: string): Promise<GameBoot['notif']> {
  const [perm, prefs] = await Promise.all([
    Notifications.getPermissionsAsync().catch(() => null),
    getNotificationPreferences(userId).catch(() => null),
  ])
  return {
    push: perm?.status === 'granted',
    company: prefs?.company_alerts ?? true,
    platform: prefs?.updates ?? true,
    chat: prefs?.chats ?? true,
    streak: prefs?.streak_reminders ?? false,
    rank: prefs?.rank_alerts ?? true,
  }
}

export async function buildGameBoot(args: {
  userId: string
  email: string | null
  profile: UserProfile | null
  company: Company | null
  theme: TenantTheme
  features: TenantFeatures
  /** The company's labels (bottom-bar names); missing keeps SLAB's */
  labels?: TenantLabels
  totalXp: number
  streakDays: number
  look: Partial<RepLook> | null
  media: string | null
  build: string
  /** Told which loads are still out each time one starts or ends (GameScreen shows them if start-up drags) */
  onPending?: (labels: string[]) => void
}): Promise<{ boot: GameBoot; videos: VideoIndex }> {
  const { userId, email, profile, company, theme, features } = args
  const out = new Map<string, number>()
  const report = () => args.onPending?.([...out.keys()])
  const track = <T,>(label: string, p: Promise<T>): Promise<T> => {
    out.set(label, (out.get(label) ?? 0) + 1)
    report()
    return p.finally(() => {
      const n = (out.get(label) ?? 1) - 1
      if (n > 0) out.set(label, n)
      else out.delete(label)
      report()
    })
  }
  const name = profile?.display_name || profile?.full_name || (email ? email.split('@')[0] : 'Rep')
  const ace = isAceCompany(company)
  // No company: the Vault, Ask Marshall, Marshall's videos and the global leaderboard; the rest stays locked
  const solo = !company
  // Marshall's videos: reps with no company, and companies given them (features.marshallVideos, e.g. ProTerra)
  const marshallVids = solo || (!ace && !!features.marshallVideos)
  const gear = gearBrand(theme)
  const meRow: GameLeader = { name, streak: args.streakDays, xp: args.totalXp, you: true }

  const guestList = !ace && Array.isArray(theme.vaultGuests) ? theme.vaultGuests.filter((g) => g && typeof g.name === 'string' && typeof g.spriteUrl === 'string') : []
  const [lessons, leaders, doneLessons, notif, vault, globalLeaders, soloVideos, myDoors, coachSprite, guestSprites, merchManager, plan, reelVids] = await Promise.all([
    // Ace's training videos are Marshall's: they play from his page in the Vault even while the street runs the standard levels
    company && (features.companyLessons || ace) ? track('Lessons', loadLessons(company.id, userId, features.plannedLessons, ace).catch(() => ({ units: [], videos: {}, extras: [] as GameUnit[] }))) : Promise.resolve({ units: [], videos: {}, extras: [] as GameUnit[] }),
    company
      ? track('Leaderboard', loadLeaders(company.id, { id: userId, name, xp: args.totalXp, streak: args.streakDays }).catch(() => [meRow]))
      : Promise.resolve([meRow]),
    track('Your progress', loadDoneLessons(userId).catch(() => ({ lessons: [] as string[], bosses: [] as string[] }))),
    track('Notifications', loadNotif(userId)),
    track('The Vault', loadVault(ace).catch(() => null)),
    track('SLAB leaderboard', loadGlobalLeaders().catch(() => null)),
    marshallVids ? track("Marshall's videos", loadMarshallVideos().catch(() => ({ groups: [], videos: {} }))) : Promise.resolve({ groups: [], videos: {} }),
    track('Golden doors', loadGoldenDoors([userId]).catch(() => new Map<string, number>())),
    track('Coach', loadCoachSprite(theme.coach.spriteUrl).catch((e) => {
      console.warn('Coach sprite unavailable:', e?.message)
      return null
    })),
    track('Vault guests', Promise.all(guestList.map((g) => loadCoachSprite(g.spriteUrl).catch(() => null)))),
    profile?.role === 'super_admin' ? Promise.resolve(false) : track('Merch', loadMerchManager().catch(() => false)),
    track('Your plan', loadPlan().catch(() => null)),
    track('Reels', loadReelVideos().catch(() => ({ list: [], videos: {} as VideoIndex }))),
  ])
  const vaultGuests = guestList
    .map((g, i) => ({ name: g.name, tag: g.tag ?? null, sprite: guestSprites[i] }))
    .filter((g): g is { name: string; tag: string | null; sprite: string } => !!g.sprite)
  const sign = theme.streetSign
  const streetSign = sign && typeof sign.street === 'string' && typeof sign.cross === 'string' ? { street: sign.street, cross: sign.cross } : null
  const goldenDoors = myDoors.get(userId) ?? 0
  const meLeader = leaders.find((l) => l.you)
  if (meLeader) meLeader.goldenDoors = goldenDoors

  return {
    videos: { ...lessons.videos, ...soloVideos.videos, ...reelVids.videos },
    boot: {
      me: {
        id: userId,
        name,
        email,
        xp: args.totalXp,
        streakDays: args.streakDays,
        roleLabel: ROLE_LABELS[profile?.role ?? 'user'] ?? 'Rep',
        // Solo shows exactly what a rep without a company sees, even to a SLAB admin
        role: solo ? 'rep' : PAGE_ROLES[profile?.role ?? 'user'] ?? 'rep',
        level: profile?.level === 'vet' ? 'vet' : 'rookie',
        companyName: company?.name ?? null,
        solo,
        superAdmin: profile?.role === 'super_admin',
        allGear: profile?.role === 'super_admin' || merchManager,
        billingUrl:
          !solo && company?.slug && (profile?.role === 'company_admin' || profile?.role === 'super_admin')
            ? `${SITE_URL}/c/${company.slug}/billing`
            : null,
        look: args.look,
        goldenDoors,
        seasonStart: typeof profile?.season_start_date === 'string' ? profile.season_start_date.slice(0, 10) : null,
      },
      plan: PLANS_LIVE || profile?.role === 'super_admin' ? plan : null,
      // admins get the ads too, so they can see them when they test as a Free rep
      ads: PLANS_LIVE || profile?.role === 'super_admin' ? await track('Ads', loadAds(plan, profile?.role === 'super_admin').catch(() => [])) : [],
      features: {
        // Solo reps have no lessons to earn XP from, so their Vault is open from the start
        vaultUnlockXp: solo ? 0 : features.vaultUnlockXp,
        chatUnlockXp: features.chatUnlockXp,
        // what a boss win pays (the server grants the same amount), so the win card says it (tools/game/labbosses.js)
        bossXp: features.xp.bossFirstWin,
        bossRematchXp: features.xp.bossRematch,
        // Ace runs the monthly prize even if its config row predates the switch
        monthlyPrize: features.monthlyPrize || ace,
        companyLessons: !!features.companyLessons,
        throwdown: PLANS_LIVE || profile?.role === 'super_admin',
        // Solo reps' Library is locked by the solo rules instead
        library: features.library !== false,
        aceLibrary: !!features.aceLibrary,
        extraRides: Array.isArray(features.extraRides) ? features.extraRides.filter((r) => typeof r === 'string') : [],
        extraGear: Array.isArray(features.extraGear) ? features.extraGear.filter((r) => typeof r === 'string') : [],
        // Rookies pick the day they head out for the summer and must pass off the Lab before it (tools/game/summer.js)
        summerPassOff: !solo && !!features.summerPassOff,
        // "Coming soon" stand-ins for a brand with no content yet (tools/game/zak.js)
        placeholders: !solo && !ace && !!features.placeholders,
      },
      brand: {
        cobrand: theme.cobrand || theme.brandName,
        accent: theme.colors.accent,
        isAce: ace,
        logoUrl: theme.logoUrl,
        background: theme.colors.background,
        slabLogo: theme.slabLogo ?? null,
        // Companies set up with their own co-brand and logo (company_app_config) open on SLAB × their logo, like Ace
        splash: !solo && !ace && theme.cobrand && theme.logoUrl ? (company?.name ?? theme.brandName) : null,
        light: !ace && isLight(theme.colors.background),
        ink: theme.colors.text,
        coach: { name: theme.coach.name, fullName: theme.coach.fullName || theme.coach.name, sprite: ace ? null : coachSprite, vaultTag: ace ? null : theme.coach.vaultTag ?? null, vaultFirst: !ace && !!theme.coach.vaultFirst },
        vaultGuests,
        streetSign: ace ? null : streetSign,
        skin: ace || solo ? null : theme.skin ?? null,
        tabs: ace || solo ? {} : pageTabs(args.labels),
        // Ace gear is always the gold of the Ace logo, whatever colors the company record carries
        gear: { name: gear.name, letters: gear.letters.join(''), primary: ace ? ACE_GOLD : gear.primary, dark: gear.dark },
      },
      media: args.media,
      vault,
      reelBackgrounds: !features.reelsGameplay ? null : supabase.storage.from('reel-backgrounds').getPublicUrl('manifest.json').data.publicUrl,
      reelVideos: reelVids.list,
      build: args.build,
      voice: voiceAvailable(),
      // The street opens once a company's own lessons are in. Ace's standard levels are filler for now,
      // so Ace stays locked too until its lessons are plugged in (Duncan, 2026-11-05).
      // Solo reps always have it: their three courses are built into the game (tools/game/solo.js)
      labOpen: solo || (!!features.companyLessons && lessons.units.length > 0),
      lessons: features.companyLessons ? lessons.units : [],
      vaultVideos: ace
        ? (features.plannedLessons ? lessons.extras : lessons.units).map((u) => ({ title: u.title, videos: u.subs.filter((v) => !v.soon && lessonNumber(v.title) == null).map((v) => ({ id: v.id, title: v.title, duration: v.video.duration })) })).filter((g) => g.videos.length)
        : soloVideos.groups,
      doneLessons: doneLessons.lessons,
      bossWins: doneLessons.bosses,
      leaders,
      globalLeaders,
      training: features.training ?? null,
      notif,
    },
  }
}
