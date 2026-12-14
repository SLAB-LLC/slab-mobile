import React, { useState, useRef } from 'react'
import {
  Modal,
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  NativeSyntheticEvent,
  NativeScrollEvent,
  SafeAreaView,
} from 'react-native'
import { TOS_SECTIONS, TOS_LAST_UPDATED } from '../../data/termsOfService'
import { recordTosAcceptance } from '../../services/tos.service'
import { useAuth } from '../../context/AuthContext'
import { CRT, PixelText, ScanLines, crtStyles } from './crt'

interface TosAcceptanceModalProps {
  visible: boolean
  onAccepted: () => void
}

const SCROLL_THRESHOLD = 32 // px from bottom before "scrolled to end" registers

export default function TosAcceptanceModal({ visible, onAccepted }: TosAcceptanceModalProps) {
  const { user, signOut } = useAuth()
  const [scrolledToEnd, setScrolledToEnd] = useState(false)
  const [accepting, setAccepting] = useState(false)
  const scrollRef = useRef<ScrollView>(null)

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = e.nativeEvent
    const distanceFromBottom = contentSize.height - contentOffset.y - layoutMeasurement.height
    if (distanceFromBottom < SCROLL_THRESHOLD) {
      setScrolledToEnd(true)
    }
  }

  const handleAccept = async () => {
    if (!user?.id || accepting) return
    setAccepting(true)
    try {
      await recordTosAcceptance(user.id)
      onAccepted()
    } catch (e: any) {
      Alert.alert(
        'Could not record acceptance',
        'Please check your internet connection and try again.',
        [{ text: 'OK' }]
      )
    } finally {
      setAccepting(false)
    }
  }

  const handleDecline = () => {
    Alert.alert(
      'Decline Terms?',
      'You must accept the Terms of Service to use SLAB. Declining will sign you out.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await signOut().catch(() => {})
          },
        },
      ]
    )
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={() => {}}
      statusBarTranslucent
    >
      <View style={crtStyles.screen}>
        <ScanLines />
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={crtStyles.kicker}>SLAB · SALES LAB TRAINING</Text>
            <View style={styles.title}>
              <PixelText text="TERMS OF SERVICE" px={4} />
            </View>
            <Text style={styles.lastUpdated}>&gt; updated {TOS_LAST_UPDATED}</Text>
          </View>

          <Text style={styles.introText}>
            &gt; Read these before you go in. Scroll to the bottom to unlock I AGREE.
          </Text>

          {/* Scrollable terms */}
          <View style={[crtStyles.box, styles.scrollBox]}>
            <ScrollView
              ref={scrollRef}
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              onScroll={handleScroll}
              scrollEventThrottle={120}
              showsVerticalScrollIndicator
              indicatorStyle="white"
            >
              {TOS_SECTIONS.map((section) => (
                <View key={section.title} style={styles.section}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  <Text style={styles.sectionBody}>{section.body}</Text>
                </View>
              ))}
              <Text style={styles.endHint}>-- END OF TERMS --</Text>
            </ScrollView>
          </View>

          {/* Action buttons */}
          <View style={styles.actions}>
            <Text style={styles.scrollHint}>
              {scrolledToEnd ? '> ready when you are' : '> scroll to the bottom to continue'}
            </Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={[crtStyles.ghost, styles.declineBtn]} onPress={handleDecline} disabled={accepting}>
                <Text style={crtStyles.ghostText}>DECLINE</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[crtStyles.go, styles.acceptBtn, (!scrolledToEnd || accepting) && styles.acceptBtnDisabled]}
                onPress={handleAccept}
                disabled={!scrolledToEnd || accepting}
              >
                {accepting ? <ActivityIndicator color={CRT.ink} /> : <Text style={crtStyles.goText}>&gt; I AGREE_</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, marginHorizontal: 20 },
  header: { alignItems: 'center', paddingTop: 18, paddingBottom: 12 },
  title: { marginTop: 14, marginBottom: 12 },
  lastUpdated: { color: CRT.text, fontFamily: CRT.mono, fontSize: 11, opacity: 0.6 },
  introText: { color: CRT.bright, fontFamily: CRT.mono, fontSize: 13, lineHeight: 19, marginBottom: 12 },
  scrollBox: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 14, paddingBottom: 18 },
  section: { marginBottom: 16, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: CRT.lineDim },
  sectionTitle: { color: CRT.line, fontFamily: CRT.mono, fontSize: 13, fontWeight: '700', letterSpacing: 1.2, marginBottom: 6, textTransform: 'uppercase' },
  sectionBody: { color: CRT.text, fontFamily: CRT.mono, fontSize: 13, lineHeight: 19 },
  endHint: { color: CRT.text, fontFamily: CRT.mono, fontSize: 11, textAlign: 'center', opacity: 0.6, marginTop: 2 },
  actions: { paddingTop: 10, paddingBottom: 8 },
  scrollHint: { color: CRT.bright, fontFamily: CRT.mono, fontSize: 12, textAlign: 'center', marginBottom: 10 },
  buttonRow: { flexDirection: 'row', gap: 12 },
  declineBtn: { flex: 1 },
  acceptBtn: { flex: 2 },
  acceptBtnDisabled: { opacity: 0.35 },
})
