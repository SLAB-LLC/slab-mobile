import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useAuth } from '../context/AuthContext'
import * as avatarService from '../services/avatar.service'
import { useSpriteEngine } from './useSpriteEngine'
import type { RepLook, SpriteEngine } from './types'

interface AvatarContextType {
  /** The rep's look, or the default rep until they save one */
  look: RepLook
  /** null while loading, then whether they've saved a look */
  hasLook: boolean | null
  /** The look exactly as saved on the account (game-page gear kept), or null */
  savedLook: Partial<RepLook> | null
  saveLook: (look: Partial<RepLook>) => Promise<void>
}

const AvatarContext = createContext<AvatarContextType | undefined>(undefined)

const cacheKey = (userId: string) => `slab.repLook.${userId}`

/** Limited holiday hats and outfits (drawn by the game page, tools/game/seasons.js) */
const LIMITED_IDS = ['pilgrim', 'fallflannel', 'hanukkahbeanie', 'israel', 'santa', 'ugly', 'boppers', 'heart', 'leprechaun', 'shamrock', 'bunny', 'spring', 'unclesam', 'starsstripes', 'witch', 'skeleton',
  // SLAB Slots outfits (tools/game/slots.js)
  'sl_hawaiian', 'sl_suit', 'sl_labcoat', 'sl_hazmat', 'sl_hood', 'sl_trout', 'sl_visor', 'sl_goggles', 'sl_neon', 'sl_rainbow',
  // neighborhood outfits, earned on a course's first lesson (tools/game/solo.js, AREA OUTFITS)
  'ar_outlaw', 'ar_outlawhat', 'ar_revolver', 'ar_overalls', 'ar_camohat', 'ar_banjo', 'ar_grass', 'ar_fishvest', 'ar_fishcap', 'ar_rod',
  'ar_outlawjeans', 'ar_outlawboots', 'ar_overalljeans', 'ar_hillboots', 'ar_cargo', 'ar_fishboots']

/** Rides a company can add (features.extraRides), drawn by the game page; the native sprite shows them on foot */
const EXTRA_RIDE_IDS = ['skateboard', 'goat']

/** Gear a company can add (features.extraGear), drawn by the game page (tools/game/cade.js) */
const EXTRA_GEAR_IDS = ['tux', 'pencap']

const ID_RE = /^[a-z0-9_-]{1,40}$/i

/**
 * Tidies a look from the game page for saving. Unlike normalizeLook it keeps gear ids this native
 * engine doesn't draw: the game page adds its own (Militia kit, Cade, holidays) and draws them, so
 * dropping them here reset those outfits to the default rep on every save. The page itself falls back
 * to default parts for any id it doesn't know.
 */
export function cleanLook(raw: Partial<RepLook> | null | undefined): Partial<RepLook> {
  const out: Record<string, unknown> = {}
  if (!raw || typeof raw !== 'object') return out
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (k === 'shout') {
      if (typeof v === 'string') out.shout = v.trim().slice(0, 60)
    } else if (k === 'extras') {
      // several extras worn at once (tools/game/extras.js)
      if (Array.isArray(v)) out.extras = v.filter((x) => typeof x === 'string' && ID_RE.test(x)).slice(0, 12)
    } else if (k === 'limited') {
      if (Array.isArray(v)) out.limited = v.filter((x) => typeof x === 'string' && ID_RE.test(x)).slice(0, 100)
    } else if (k === 'gear' || k === 'goldenDoors') {
      // Leaderboard extras put in by global_leaderboard, not part of the rep's own look
    } else if (typeof v === 'number' && Number.isFinite(v)) {
      out[k] = v
    } else if (typeof v === 'string' && ID_RE.test(v)) {
      out[k] = v
    }
  }
  return out as Partial<RepLook>
}

/** Fills gaps and drops ids this engine doesn't know, so an old look always draws */
export function normalizeLook(engine: SpriteEngine, saved: Partial<RepLook> | null | undefined): RepLook {
  const d = engine.DEFAULT_LOOK
  const s = saved ?? {}
  const inList = (v: unknown, list: { id: string }[], fallback: string) =>
    typeof v === 'string' && (list.some((x) => x.id === v) || LIMITED_IDS.includes(v) || EXTRA_GEAR_IDS.includes(v)) ? v : fallback
  // several extras: the ones this engine draws, kept only while the list still starts with the saved extra
  const extras = Array.isArray(s.extras) && s.extras[0] === s.extra
    ? s.extras.filter((x, i, a): x is string => typeof x === 'string' && x !== 'none' && a.indexOf(x) === i && inList(x, engine.GEAR.extra, '') === x)
    : null
  const limited = Array.isArray(s.limited) ? s.limited.filter((x): x is string => typeof x === 'string' && LIMITED_IDS.includes(x)) : null
  const inRange = (v: unknown, len: number, fallback: number) =>
    typeof v === 'number' && v >= 0 && v < len ? v : fallback
  return {
    ...d,
    skin: inRange(s.skin, engine.SKINS.length, d.skin),
    eyes: inRange(s.eyes, engine.EYE_COLORS.length, d.eyes),
    hairColor: inRange(s.hairColor, engine.HAIR_COLORS.length, d.hairColor),
    hair: inList(s.hair, engine.HAIR_STYLES, d.hair),
    face: inList(s.face, engine.FACES, d.face),
    top: inList(s.top, engine.GEAR.top, d.top),
    hat: inList(s.hat, engine.GEAR.hat, d.hat),
    pants: inList(s.pants, engine.GEAR.pants, d.pants),
    shoes: inList(s.shoes, engine.GEAR.shoes, d.shoes),
    extra: extras ? extras[0] ?? d.extra : inList(s.extra, engine.GEAR.extra, d.extra),
    ...(extras && extras.length > 1 ? { extras } : {}),
    ride: typeof s.ride === 'string' && EXTRA_RIDE_IDS.includes(s.ride) ? s.ride : inList(s.ride, engine.GEAR.ride, d.ride),
    ...(s.eyeStyle ? { eyeStyle: s.eyeStyle } : {}),
    ...(typeof s.shout === 'string' ? { shout: s.shout.trim().slice(0, 60) } : {}),
    ...(limited ? { limited } : {}),
  }
}

/** Loads the signed-in rep's pixel look (cached on the phone for a fast header) */
export function AvatarProvider({ children }: { children: React.ReactNode }) {
  const { user, profile } = useAuth()
  const engine = useSpriteEngine()
  const [saved, setSaved] = useState<Partial<RepLook> | null>(null)
  const [hasLook, setHasLook] = useState<boolean | null>(null)

  useEffect(() => {
    setSaved(null)
    setHasLook(null)
    if (!user?.id) return
    let cancelled = false
    const id = user.id
    AsyncStorage.getItem(cacheKey(id))
      .then((raw) => {
        if (!cancelled && raw) setSaved(JSON.parse(raw))
      })
      .catch(() => {})
    avatarService
      .getMyLook(id)
      .then((look) => {
        if (cancelled) return
        setSaved(look)
        setHasLook(!!look)
        if (look) AsyncStorage.setItem(cacheKey(id), JSON.stringify(look)).catch(() => {})
      })
      .catch((err) => {
        // Offline or table not there yet: don't push the rep into the builder
        console.error('Error loading rep look:', err)
        if (!cancelled) setHasLook(true)
      })
    return () => {
      cancelled = true
    }
  }, [user?.id])

  const saveLook = useCallback(
    async (next: Partial<RepLook>) => {
      if (!user?.id) return
      const look = cleanLook(next)
      await avatarService.saveMyLook(user.id, profile?.company_id ?? null, look)
      setSaved(look)
      setHasLook(true)
      AsyncStorage.setItem(cacheKey(user.id), JSON.stringify(look)).catch(() => {})
    },
    [user?.id, profile?.company_id]
  )

  const look = useMemo(() => normalizeLook(engine, saved), [engine, saved])

  return <AvatarContext.Provider value={{ look, savedLook: saved, hasLook, saveLook }}>{children}</AvatarContext.Provider>
}

export function useMyLook() {
  const ctx = useContext(AvatarContext)
  if (!ctx) throw new Error('useMyLook must be used inside AvatarProvider')
  return ctx
}
