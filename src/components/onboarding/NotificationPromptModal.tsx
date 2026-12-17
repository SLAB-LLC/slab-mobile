import React, { useState } from 'react'
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import { registerPushToken } from '../../services/notifications.service'
import { useAuth } from '../../context/AuthContext'
import { CRT, PixelText, crtStyles } from './crt'

interface NotificationPromptModalProps {
  visible: boolean
  onDismiss: () => void
  onDone: () => void
}

const BENEFITS = [
  { tag: 'BIG DAYS', desc: 'Know the second someone drops a monster day.' },
  { tag: 'UPDATES', desc: 'New trainings, pitches and features as they land.' },
  { tag: 'RANK', desc: 'Find out when someone takes your spot on the board.' },
  { tag: 'STREAK', desc: 'A nudge before your streak dies.' },
]

export default function NotificationPromptModal({
  visible,
  onDismiss,
  onDone,
}: NotificationPromptModalProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const handleEnable = async () => {
    if (!user?.id || loading) return
    setLoading(true)
    try {
      // This shows the OS permission dialog and saves the token if granted
      await registerPushToken(user.id)
    } catch {
      // ignore — error already logged in service
    } finally {
      setLoading(false)
      onDone()
    }
  }

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onDismiss}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <View style={[crtStyles.box, styles.card]}>
          <Text style={crtStyles.kicker}>INCOMING SIGNAL</Text>
          <View style={styles.title}>
            <PixelText text="TURN ON" px={5} />
            <View style={{ height: 8 }} />
            <PixelText text="NOTIFICATIONS" px={5} color={CRT.bright} />
          </View>
          <Text style={[crtStyles.body, styles.subtitle]}>
            &gt; Allow all of them, so you never miss a big day, a new training or a rank change.
          </Text>

          <View style={styles.benefits}>
            {BENEFITS.map((b) => (
              <View key={b.tag} style={styles.benefit}>
                <Text style={styles.benefitTag}>[{b.tag}]</Text>
                <Text style={styles.benefitDesc}>{b.desc}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={crtStyles.go} onPress={handleEnable} disabled={loading}>
            {loading ? <ActivityIndicator color={CRT.ink} /> : <Text style={crtStyles.goText}>&gt; TURN THEM ON_</Text>}
          </TouchableOpacity>

          <TouchableOpacity style={styles.laterBtn} onPress={onDismiss} disabled={loading}>
            <Text style={styles.laterBtnText}>&lt; not now</Text>
          </TouchableOpacity>

          <Text style={styles.fineprint}>Tap Allow on the next box. You can change this in Settings.</Text>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(6,2,0,0.92)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: { width: '100%', maxWidth: 380, padding: 20, backgroundColor: CRT.bg },
  title: { marginTop: 14, marginBottom: 14 },
  subtitle: { color: CRT.bright, marginBottom: 14 },
  benefits: { marginBottom: 18 },
  benefit: { flexDirection: 'row', marginBottom: 9 },
  benefitTag: { width: 96, color: CRT.line, fontFamily: CRT.mono, fontSize: 12, fontWeight: '700' },
  benefitDesc: { flex: 1, color: CRT.text, fontFamily: CRT.mono, fontSize: 12, lineHeight: 17 },
  laterBtn: { alignSelf: 'center', paddingVertical: 14 },
  laterBtnText: { color: CRT.text, fontFamily: CRT.mono, fontSize: 12, textDecorationLine: 'underline' },
  fineprint: { color: CRT.text, fontFamily: CRT.mono, fontSize: 10.5, textAlign: 'center', opacity: 0.6 },
})
