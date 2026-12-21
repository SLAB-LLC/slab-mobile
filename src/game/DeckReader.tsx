import React, { useEffect, useState } from 'react'
import { ActivityIndicator, Linking, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { WebView } from 'react-native-webview'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export interface Deck {
  url: string
  title: string
}

/** A lesson's slides over the app. The slides are wide and the app is portrait, so Turn lays them sideways. */
export default function DeckReader({ deck, accent, onClose }: { deck: Deck | null; accent: string; onClose: () => void }) {
  const insets = useSafeAreaInsets()
  const [sideways, setSideways] = useState(false)
  const [failed, setFailed] = useState(false)
  const [box, setBox] = useState({ w: 0, h: 0 })

  useEffect(() => {
    setSideways(false)
    setFailed(false)
  }, [deck?.url])

  if (!deck) return null
  const openOutside = () => { Linking.openURL(deck.url).catch(() => {}) }
  // Sideways: a box as wide as the screen is tall, turned a quarter about the middle
  const turned = sideways && box.w > 0
    ? { position: 'absolute' as const, width: box.h, height: box.w, left: (box.w - box.h) / 2, top: (box.h - box.w) / 2, transform: [{ rotate: '90deg' }] }
    : StyleSheet.absoluteFillObject

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <View style={[styles.page, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <View style={styles.bar}>
          <Text style={styles.title} numberOfLines={1}>{deck.title}</Text>
          <TouchableOpacity onPress={() => setSideways((s) => !s)} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.action, { color: accent }]}>{sideways ? 'Upright' : 'Turn'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.action, { color: accent }]}>Done</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.stage} onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
          <View style={turned}>
            {failed ? (
              <View style={styles.center}>
                <Text style={styles.failText}>The slides could not load. Check your connection.</Text>
                <TouchableOpacity onPress={() => setFailed(false)} accessibilityRole="button">
                  <Text style={[styles.action, { color: accent }]}>Try again</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <WebView
                source={{ uri: deck.url }}
                style={styles.web}
                startInLoadingState
                renderLoading={() => <View style={[StyleSheet.absoluteFill, styles.center]}><ActivityIndicator color={accent} /></View>}
                onError={() => setFailed(true)}
                setSupportMultipleWindows={false}
                // links that leave the deck open outside the app
                onShouldStartLoadWithRequest={(req) => {
                  if (req.isTopFrame === false || /^(about:|https:\/\/claude\.ai\/)/.test(req.url)) return true
                  if (/^https:\/\//.test(req.url)) Linking.openURL(req.url).catch(() => {})
                  return false
                }}
              />
            )}
          </View>
        </View>
        <TouchableOpacity onPress={openOutside} style={styles.outside} accessibilityRole="button">
          <Text style={styles.outsideText}>Slides not showing? Open in your browser</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#0c0c0e' },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 20, paddingHorizontal: 18, paddingVertical: 12 },
  title: { flex: 1, color: '#EDEAE2', fontSize: 15, fontWeight: '700' },
  action: { fontSize: 15, fontWeight: '700' },
  stage: { flex: 1, overflow: 'hidden' },
  web: { flex: 1, backgroundColor: '#0c0c0e' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 32, backgroundColor: '#0c0c0e' },
  failText: { color: '#EDEAE2', fontSize: 14, textAlign: 'center' },
  outside: { alignItems: 'center', paddingVertical: 10 },
  outsideText: { color: 'rgba(237,234,226,0.6)', fontSize: 12.5 },
})
