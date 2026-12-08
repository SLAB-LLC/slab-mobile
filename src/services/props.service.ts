import { supabase } from '../utils/supabase'

/**
 * Leaderboard props (slabtech sql/rep-props-migration.sql).
 *
 * give_props saves (or takes back) one prop to a teammate for this month. The push to the rep who got it
 * goes out from the website: the app pings it right after, like rank-drop alerts (rankAlerts.service.ts).
 */

const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL || 'https://www.slabtraining.com').replace(/\/$/, '')

export async function giveProps(to: string, on: boolean): Promise<{ props: number; propped: boolean }> {
  const { data, error } = await supabase.rpc('give_props', { p_to: to, p_on: on })
  if (error) {
    // The SQL hasn't been run on this database yet
    if (error.code === 'PGRST202' || error.code === '42883') throw new Error("Props aren't switched on yet")
    throw new Error(error.message)
  }
  if (on) sendPropsPushes()
  const r = (data ?? {}) as { props?: number; propped?: boolean }
  return { props: Number(r.props) || 0, propped: !!r.propped }
}

/** Fire and forget: a missed ping is picked up by the next prop anyone gives */
function sendPropsPushes(): void {
  ;(async () => {
    const { data } = await supabase.auth.getSession()
    const token = data.session?.access_token
    if (!token) return
    await fetch(`${SITE_URL}/api/app/props`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } })
  })().catch(() => {})
}
