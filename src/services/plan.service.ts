import { Linking } from 'react-native'
import { supabase } from '../utils/supabase'

/**
 * Free and Pro plans (slabtech src/app/api/solo/*). Paying never happens inside the app:
 * the server hands back a Stripe link and the phone's browser opens it.
 */
const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL || 'https://www.slabtraining.com').replace(/\/$/, '')

export const JOIN_URL = `${SITE_URL}/join`

/** Sign-up inside the app (nobody is signed in yet): make the account, then confirm the emailed code */
async function open(path: string, body: unknown): Promise<void> {
  const res = await fetch(`${SITE_URL}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const json = await res.json().catch(() => null)
  if (!res.ok) throw new Error(json?.error || 'Something went wrong. Try again.')
}
export const soloSignup = (p: { email: string; password: string; displayName: string; industry?: string }) =>
  open('/api/solo/signup', { ...p, via: 'code' })
export const soloVerifyCode = (p: { email: string; code: string }) => open('/api/solo/verify-code', p)

async function post(path: string, body?: unknown): Promise<any> {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  if (!token) throw new Error('Sign in again')
  let res: Response
  try {
    res = await fetch(`${SITE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body ?? {}),
    })
  } catch {
    throw new Error('No connection. Try again.')
  }
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(typeof json?.error === 'string' ? json.error : 'Something went wrong. Try again.')
  return json
}

async function openLink(path: string): Promise<void> {
  const { url } = await post(path)
  if (typeof url !== 'string' || !url.startsWith('https://')) throw new Error('Something went wrong. Try again.')
  await Linking.openURL(url)
}

/** Stripe checkout for SLAB Pro, in the browser */
export const openProCheckout = () => openLink('/api/solo/checkout')

/** The rep's Stripe billing page (change card, cancel), in the browser */
export const openPlanBilling = () => openLink('/api/solo/portal')

/** Deletes the signed-in rep's account for good (cancels Pro first) */
export const deleteMyAccount = async (): Promise<void> => {
  await post('/api/solo/delete-account', { confirm: 'DELETE' })
}

/** Throwdown Thursday (slabtech src/app/api/app/throwdown): the page sends an action, the site answers with the state */
export const throwdown = (payload: unknown): Promise<any> => post('/api/app/throwdown', payload)
