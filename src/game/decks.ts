/**
 * The slide decks Marshall shows in Ace's Lab lessons, by module number, so a rep can read them without the video
 * (Duncan 2026-12-21). They are Marshall's own public pages: an edit he publishes shows here without an app update.
 * Module 12 has a deck but no lesson yet; it shows up once a "Module 12 · …" video is added.
 */
const deck = (id: string) => `https://claude.ai/artifact/${id}`

const ACE_DECKS: Record<number, string> = {
  1: deck('FeHuZujdwUi336HGJpEW8C'),
  2: deck('MvbV2J8Y8H5hzUz6zdTaYc'),
  3: deck('A2H9wHN8jDn6bwKkhAgCpR'),
  4: deck('MVfyvc79FPNYpqZqP4iZwG'),
  5: deck('2zEq9hSPQH9PWtJNZdEa7T'),
  6: deck('APDCG4LSHKqQToLYa4M6E1'),
  7: deck('4ZVsVM7cKSfDJXHa82jft1'),
  8: deck('H11ZgJUe57iUWsp1LsZqgA'),
  9: deck('PAZaZHWd2h4oXiZ5fLwSzk'),
  10: deck('UzLPzpWX8yDeTAkP5AdAPe'),
  11: deck('KM7FjewoQ2JaqFX9PZo9bc'),
  12: deck('2SfY47oiHeXUGNSdSdExy2'),
  13: deck('HMV7DMCfQLhHmhFNjVyvKT'),
  14: deck('RZqg6fz38of3jFohAwWZEC'),
  15: deck('ChGDvmrfxREG3Kk5V3HHqD'),
  16: deck('QnrbhCJN75mLPkyy8hdNLm'),
  17: deck('KUxxziEnxY28q7TbQNhZFy'),
}

export const aceDeck = (module: number | null): string | undefined => (module == null ? undefined : ACE_DECKS[module])

/** Only a deck page opens in the reader */
export const isDeckUrl = (url: string): boolean => /^https:\/\/claude\.ai\/artifact\/[\w-]+$/.test(url)
