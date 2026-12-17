// Set this to the launch date when the Free and Pro plans open (src/game/boot.ts PLANS_LIVE), so everyone
// re-accepts the terms with section 14 (paid plans, cancelling, refunds). Until then nobody is asked again.
export const TOS_VERSION = '2026-12-17'
export const TOS_LAST_UPDATED = 'December 17, 2026'

export interface TosSection {
  title: string
  body: string
}

export const TOS_SECTIONS: TosSection[] = [
  {
    title: '1. Acceptance of Terms',
    body:
      'By downloading, installing, or using SLAB ("the App"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, do not use the App. These Terms constitute a legally binding agreement between you and SLAB Training.',
  },
  {
    title: '2. Description of Service',
    body:
      'SLAB is a sales training app. It gives users training lessons, quizzes, roleplays, recordings of real sales conversations, an AI coach, and leaderboards. Users who sign in through a subscribing company may also record sales conversations, generate transcripts with automatic PII redaction, and collaborate with their team through messaging and performance insights.',
  },
  {
    title: '3. Eligibility & Account Access',
    body:
      'You may use the App either (a) as an authorized employee or representative of a company that has an active SLAB Training subscription, or (b) as an individual on the free plan or a paid SLAB Pro plan (see section 14). You must be at least 18 years old to use the App. You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account.',
  },
  {
    title: '4. Recording Consent & Legal Compliance',
    body:
      'IMPORTANT: Recording laws vary by jurisdiction. Before recording any conversation, you are solely responsible for obtaining all legally required consents from all parties. Many jurisdictions require the consent of all parties to a conversation before it may be recorded ("all-party consent" or "two-party consent" laws). By using the recording feature, you represent and warrant that you have obtained all required consents and are in full compliance with applicable federal, state, and local recording laws. SLAB Training assumes no liability for your failure to comply with recording laws.',
  },
  {
    title: '5. Audio & Content Ownership',
    body:
      'All audio recordings, transcripts, conversations, training materials, and other proprietary content available through the App ("Protected Content") are the exclusive property of SLAB Training and, for company accounts, the subscribing company. You acknowledge that the Protected Content is confidential and represents valuable trade secrets and proprietary business information.\n\nYou expressly agree that you SHALL NOT, under any circumstances: (a) record, capture, screenshot, or screen-record any audio or content within the App; (b) reproduce, redistribute, transmit, share, post, or publish any Protected Content to any third party, social media platform, or external system; (c) use any Protected Content for any purpose other than your own sales training or, for company accounts, your authorized work with the subscribing company; (d) circumvent, disable, or attempt to bypass any technical protection measures (including but not limited to screen-capture protection) implemented by the App.\n\nUnauthorized recording, distribution, or theft of Protected Content constitutes a material breach of these Terms and may result in immediate termination, civil liability for damages (including but not limited to lost profits, statutory damages, and attorneys\' fees), and criminal prosecution under applicable trade secret, copyright, and computer fraud laws.',
  },
  {
    title: '6. Data & Privacy',
    body:
      'For company accounts, the App processes audio recordings, transcripts, and associated metadata on behalf of your company (the subscribing company). Personal information collected or generated through the App is subject to the SLAB Training Privacy Policy. PII redaction is performed automatically as a convenience feature; it does not guarantee the complete removal of all personal data from transcripts. You should not upload recordings that contain sensitive information beyond what is necessary for your legitimate sales activities.',
  },
  {
    title: '7. Acceptable Use',
    body:
      'You agree not to: (a) use the App for any unlawful purpose or in violation of any applicable laws; (b) record individuals without their legally required consent; (c) share your account credentials with any third party; (d) attempt to reverse-engineer, decompile, or tamper with the App; (e) upload malicious content or attempt to circumvent security measures; or (f) use the App to harass, defame, or harm any individual.',
  },
  {
    title: '8. Intellectual Property',
    body:
      'All content, features, and functionality of the App—including software, design, text, graphics, and logos—are owned by SLAB Training and are protected by applicable intellectual property laws. Your use of the App does not grant you any ownership rights. Transcripts and recordings generated through a company account remain the property of the subscribing company.',
  },
  {
    title: '9. Disclaimers',
    body:
      'THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. SLAB TRAINING DOES NOT WARRANT THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES. AI-GENERATED TRANSCRIPTS MAY CONTAIN INACCURACIES; THEY ARE PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND SHOULD NOT BE RELIED UPON AS VERBATIM RECORDS.',
  },
  {
    title: '10. Limitation of Liability',
    body:
      'TO THE FULLEST EXTENT PERMITTED BY LAW, SLAB TRAINING SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATING TO YOUR USE OF THE APP, INCLUDING BUT NOT LIMITED TO DAMAGES ARISING FROM UNAUTHORIZED RECORDINGS, DATA BREACHES, OR TRANSCRIPT INACCURACIES.',
  },
  {
    title: '11. Termination',
    body:
      'SLAB Training may suspend or terminate your access to the App at any time, with or without notice, for conduct that violates these Terms or is otherwise harmful to other users, SLAB Training, or third parties. Upon termination, your right to use the App ceases immediately.',
  },
  {
    title: '12. Changes to Terms',
    body:
      'SLAB Training reserves the right to modify these Terms at any time. Updated Terms will be made available within the App, and you may be required to re-accept the Terms to continue using the App. Your continued use of the App after changes are posted constitutes your acceptance of the revised Terms.',
  },
  {
    title: '13. Governing Law',
    body:
      'These Terms are governed by the laws of the State of Idaho, United States, without regard to its conflict-of-law provisions. Any disputes arising under these Terms shall be resolved exclusively in the state or federal courts located in Idaho.',
  },
  {
    title: '14. Paid Plans, Cancellation & Refunds',
    body:
      'SLAB Pro: Individuals can use the App on a free plan or subscribe to SLAB Pro for a monthly fee, shown at checkout. Payment is handled by our payment processor, Stripe, on our website. Any sales tax that applies is added at checkout.\n\nFree trial: The first time you subscribe, SLAB Pro may start with a free trial. If you do not cancel before the trial ends, your payment method is charged the monthly fee when it ends.\n\nRenewal: SLAB Pro renews every month and your payment method is charged each month until you cancel. If we change the price, we will tell you by email at least 30 days before the new price applies to you.\n\nCancelling: You can cancel at any time from your profile ("Manage or cancel") or by emailing us. When you cancel, you keep SLAB Pro until the end of the period you already paid for, and you are not charged again. Deleting your account also cancels SLAB Pro.\n\nRefunds: Payments are not refunded for partial months or for time you did not use, except where the law requires it. If you were charged by mistake, or charged after you cancelled, email us within 30 days of the charge and we will refund it.\n\nCompany plans: If you use the App through your company, your company\'s agreement with SLAB Training covers payment, and this section does not apply to you.',
  },
  {
    title: '15. Contact',
    body:
      'If you have questions about these Terms, please contact us at:\n\nSLAB Training\nduncan@slabtraining.com\n(208) 212-6891',
  },
]
