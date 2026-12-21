import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View, Text, StyleSheet, Linking, TouchableOpacity, AppState } from 'react-native'
import * as Notifications from 'expo-notifications'
import { WebView, WebViewMessageEvent } from 'react-native-webview'
import type { ShouldStartLoadRequest } from 'react-native-webview/lib/WebViewTypes'
import * as Haptics from 'expo-haptics'
import { otaStatus } from '../utils/otaUpdates'
import { useNavigation } from '@react-navigation/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAuth } from '../context/AuthContext'
import { useTenant, useTenantTheme, useFeatures, useLabels } from '../tenant'
import { useXp } from '../xp'
import { useMyLook } from '../avatar'
import type { RepLook } from '../avatar'
import { supabase } from '../utils/supabase'
import { grantXp } from '../services/xp.service'
import { markVideoComplete } from '../services/training.service'
import { askCoachWithClips, isCoachConnected } from '../services/coach.service'
import { loadVaultDay, loadVaultLines } from './vault'
import { startListening, stopListening } from './voice'
import { buildGameBoot, driveEmbedUrl, isAceCompany, loadLeaders, loadPlan, VideoIndex, youtubeEmbedUrl } from './boot'
import { deleteMyAccount, openPlanBilling, openProCheckout, throwdown } from '../services/plan.service'
import { sendRankAlertPushes, takeUnseenRankAlerts } from '../services/rankAlerts.service'
import { prepareGameFiles } from './files'
import DeckReader, { type Deck } from './DeckReader'
import { isDeckUrl } from './decks'
import * as owner from './owner'
import * as notifs from '../services/notifications.service'
import { applyAppIcon, companyIconName, proIconWanted, setProIcon, PRO_ICON } from '../utils/appIcon'
import { useLaunchCurtain } from '../launch/LaunchCurtain'

/** Optional remote home for the Vault audio (ending in /); by default it plays from the copy in the app */
const MEDIA_URL = process.env.EXPO_PUBLIC_VAULT_MEDIA_URL || null

/** Runs in every frame: lets the page pause a Drive or YouTube video (tools/game/bridge.js pauseLessonVideo) */
const PAUSE_LISTENER = `(function () {
  if (window === window.top) return;
  window.addEventListener('message', function (e) {
    if (e.data !== 'slab-pause' || e.source !== window.top) return;
    var v = document.querySelectorAll('video');
    for (var i = 0; i < v.length; i++) v[i].pause();
    if (v.length) window.top.postMessage('slab-paused', '*');
  });
})(); true;`

const HAPTICS: Record<string, () => Promise<void>> = {
  tap: () => Haptics.selectionAsync(),
  right: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  wrong: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
  success: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  hit: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
  big: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
  // SLAB Slots: a light tick while the reels spin, a hard thunk as each one stops
  tick: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  thunk: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid),
}

/** The page's notification switches -> notification_preferences columns */
const NOTIF_COLUMNS: Record<string, keyof notifs.NotificationPreferences> = {
  company: 'company_alerts',
  platform: 'updates',
  chat: 'chats',
  streak: 'streak_reminders',
  rank: 'rank_alerts',
}

/** Rank-drop pushes the rep tapped that have already opened the leaderboard */
const openedRankPushes = new Set<string>()

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * The game: the Ace x SLAB demo running in a web view (assets/game/game.html, built from the demo by
 * tools/game/build.py), started with the rep's real data and answering its requests natively:
 * XP grants, lesson videos, Ask Marshall, saving the rep, settings.
 */
export default function GameScreen() {
  const navigation = useNavigation<any>()
  const { user, profile, company, signOut, refreshProfile } = useAuth()
  const theme = useTenantTheme()
  const labels = useLabels()
  const features = useFeatures()
  const { ready: tenantReady } = useTenant()
  const { totalXp, streakDays, xpLoaded, refreshXp } = useXp()
  const { savedLook, hasLook, saveLook } = useMyLook()

  const insets = useSafeAreaInsets()
  const webRef = useRef<WebView>(null)
  const videosRef = useRef<VideoIndex>({})
  const [pageUri, setPageUri] = useState<string | null>(null)
  const [dirUri, setDirUri] = useState<string | null>(null)
  const [bootScript, setBootScript] = useState<string | null>(null)
  const [failed, setFailed] = useState<string | null>(null)
  const curtain = useLaunchCurtain()
  // Bumped by Try again / Retry to run start-up again
  const [attempt, setAttempt] = useState(0)
  // The start data's loads still out (buildGameBoot onPending), for the Still loading panel
  const [pendingLoads, setPendingLoads] = useState<string[]>([])

  // The page and the Vault pack ship inside the app (and with each over-the-air update)
  useEffect(() => {
    if (pageUri) return
    let live = true
    prepareGameFiles()
      .then(({ pageUri: page, dirUri: dir }) => {
        if (!live) return
        setDirUri(dir)
        setPageUri(page)
      })
      .catch((err) => live && setFailed(String(err?.message || err)))
    return () => {
      live = false
    }
  }, [attempt])

  // Start data, built once per sign-in (and per company a SLAB admin switches to) after XP and the
  // rep's look are known
  const ready = !!user?.id && xpLoaded && hasLook !== null && tenantReady
  const bootFor = useRef<string | null>(null)
  const bootKey = `${user?.id}:${company?.id ?? 'none'}`
  useEffect(() => {
    if (!ready || !user?.id || bootFor.current === bootKey) return
    bootFor.current = bootKey
    const key = bootKey
    buildGameBoot({
      onPending: (labels) => {
        if (bootFor.current === key) setPendingLoads(labels)
      },
      userId: user.id,
      email: user.email ?? null,
      profile,
      company,
      theme,
      features,
      labels,
      totalXp,
      streakDays,
      // The saved look as is, so gear only the game page draws (Militia kit and the like) survives
      look: hasLook ? savedLook : null,
      media: MEDIA_URL,
      build: otaStatus(),
    })
      .then(({ boot, videos }) => {
        // A Retry started a fresh build meanwhile: that one wins
        if (bootFor.current !== key) return
        videosRef.current = videos
        // </script> can't appear inside the injected JSON, so escape "<"
        setBootScript(`window.SLAB_APP = ${JSON.stringify({ ...boot, nativeCurtain: true }).replace(/</g, '\\u003c')}; true;`)
      })
      .catch((err) => {
        if (bootFor.current === key) setFailed(String(err?.message || err))
      })
  }, [ready, bootKey, attempt])

  // SLAB × the company stays up while the page is built and loads (on launch, after signing in, and when
  // a SLAB admin switches company); the page says when it has painted ('ready') and the curtain parts.
  // tools/game/bridge.js skips the page's own opening when APP.nativeCurtain is set.
  const readyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    if (!bootScript) setPageLive(false)
    if (bootScript || failed) return
    if (readyTimer.current) clearTimeout(readyTimer.current)
    readyTimer.current = null
    curtain.hold()
  }, [bootScript, failed])
  useEffect(() => {
    if (failed) curtain.release()
  }, [failed])
  useEffect(() => () => { if (readyTimer.current) clearTimeout(readyTimer.current) }, [])
  const [pageLive, setPageLive] = useState(false)
  const pageReady = useCallback(() => {
    if (readyTimer.current) clearTimeout(readyTimer.current)
    readyTimer.current = null
    setPageLive(true)
    // Once the curtain starts parting the page carries on (the owner's "Where to?", onboarding)
    const open = () => webRef.current?.injectJavaScript('window.__appCurtainOpen && window.__appCurtainOpen(); true;')
    // After a Retry the curtain is long gone: carry on at once
    if (curtain.showing()) curtain.release(open)
    else open()
  }, [curtain])

  // The lesson slides being read; the page hears back when they close
  const [deck, setDeck] = useState<Deck | null>(null)
  const deckClosed = useRef<(() => void) | null>(null)
  // Start-up taking longer than the curtain holds (LaunchCurtain MAX_HOLD_MS, 12s) left reps looking at a
  // blank screen until it caught up (Forge, 2026-12-16). Past that, say what it's still waiting on and
  // offer a Retry, so a screenshot tells us which step is slow.
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    setSlow(false)
    if (pageLive || failed) return
    const t = setTimeout(() => setSlow(true), SLOW_MS)
    return () => clearTimeout(t)
  }, [pageLive, failed, attempt])
  const retry = () => {
    setSlow(false)
    setFailed(null)
    if (pageUri && bootScript) {
      // The page is in but never said it painted: load it again
      webRef.current?.reload()
      setAttempt((n) => n + 1)
      return
    }
    bootFor.current = null
    setPendingLoads([])
    setBootScript(null)
    setAttempt((n) => n + 1)
  }
  const waitingOn: string[] = []
  if (!user?.id) waitingOn.push('Signing in')
  if (!xpLoaded) waitingOn.push('Your XP')
  if (hasLook === null) waitingOn.push('Your rep')
  if (!tenantReady) waitingOn.push('Company settings')
  if (!pageUri) waitingOn.push('App files')
  if (ready && !bootScript) waitingOn.push(...(pendingLoads.length ? pendingLoads : ['Your data']))
  if (pageUri && bootScript && !pageLive) waitingOn.push('Drawing the page')

  // Leaving the game screen turns the chat mic off
  useEffect(() => () => stopListening(), [])

  // The home screen icon follows the company (Ace gets the gold Ace logo)
  useEffect(() => {
    if (!tenantReady) return
    const named = companyIconName(company, features)
    if (named) applyAppIcon(named)
    else proIconWanted().then((pro) => applyAppIcon(pro ? PRO_ICON : null))   // solo Pro rep's own pick (plan.js)
  }, [tenantReady, company?.id, (features as { appIcon?: string | null }).appIcon])

  // Keep the build line under Sign out current while update checks run
  useEffect(() => {
    if (!bootScript) return
    const t = setInterval(() => {
      webRef.current?.injectJavaScript(`window.APP_BUILD = ${JSON.stringify(otaStatus())}; true;`)
    }, 4000)
    return () => clearInterval(t)
  }, [bootScript])

  const sendEvent = useCallback((type: string, data: unknown) => {
    webRef.current?.injectJavaScript(`window.__appEvent && window.__appEvent(${JSON.stringify(type)}, ${JSON.stringify(data ?? null).replace(/</g, '\\u003c')}); true;`)
  }, [])

  // Leaderboard rank drops (slabtech sql/rank-drop-alerts-migration.sql): the ones the rep hasn't seen
  // slide down as a banner when the page is up, when they come back to the app, and when a rank-drop push
  // lands while the app is open (its system banner stays quiet, the page shows it instead)
  useEffect(() => {
    if (!pageLive || !user?.id) return
    const check = () => {
      takeUnseenRankAlerts().then((alerts) => { if (alerts.length) sendEvent('rankDrop', alerts) }).catch(() => {})
    }
    const openBoard = (r: Notifications.NotificationResponse | null) => {
      if (!r) return
      const id = r.notification.request.identifier
      const data = r.notification.request.content.data as Record<string, unknown> | undefined
      // (the launch tap can be remembered across launches; only a fresh one opens the board)
      if (data?.type !== 'rank_alerts' || openedRankPushes.has(id) || Date.now() - r.notification.date > 10 * 60000) return
      openedRankPushes.add(id)
      sendEvent('tab', 'leaderboard')
    }
    notifs.showInApp('rank_alerts', true)
    check()
    Notifications.getLastNotificationResponseAsync().then(openBoard).catch(() => {})
    const received = Notifications.addNotificationReceivedListener((n) => {
      if ((n.request.content.data as Record<string, unknown> | undefined)?.type === 'rank_alerts') check()
    })
    const tapped = Notifications.addNotificationResponseReceivedListener(openBoard)
    const app = AppState.addEventListener('change', (st) => { if (st === 'active') check() })
    return () => {
      notifs.showInApp('rank_alerts', false)
      received.remove()
      tapped.remove()
      app.remove()
    }
  }, [pageLive, user?.id, sendEvent])

  // Car Mode (tools/game/plan.js): tell the page when the app leaves the screen and comes back.
  // The page stops a Free rep's audio; a Pro rep's keeps playing.
  const carNudgeDay = useRef<string | null>(null)
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => {
      if (st === 'background') webRef.current?.injectJavaScript('window.__planBackground && window.__planBackground(); true;')
      else if (st === 'active') webRef.current?.injectJavaScript('window.__planForeground && window.__planForeground(); window.__tdForeground && window.__tdForeground(); true;')
    })
    return () => sub.remove()
  }, [])

  const reply = useCallback((id: number, ok: boolean, result: unknown) => {
    const payload = JSON.stringify(result ?? null).replace(/</g, '\\u003c')
    webRef.current?.injectJavaScript(`window.__appReply && window.__appReply(${id}, ${ok}, ${payload}); true;`)
  }, [])

  const handle = useCallback(
    async (type: string, payload: any): Promise<unknown> => {
      switch (type) {
        case 'grant': {
          const reason = payload?.reason
          const sourceId: string | null = payload?.sourceId ?? null
          if (reason === 'lesson_complete' && user?.id && sourceId && UUID.test(sourceId)) {
            // Keeps the web dashboard's completion stats in step
            markVideoComplete(sourceId, user.id).catch(() => {})
          }
          const g = await grantXp(reason, sourceId)
          refreshXp().catch(() => {})
          return g
        }
        case 'videoUrl': {
          const v = videosRef.current[payload?.id]
          if (!v) throw new Error('Unknown lesson')
          if (v.type === 'youtube') return v.youtubeUrl ? youtubeEmbedUrl(v.youtubeUrl) : null
          if (v.type === 'drive') return v.youtubeUrl ? driveEmbedUrl(v.youtubeUrl) : null
          const { data, error } = await supabase.storage.from('training-videos').createSignedUrl(v.storagePath || '', 3600)
          if (error || !data?.signedUrl) throw new Error('Video could not load')
          return data.signedUrl
        }
        // A lesson's slides (tools/game/bridge.js), read over the app
        case 'deck': {
          const url = String(payload?.url ?? '')
          if (!isDeckUrl(url)) throw new Error('Not a slide deck')
          return new Promise<null>((resolve) => {
            deckClosed.current?.()
            deckClosed.current = () => resolve(null)
            setDeck({ url, title: String(payload?.title ?? 'Slides') })
          })
        }
        case 'coach': {
          const answer = await askCoachWithClips(payload?.messages ?? [], {
            // the page names Chad for a Free rep (tools/game/chad.js); otherwise the company's coach
            coachName: typeof payload?.coach === 'string' && payload.coach ? payload.coach : theme.coach.name,
            userId: user?.id ?? '',
            userName: profile?.display_name || profile?.full_name || null,
            companyId: company?.id ?? null,
            companyName: company?.name ?? null,
          })
          return { ...answer, connected: isCoachConnected() }
        }
        case 'listen':
          return startListening((type, data) => {
            webRef.current?.injectJavaScript(`window.__appEvent && window.__appEvent(${JSON.stringify(type)}, ${JSON.stringify(data).replace(/</g, '\\u003c')}); true;`)
          })
        case 'listenStop':
          stopListening()
          return null
        case 'vaultLines':
          // A day the Vault index sent without transcripts, as the rep opens it
          return loadVaultLines(Array.isArray(payload?.prefixes) ? payload.prefixes.map(String).slice(0, 50) : [])
        case 'vaultDay':
          // A door the coach linked to that isn't among the featured days
          return loadVaultDay(String(payload?.prefix ?? ''), isAceCompany(company))
        case 'xpDays': {
          // XP per day since a date, for the holiday streak and XP goals (tools/game/seasons.js)
          const since = /^\d{4}-\d{2}-\d{2}$/.test(String(payload?.since)) ? String(payload.since) : new Date().toISOString().slice(0, 10)
          const { data, error } = await supabase.from('xp_events').select('local_date, amount')
            .eq('user_id', user?.id ?? '').gte('local_date', since).limit(5000)
          if (error) throw error
          return (data ?? []).map((r: any) => ({ d: r.local_date, xp: r.amount }))
        }
        case 'slots': {
          // SLAB Slots (tools/game/slots.js); spins are decided on the server (sql/slot-machine-migration.sql)
          const tz = typeof payload?.tz === 'string' ? payload.tz : Intl.DateTimeFormat().resolvedOptions().timeZone
          const op = String(payload?.op ?? 'state')
          let res
          if (op === 'state') res = await supabase.rpc('slot_state', { p_tz: tz })
          else if (op === 'spin') res = await supabase.rpc('slot_spin', { p_tz: tz })
          else if (op === 'trade') res = await supabase.rpc('slot_trade', { p_tz: tz })
          else if (op === 'sell') res = await supabase.rpc('slot_sell', { p_tz: tz })
          else if (op === 'claim') res = await supabase.rpc('slot_claim', { p_spin_id: String(payload?.spinId ?? ''), p_claim: payload?.claim ?? {} })
          else throw new Error('Unknown slots call')
          if (res.error) throw new Error(res.error.message)
          if (op === 'spin' || op === 'trade' || op === 'sell') refreshXp().catch(() => {})
          // A spin can pay XP, and XP can pass someone on the leaderboard
          if (op === 'spin' || op === 'sell') sendRankAlertPushes()
          return res.data
        }
        case 'leaders': {
          // The company board as it stands now, after a rank drop (tools/game/rank.js)
          if (!company?.id || !user?.id) return []
          const name = profile?.display_name || (user.email ? user.email.split('@')[0] : 'Rep')
          return loadLeaders(company.id, { id: user.id, name, xp: totalXp, streak: streakDays })
        }
        case 'saveLook':
          await saveLook(payload?.look as Partial<RepLook>)
          return null
        case 'seasonStart': {
          // The day the rookie heads out for the summer (tools/game/summer.js; slabtech sql/summer-pass-off-migration.sql)
          const date = String(payload?.date ?? '')
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Pick a date')
          const { error } = await supabase.rpc('set_season_start', { p_date: date })
          if (error) throw new Error(error.message)
          return null
        }
        // The rep's why (tools/game/basics.js): typed in the Know your why training, kept in their own sign-in
        // profile so only they can read it, and shown on the plaque in Home base
        case 'saveWhy': {
          const why = String(payload?.why ?? '').trim().slice(0, 280)
          if (!why) throw new Error('Type your why first')
          const { error } = await supabase.auth.updateUser({ data: { why, why_at: new Date().toISOString() } })
          if (error) throw new Error(error.message)
          return null
        }
        case 'getWhy': {
          const { data } = await supabase.auth.getUser()
          const why = data.user?.user_metadata?.why
          return typeof why === 'string' ? why : null
        }
        // Rookie or Vet for a rep with no company, picked in the intro (tools/game/intro.js). It only sets how
        // their Vault opens, so it lives in their own sign-in profile, not user_profiles.level
        case 'saveSoloLevel': {
          const level = payload?.level === 'vet' ? 'vet' : 'rookie'
          const { error } = await supabase.auth.updateUser({ data: { solo_level: level } })
          if (error) throw new Error(error.message)
          return null
        }
        case 'getSoloLevel': {
          const { data } = await supabase.auth.getUser()
          const level = data.user?.user_metadata?.solo_level
          return level === 'vet' || level === 'rookie' ? level : null
        }
        case 'password': {
          const { error } = await supabase.auth.updateUser({ password: String(payload?.password ?? '') })
          if (error) throw new Error(error.message)
          return null
        }
        // Plans (tools/game/plan.js): paying and billing open on the website, never in the app
        case 'plan':
          return loadPlan()
        case 'carModeBlocked': {
          // A Free rep's Vault audio was stopped because they left the app: one nudge a day, at most
          const today = new Date().toDateString()
          if (carNudgeDay.current === today) return null
          carNudgeDay.current = today
          const { status } = await Notifications.getPermissionsAsync()
          if (status !== 'granted') return null
          await Notifications.scheduleNotificationAsync({
            content: { title: 'Your audio stopped', body: 'Car Mode keeps the Vault playing when you leave the app. Try Pro free for 7 days.' },
            trigger: null,
          })
          return null
        }
        // Ads for Free reps and the perks Pro hands out (tools/game/ads.js)
        case 'adSeen':
          supabase.rpc('ad_seen', { p_id: String(payload?.id ?? ''), p_click: payload?.click === true }).then(() => {}, () => {})
          return null
        case 'adOpen': {
          const url = String(payload?.url ?? '')
          if (/^https:\/\//i.test(url)) await Linking.openURL(url)
          return null
        }
        case 'adReward': {
          const { data, error } = await supabase.rpc('ad_reward_claim', { p_kind: String(payload?.kind ?? '') })
          if (error) throw new Error(error.message)
          return data
        }
        case 'proPerks': {
          const { data, error } = await supabase.rpc('pro_perks_claim')
          if (error) return []
          return data ?? []
        }
        // Throwdown Thursday (tools/game/throwdown.js)
        case 'throwdown':
          return throwdown(payload)
        // Solo Pro perk: the flaming SLAB home-screen icon (plan.js). Company reps keep their company's icon.
        case 'appIcon': {
          if (companyIconName(company, features)) throw new Error('Your company sets your app icon')
          return setProIcon(payload?.pro === true)
        }
        case 'goPro':
          await openProCheckout()
          return null
        case 'managePlan':
          await openPlanBilling()
          return null
        case 'deleteAccount':
          await deleteMyAccount()
          await signOut()
          return null
        case 'navigate':
          if (typeof payload === 'string') navigation.navigate(payload)
          return null
        case 'signOut':
          await signOut()
          return null
        case 'haptic':
          HAPTICS[payload]?.().catch(() => {})
          return null
        case 'ready':
          pageReady()
          return null
        case 'log':
          console.warn('[game]', payload?.where, payload?.msg, payload?.at)
          return null
        case 'roster':
          return owner.loadRoster()
        case 'manageRep':
          return owner.manageRep(payload)
        case 'saveTeam':
          return owner.saveTeam(payload)
        case 'invite':
          return owner.inviteRep({ ...payload, companyName: company?.name ?? null })
        case 'notify':
          return owner.notify(payload)
        case 'sentList':
          return owner.sentList()
        case 'resetPassword':
          return owner.resetPassword(payload)
        case 'shareText':
          return owner.shareText(payload)
        case 'saveTraining':
          if (!company?.id) throw new Error('Your account has no company')
          return owner.saveTraining(company.id, payload)
        case 'companies': {
          const { data, error } = await supabase.rpc('admin_companies')
          if (error) throw new Error(error.message)
          return data ?? []
        }
        case 'switchCompany': {
          if ((payload?.id ?? null) === (company?.id ?? null)) return null
          const { error } = await supabase.rpc('admin_switch_company', { p_company_id: payload?.id ?? null })
          if (error) throw new Error(error.message)
          // The page reloads with the new company's look, features and data
          setBootScript(null)
          await refreshProfile()
          return null
        }
        case 'ai':
          return owner.askAI(payload?.messages)
        case 'notif': {
          if (!user?.id) return null
          const id: string = payload?.id
          const on = !!payload?.on
          if (id === 'push') {
            if (!on) {
              await notifs.deactivatePushToken(user.id)
              return { on: false }
            }
            // Asks for permission the first time; if it was refused before, only iPhone Settings can turn it on
            const token = await notifs.registerPushToken(user.id)
            if (!token) throw new Error('Turn on notifications for SLAB in your iPhone Settings')
            return { on: true }
          }
          const column = NOTIF_COLUMNS[id]
          if (column) await notifs.saveNotificationPreferences(user.id, { [column]: on })
          return { on }
        }
        default:
          throw new Error(`Unknown request: ${type}`)
      }
    },
    [user?.id, profile, company, features, theme, saveLook, signOut, navigation, refreshXp, refreshProfile, pageReady, totalXp, streakDays]
  )

  const onMessage = useCallback(
    (e: WebViewMessageEvent) => {
      let msg: { id?: number; type: string; payload: any }
      try {
        msg = JSON.parse(e.nativeEvent.data)
      } catch {
        return
      }
      handle(msg.type, msg.payload).then(
        (result) => msg.id && reply(msg.id, true, result),
        (err) => msg.id && reply(msg.id, false, String(err?.message || err))
      )
    },
    [handle, reply]
  )

  // Links out of the page (Instagram, email, phone, documents) open outside the app
  const onShouldStart = useCallback(
    (req: ShouldStartLoadRequest) => {
      const url = req.url
      if (req.isTopFrame === false) return true
      if (!pageUri || url.startsWith('file:') || url.startsWith('about:') || url.startsWith('data:') || url === pageUri) return true
      if (url.startsWith('https://www.youtube.com/embed/')) return true
      // YouTube lessons play through the SLAB site's player page (tools/game/bridge.js ytPlayer)
      if (url.startsWith('https://www.slabtraining.com/yt.html')) return true
      Linking.openURL(url).catch(() => {})
      return false
    },
    [pageUri]
  )

  const { colors } = theme
  // Behind the page and the status bar: the company's background when it runs light, else the page's black
  const shellBg = theme.statusBar === 'dark' ? colors.background : '#0c0c0e'

  if (failed) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={[styles.failTitle, { color: colors.text }]}>Couldn't load the app</Text>
        <Text style={[styles.failSub, { color: colors.textMuted }]}>{failed}</Text>
        <TouchableOpacity
          style={[styles.retry, { backgroundColor: colors.accent }]}
          onPress={retry}
        >
          <Text style={[styles.retryText, { color: colors.onAccent }]}>Try again</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const lightShell = theme.statusBar === 'dark'
  const slowPanel = slow && !pageLive ? (
    <View style={[StyleSheet.absoluteFill, styles.center, { backgroundColor: shellBg }]}>
      <Text style={[styles.failTitle, { color: lightShell ? colors.text : '#ffffff' }]}>Still loading…</Text>
      <Text style={[styles.failSub, { color: lightShell ? colors.textMuted : 'rgba(255,255,255,0.6)' }]}>
        {waitingOn.length ? `Waiting on: ${waitingOn.join(', ')}` : 'Almost there'}
      </Text>
      <TouchableOpacity style={[styles.retry, { backgroundColor: colors.accent }]} onPress={retry}>
        <Text style={[styles.retryText, { color: colors.onAccent }]}>Retry</Text>
      </TouchableOpacity>
      <Text style={[styles.build, { color: lightShell ? colors.textMuted : 'rgba(255,255,255,0.35)' }]}>{otaStatus()}</Text>
    </View>
  ) : null

  // Building the page's start data: the shell color under the launch curtain, no spinner
  if (!pageUri || !bootScript) return <View style={[styles.container, { backgroundColor: shellBg }]}>{slowPanel}</View>

  return (
    // The page draws edge to edge; keep it below the status bar
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: shellBg }]}>
      <WebView
        ref={webRef}
        source={{ uri: pageUri }}
        originWhitelist={['*']}
        injectedJavaScriptBeforeContentLoaded={bootScript}
        // this one goes into the video players' frames too; the start data above must stay in our page only
        injectedJavaScript={PAUSE_LISTENER}
        injectedJavaScriptForMainFrameOnly={false}
        onMessage={onMessage}
        onShouldStartLoadWithRequest={onShouldStart}
        allowFileAccess
        allowFileAccessFromFileURLs
        allowingReadAccessToURL={dirUri ?? pageUri}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        allowsFullscreenVideo
        javaScriptEnabled
        domStorageEnabled
        bounces={false}
        overScrollMode="never"
        setSupportMultipleWindows={false}
        textZoom={100}
        // the app never zooms
        setBuiltInZoomControls={false}
        setDisplayZoomControls={false}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        style={[styles.web, { backgroundColor: shellBg }]}
        containerStyle={[styles.web, { backgroundColor: shellBg }]}
        onLoadEnd={() => {
          // The page says 'ready' once it has painted; if it never does, part the curtain anyway
          if (!readyTimer.current) readyTimer.current = setTimeout(pageReady, 2500)
        }}
        onContentProcessDidTerminate={() => webRef.current?.reload()}
        onRenderProcessGone={() => webRef.current?.reload()}
      />
      {slowPanel}
      <DeckReader deck={deck} accent={colors.accent} onClose={() => { setDeck(null); deckClosed.current?.(); deckClosed.current = null }} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0c0c0e' },
  web: { flex: 1, backgroundColor: '#0c0c0e' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  failTitle: { fontSize: 18, fontWeight: '800' },
  failSub: { fontSize: 13, marginTop: 8, textAlign: 'center' },
  retry: { marginTop: 18, paddingHorizontal: 22, paddingVertical: 12, borderRadius: 22 },
  retryText: { fontSize: 15, fontWeight: '700' },
  build: { position: 'absolute', bottom: 28, fontSize: 11 },
})

/** Past this the curtain (12s) has lifted and start-up is still going: show the Still loading panel */
const SLOW_MS = 13000
