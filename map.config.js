/* ══════════════════════════════════════════════════════════════════════════
   map.config.js — THIS is the file you edit to make the map your own.
   ══════════════════════════════════════════════════════════════════════════

   index.html is the ENGINE (the paper wall, the travelling fox, the smooth
   scroll, the seamless loop). It never needs editing. Everything that makes
   this map *Floyd's* — his name, his eras, his notes, his aphorisms, which
   artwork sits where — lives here as plain data.

   ── the two coordinate rules you need ──
   • x runs WEST→EAST along the route. Bigger x = further into the journey.
     Chapters sit ~16 apart. The opening is around x=5; chapter 0 near x=15.
   • y is HEIGHT on the paper wall. y≈2–3 sits low near the route; y≈6–7 is
     up near the top of the wall. Notes usually live around y=6.
   Every placement field is OPTIONAL — leave x/y/h/tilt off and the engine
   lays the piece out on sensible defaults. Painted art (`art` / `props`)
   is the one thing that needs an explicit x.
   ══════════════════════════════════════════════════════════════════════════ */

export const MAP = {
  /* ── who this map is for ── */
  title: 'The Field Map of Floyd Rocker',      // browser tab
  badge: 'F. Rocker',                          // the little corner stamp (top-left HUD)
  odometerKm: 15000,                           // the "km charted" reading at the far end of the route

  /* ── the opening panel (the title card you land on) ── */
  opening: {
    headline: ['The Field Map of', 'Floyd Rocker'],
    tagline:  'a life, charted',
    arc:      'Garage kid  →  ad man  →  Apple marcom  →  a studio of one',
    hero:     { image: 'fox-hero.png', caption: 'fig. 0 — the traveller' },
    props: [
      { file: 'prop-compass.png', x: 3.4,  h: 1.2, zBack: 1.6, sway: .01 },
      { file: 'prop-twine.png',   x: 13.6, h: .85, zBack: 1.2, sway: .012 },
    ],
  },

  /* ── the mascot: the traveller who carries you east ── */
  mascot: {
    scale: 1.15,
    sit:   { file: 'fox.png',        h: 1.3,  yOff: 0, perch: [-.19, 0] },
    walkA: { file: 'fox-walk-a.png', h: 0.72 },
    walkB: { file: 'fox-walk-b.png', h: 0.72 },
  },

  /* ── the vehicles: each era can hand the mascot a ride ── */
  vehicles: {
    moto:  { file: 'moto.png',  h: 1.65, yOff: -.52, perch: [.22,  -.04] },
    plane: { file: 'plane.png', h: 2.35, yOff: .1,   perch: [1.12,  .08], flies: true },
  },

  /* ── THE CHAPTERS — the waypoints, west to east ──
     The engine spaces them ~16 apart (cx ≈ 15.2, 31.2, 47.2, 63.2, 79.2)
     and loops back to the opening after the finale.                        */
  chapters: [
    {
      id: 'garage-years',
      ride: 'moto',
      note: {
        title: '01 · the garage years',
        lines: ['Time with my dad and grandmother.', 'Learning patience, resilience,',
                'compassion, and empathy —', 'showing up right, staying authentic.'],
      },
      aphorism: { lines: ['“Show up the right way,', ' as who you really are.”'], ink: '#66713f' },
      art: [ { file: 'garage-workbench.png', x: 22.5, y: 2.6, h: 5.6, wallPin: true, sway: 0 } ],
    },

    {
      id: 'advertising',
      ride: 'plane',
      note: {
        title: '02 · advertising',
        lines: ['The 80s, in creative agencies —', 'steeped in creative services production.',
                'Levi’s and Audi on the desk;', 'old folks in jeans, Miles Levin in London.'],
      },
      aphorism: { lines: ['“The best campaigns don’t sell —', ' they ring true.”'], ink: '#4c6378' },
      art: [ { file: 'ad-agency.png', x: 39, y: 2.5, h: 5.6, wallPin: true, sway: 0 } ],
    },

    {
      id: 'apple',
      // on foot from here — the second half of the map slows down
      note: {
        title: '03 · marcom @ apple',
        lines: ['Fifteen years in — and counting.', 'Fortunate to work on amazing launches,',
                'but what stays is the people.', 'Still growing into who I am.'],
      },
      aphorism: { lines: ['“The launches fade.', ' The people stay.”'], ink: '#694f66' },
      art: [ { file: 'apple-park.png', x: 54.5, y: 2.5, h: 5.4, wallPin: true, sway: 0 } ],
      props: [
        { file: 'prop-inkpot.png',    x: 49.5, h: 1.2, zBack: 1.3, sway: .01 },
        { file: 'prop-magnifier.png', x: 58.6, h: 1.1, zBack: 1.2, sway: .012 },
      ],
    },

    {
      id: 'going-solo',
      note: {
        title: '04 · going solo',
        lines: ['Quietly underway, and the road ahead —', 'a one-man creative studio.',
                'Helping others tell their story', 'with authenticity.'],
      },
      aphorism: { lines: ['“Everyone has a story.', ' Tell it true.”'], ink: '#96543f' },
      props: [ { file: 'prop-tea.png', x: 70.8, h: .85, zBack: 1.3, sway: .01 } ],
    },

    {
      id: 'coaching',
      finale: true,   // doubles across the loop seam so the wrap is invisible
      note: {
        title: '05 · coaching & mentoring',
        lines: ['Coaching the future leaders,', 'instilling what was instilled in me:',
                'be authentic, show up', 'as who you are.'],
      },
      aphorism: { lines: ['“Don’t give away your power.”'], ink: '#cf7a35' },
      art: [ { file: 'lighthouse-mentor.png', x: 86.3, y: 2.45, h: 5.4, wallPin: true, sway: 0 } ],
      // free handwriting straight on the map — the closing line
      extraWriting: [
        { lines: ['what was instilled in me, passed on —', 'the map is never finished →'], ink: '#8a765a',
          x: 92.4, y: 2.6, h: 1.15, tilt: -.015, font: '500 52px "Caveat"' },
      ],
    },
  ],
};
