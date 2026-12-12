import React from 'react'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import { TOS_SECTIONS, TOS_LAST_UPDATED } from '../data/termsOfService'
import { CRT, PixelText, ScanLines, crtStyles } from '../components/onboarding/crt'

// The terms, readable any time from the menu. Same lab-terminal look as the login and the
// terms a rep accepts at first sign-in (components/onboarding/TosAcceptanceModal).
export default function TermsOfServiceScreen() {
  return (
    <View style={crtStyles.screen}>
      <ScanLines />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={crtStyles.kicker}>SLAB · SALES LAB TRAINING</Text>
          <View style={styles.title}>
            <PixelText text="TERMS OF SERVICE" px={4} />
          </View>
          <Text style={styles.lastUpdated}>&gt; updated {TOS_LAST_UPDATED}</Text>
        </View>

        <View style={[crtStyles.box, styles.box]}>
          {TOS_SECTIONS.map((section) => (
            <View key={section.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionBody}>{section.body}</Text>
            </View>
          ))}
          <Text style={styles.footerText}>© {new Date().getFullYear()} SLAB Training. All rights reserved.</Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  scrollContent: { padding: 20, paddingBottom: 40 },
  header: { alignItems: 'center', paddingTop: 8, paddingBottom: 18 },
  title: { marginTop: 14, marginBottom: 12 },
  lastUpdated: { color: CRT.text, fontFamily: CRT.mono, fontSize: 11, opacity: 0.6 },
  box: { padding: 14 },
  section: { marginBottom: 16, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: CRT.lineDim },
  sectionTitle: { color: CRT.line, fontFamily: CRT.mono, fontSize: 13, fontWeight: '700', letterSpacing: 1.2, marginBottom: 6, textTransform: 'uppercase' },
  sectionBody: { color: CRT.text, fontFamily: CRT.mono, fontSize: 13, lineHeight: 19 },
  footerText: { color: CRT.text, fontFamily: CRT.mono, fontSize: 11, textAlign: 'center', opacity: 0.6 },
})
