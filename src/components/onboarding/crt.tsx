import React from 'react'
import { Platform, StyleSheet, Text, View } from 'react-native'
import { GLYPHS_3X5 } from '../../avatar/glyphs'

/**
 * The look of the app's login (assets/game/login.html): an orange-on-black lab terminal with
 * pixel letters. The native screens a rep meets right after signing in (terms, notifications)
 * use these so nothing feels like a different app.
 */
export const CRT = {
  bg: '#0c0400',
  panel: 'rgba(244,113,30,0.07)',
  line: '#ff8a2a',
  lineDim: 'rgba(255,138,42,0.35)',
  text: '#ffb070',
  bright: '#ffd0a8',
  orange: '#F4711E',
  ink: '#150600',
  mono: Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' }) as string,
}

// At heading size the gear font's N reads like an M, so headings use a squarer one
const BIG: Record<string, string[]> = { N: ['111', '101', '101', '101', '101'] }

/** Words drawn in 3x5 pixel letters, like the SLAB letters on the login. `px` is the size of one pixel. */
export function PixelText({ text, px = 4, color = CRT.line }: { text: string; px?: number; color?: string }) {
  const chars = text.toUpperCase().split('')
  return (
    <View style={styles.row} accessible accessibilityRole="header" accessibilityLabel={text}>
      {chars.map((ch, i) => {
        const g = BIG[ch] || GLYPHS_3X5[ch] || GLYPHS_3X5[' ']
        return (
          <View key={i} style={{ marginRight: i === chars.length - 1 ? 0 : px }}>
            {g.map((bits, y) => (
              <View key={y} style={styles.row}>
                {bits.split('').map((b, x) => (
                  <View key={x} style={{ width: px, height: px, backgroundColor: b === '1' ? color : 'transparent' }} />
                ))}
              </View>
            ))}
          </View>
        )
      })}
    </View>
  )
}

/** Faint scan lines over a screen. Purely decoration; never takes touches. */
export function ScanLines() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {Array.from({ length: 60 }, (_, i) => (
        <View key={i} style={{ flex: 1, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(255,138,42,0.06)' }} />
      ))}
    </View>
  )
}

export const crtStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: CRT.bg },
  kicker: { color: CRT.text, fontFamily: CRT.mono, fontSize: 11, letterSpacing: 2.4, opacity: 0.75 },
  body: { color: CRT.text, fontFamily: CRT.mono, fontSize: 13, lineHeight: 19 },
  box: { borderWidth: 2, borderColor: CRT.line, backgroundColor: CRT.panel },
  go: { backgroundColor: CRT.orange, paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  goText: { color: CRT.ink, fontFamily: CRT.mono, fontSize: 15, fontWeight: '700', letterSpacing: 1.8 },
  ghost: { borderWidth: 2, borderColor: CRT.lineDim, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  ghostText: { color: CRT.text, fontFamily: CRT.mono, fontSize: 13, letterSpacing: 1.4 },
})

const styles = StyleSheet.create({ row: { flexDirection: 'row' } })
