import { AppState, Platform } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { requireOptionalNativeModule } from 'expo'
import type { Company } from '../types'
import type { TenantFeatures } from '../tenant'

/**
 * The home screen icon follows the rep's company. iOS only switches between icons that ship
 * inside the app (app.json, expo-alternate-app-icons), so a new company's icon needs a new build.
 * Phones on an older build don't have the native module and simply keep the SLAB icon.
 */
const BUNDLED = ['Ace', 'Proterra', 'SlabPro']

type IconModule = {
  supportsAlternateIcons: boolean
  getAppIconName(): string | null
  setAlternateAppIcon(name: string | null): Promise<string | null>
}
const Icons = requireOptionalNativeModule<IconModule>('ExpoAlternateAppIcons')

export function companyIconName(company: Company | null, features: TenantFeatures): string | null {
  const named = (features as { appIcon?: string | null }).appIcon
  if (named) return BUNDLED.includes(named) ? named : null
  if (!company) return null
  if (/^ace/i.test(company.slug || '') || /^ace/i.test(company.name || '')) return 'Ace'
  if (/^pro\s*terra/i.test(company.slug || '') || /^pro\s*terra/i.test(company.name || '')) return 'Proterra'
  return null
}

let wanted: string | null | undefined
let retryHooked = false

let lastError = ''

/** One line for the build label under Sign out, so a phone shows why its icon didn't change */
export function iconStatus(): string {
  if (Platform.OS !== 'ios') return ''
  if (!Icons) return 'icon: no module'
  if (!Icons.supportsAlternateIcons) return 'icon: unsupported'
  let now = '?'
  try {
    now = Icons.getAppIconName() ?? 'SLAB'
  } catch {}
  const want = wanted === undefined ? '-' : wanted ?? 'SLAB'
  return `icon ${now} (want ${want})${lastError ? ' ' + lastError : ''}`
}

async function setIcon(name: string | null): Promise<boolean> {
  try {
    if (Icons!.getAppIconName() !== name) await Icons!.setAlternateAppIcon(name)
    lastError = ''
    return true
  } catch (e: any) {
    lastError = `failed ${name ?? 'SLAB'}: ${String(e?.message || e).slice(0, 80)}`
    return false
  }
}

/**
 * Puts the company's icon on the home screen. One quiet try per change: iOS throttles icon changes
 * (it answers "resource temporarily unavailable" and can stay stuck until the phone restarts), so
 * hammering it with retries makes things worse. A refused change is tried once more the next time
 * the app comes to the front. Names this build doesn't have fall back to the SLAB icon.
 */
let tried = new Set<string>()
export async function applyAppIcon(name: string | null): Promise<void> {
  // Android swaps launcher aliases, which can close the app; it keeps the default for now
  if (Platform.OS !== 'ios' || !Icons?.supportsAlternateIcons) return
  if (wanted !== name) tried = new Set()
  wanted = name
  if (!retryHooked) {
    retryHooked = true
    AppState.addEventListener('change', (state) => {
      if (state !== 'active' || wanted === undefined || !lastError || tried.has('fg:' + wanted)) return
      tried.add('fg:' + wanted)
      setTimeout(() => wanted !== undefined && setIcon(wanted), 1500)
    })
  }
  await setIcon(name)
}

/**
 * SLAB Pro perk (Duncan 2026-12-17): a solo Pro rep can put the flaming SLAB art on the home screen.
 * The choice is kept on the phone so the boot-time icon check doesn't flip it back (iOS shows an alert on
 * every change). The icon ships in the binary from 1.2.1 on; older builds refuse it and we say so.
 */
const PRO_ICON_KEY = 'slab.proIcon'
export const PRO_ICON = 'SlabPro'
const NEEDS_UPDATE = 'Update SLAB from the App Store to use the Pro icon'

export async function proIconWanted(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(PRO_ICON_KEY)) === '1'
  } catch {
    return false
  }
}

export async function setProIcon(on: boolean): Promise<boolean> {
  if (Platform.OS !== 'ios') throw new Error('The Pro icon is on iPhone for now')
  if (!Icons?.supportsAlternateIcons) throw new Error(NEEDS_UPDATE)
  const name = on ? PRO_ICON : null
  try {
    if (Icons.getAppIconName() !== name) await Icons.setAlternateAppIcon(name)
  } catch {
    throw new Error(on ? NEEDS_UPDATE : 'Couldn’t change the icon. Try again in a minute.')
  }
  wanted = name
  await AsyncStorage.setItem(PRO_ICON_KEY, on ? '1' : '0').catch(() => {})
  return on
}
