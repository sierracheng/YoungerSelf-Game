# Mindlight — Clickable Prototype Solution Doc

This file is the source of truth for the prototype. Update this file BEFORE making code changes.

## 1. Goal

A clickable, mobile-sized (390×844) React prototype for **Mindlight**, a self-reflection
"game" for young adults in life transitions. 8 screens, all client-side state, no backend,
no TypeScript, no Tailwind, no external UI kit.

## 2. Visual style (reference-driven)

Reference images (moodboard) show:
- Off-white / cream card backgrounds (`#FFF9F2`-ish), not pure white — softer than stark white.
- **Thick black outlines** (2.5–3px) on every card, button, and illustration container.
- Flat, chunky, hand-drawn-feeling doodle illustrations (rounded shapes, simple faces).
- Big fully-rounded "pill" primary buttons in bright accent colors (yellow, purple/lavender)
  with black outline, sitting inside cards.
- Small rounded badge/icon chips (circular, pastel, black outline) used as leading icons.
- Dot carousels (small circle, one active dot larger/darker).
- Lock icons / progress bar as UI accent motifs.
- Soft drop shadow offset down-right from black-outlined cards (sticker-like "pop off page" feel).
- Rounded, friendly sans-serif type; bold headings, regular body.

Applying this to Mindlight's pastel palette (pink, lavender, yellow, mint, light blue):

### Design tokens (CSS variables in `styles.css`)
- `--bg-app`: #FDF8F0 (warm off-white page/card background)
- `--ink`: #1E1B16 (near-black outline/text, slightly warm not pure #000)
- `--pink`: #FFD6E4
- `--lavender`: #E3D9FF
- `--yellow`: #FFE79A
- `--mint`: #C8F2DD
- `--sky`: #CDEBFF
- `--pink-deep` / `--lavender-deep` etc: slightly saturated variants for active/selected states
- `--radius-lg`: 28px (cards), `--radius-md`: 20px (rows/buttons), `--radius-pill`: 999px
- `--shadow-soft` / `--shadow-soft-sm`: soft, blurred, low-opacity ambient shadows (no hard black
  offset) — matches the second moodboard reference (piggy-bank illustration), which uses gentle
  drop shadows under clean-outlined cards rather than a hard "sticker pop" shadow.
- `--font`: system rounded stack: `-apple-system, "SF Pro Rounded", "Segoe UI Rounded", "Nunito", sans-serif`

### Component visual rules (revised — see §9 changelog)
- Cards/buttons: solid fill + `2.5px solid var(--ink)` border + soft blurred ambient shadow
  (`--shadow-soft`), no hard black offset shadow. Outlines carry the "bold sticker" feeling;
  shadows stay soft/atmospheric, per the piggy-bank reference image.
- Active/pressed state: a gentle `scale(0.97)` + reduced shadow, no translate-into-hard-shadow.
- Selected option cards: border stays black, fill switches to a deeper accent tone + slightly
  larger soft shadow (no black hard shadow) for a touch of lift.
- Icons: custom inline SVG doodles (circles/blobs/simple faces), not photographic, 2.5px black
  stroke, pastel fill — built once as a small icon library (`DoodleIcon`) keyed by name.
- Carousel dots: small circles, inactive = outline only, active = filled ink dot, wider (pill).

## 3. Tech setup

Minimal Vite + React (JS only, `.jsx`) so `App.jsx` / `styles.css` can be edited directly and
run with `npm install && npm run dev`. No TypeScript, no Tailwind, no component libraries —
only `react` / `react-dom` + Vite as the dev server/bundler.

```
mindlight-prototype/
  index.html
  package.json
  vite.config.js
  src/
    main.jsx        (mounts <App /> — boilerplate only)
    App.jsx          (ALL components + screens, per spec)
    styles.css        (ALL styling, per spec)
solution.md
```

## 4. State model (in `App`)

```js
const [screen, setScreen] = useState('welcome')
// 'welcome' | 'concern' | 'youngerSelfSetup' | 'previewYoungerSelf'
// | 'home' | 'scene' | 'mirrorCard' | 'anchorAction'

const [answers, setAnswers] = useState({
  weighingOn: null,          // screen1 selected option id
  concern: null,             // screen2 selected option id
  concernNote: '',           // screen2 optional textarea
  memoryClues: [],           // screen3 selected memory card ids (multi)
  personalityChips: [],      // screen3 selected chips (multi)
  customClue1: '', customClue2: '', // screen3 optional inputs
  regenCount: 0,             // screen4 "Regenerate" bump, varies preview text/avatar seed
  sceneChoice: null,         // screen6 selected choice id
  mirrorReflectionText: '',  // screen7 textarea
  mirrorSaved: false,        // screen7 "Yes save" vs "Let it go"
  savedMirrorCards: [...3 default cards...], // screen5 list, grows when a card is saved
  anchorSentence: null,      // screen8 selected sentence id
  anchorAction: null,        // screen8 selected action id
})
```

Screen navigation is simple `setScreen('x')` calls passed down as props (no router).
A `direction` piece of state + CSS transition class gives a subtle slide/fade between
screens (transform+opacity transition on the screen container, no library).

## 5. Components (all inside `App.jsx`, per required structure)

- `App` — owns state, renders `PhoneFrame` > `StatusBar` + current screen component.
- `PhoneFrame` — 390×844 rounded device shell, notch, centers on page.
- `StatusBar` — fake iOS status bar (time, signal/wifi/battery glyphs).
- `Header` — app name "Mindlight" wordmark + optional back arrow + optional title, shared
  across screens.
- `OptionCard` — generic selectable card (used by screen 1 as big card w/ icon+chevron, and
  reused in configurable "row" mode for screen 2 radio rows). Props: icon, label, selected,
  onClick, variant ('card' | 'row'), accent color.
- `PrimaryButton` — big pill button, accent-colored, black outline, pop shadow, disabled state.
- `SecondaryButton` — outline-only pill button (ink border, transparent/white fill).
- `DoodleIcon` — small inline-SVG icon library keyed by `name`, pastel fill + black stroke.
- `WelcomeScreen` (Screen 1)
- `ConcernScreen` (Screen 2)
- `YoungerSelfSetupScreen` (Screen 3)
- `PreviewYoungerSelfScreen` (Screen 4)
- `HomeScreen` (Screen 5)
- `SceneScreen` (Screen 6)
- `MirrorCardScreen` (Screen 7)
- `AnchorActionScreen` (Screen 8)

Small extra internal-only helpers (not in the required list, kept private/local, not exported
separately as top-level "screens"): `ChipButton` (personality chip), `MemoryCard` (screen 3
grid card), `SceneIllustration` (reusable classroom scene SVG used on screens 4/5/6),
`MirrorIllustration`, `BottomNav` (screen 5 nav bar), `CarouselDots`.

## 6. Screen-by-screen content notes

1. **Welcome** — 4 big OptionCards (behind / don't know what I want / comparing / chose wrong),
   single-select, Start disabled until a selection is made (soft nudge, not a hard block —
   actually: allow Start always, but highlight selected). Decorative doodles (stars/sparkles)
   scattered on the header area.
2. **Concern** — 6 row-style OptionCards w/ radio circle + icon, single-select; optional
   textarea below with label "add a few words · optional"; Continue.
3. **Younger Self Setup** — 2×3 grid of `MemoryCard` (toy, school days, activity, place,
   proud moment, little joys), multi-select; "pick a few clues" caption; 6 `ChipButton`
   personality chips, multi-select; 2 optional custom text inputs; Generate button.
4. **Preview Younger Self** — big illustrated scene card (classroom + younger-self SVG),
   description card with quoted reflection text, Continue / Edit / Regenerate. Regenerate
   cycles through 3 preset description variants + slight illustration recolor (seed).
5. **Home** — scene illustration card w/ "A moment from your story" label + carousel dots,
   Start scene button, "Current Mirror Cards" horizontal-scroll row (3 cards from state),
   "To-do Action" card, bottom nav (Dashboard/Cards/More, non-functional except styling).
6. **Scene Intro / Choice** — back arrow, narrative card, classroom illustration, small
   reflection bullet card, "what do you do?" + 3 big choice buttons w/ icons. Selecting one
   auto-advances (slight delay/visual feedback) to Mirror Card screen.
7. **Mirror Card + Reflection** — back arrow, big Mirror Card (icon + title + 3 bullet body
   lines — content varies slightly by which scene choice was picked, mapped via a small
   lookup), reflection textarea, "Does this feel like you today?" + Yes/Edit/Let it go.
   Yes → push card into `savedMirrorCards`, go Home... 

   *(Spec says Screen 7 → Screen 8, not home — corrected below.)*
   Actually per spec: "Yes, save this card" moves to Screen 8. "Let it go" also moves to
   Screen 8 (without saving). Implemented as such.
8. **Anchor + Action** — back arrow, 3 selectable sentence OptionCards, "choose one small
   action for tomorrow" + 3 selectable action OptionCards, Edit wording / Add my own
   (secondary, cosmetic), "return to home" PrimaryButton → Screen 5, and if a mirror card
   was pending-saved in step 7 it gets committed into `savedMirrorCards` at this point.

## 7. Language guardrails (product requirement)

- Never use: reward, score, badge (as gamification), streak, level, achievement, diagnosis,
  disorder, therapy, treatment.
- Use "Mirror Card" consistently. Frame system output as reflection ("you tend to…", "this
  scene shows…"), never evaluation ("correct", "wrong", "you failed").
- Bottom nav label "Cards" (not "Achievements"/"Rewards").

## 8. Build/run

```
cd mindlight-prototype
npm install
npm run dev
```

## 9. Status

- [x] solution.md drafted
- [x] Vite scaffold (package.json, vite.config.js, index.html, main.jsx)
- [x] styles.css design system + all screen styles
- [x] App.jsx — shared components (PhoneFrame, StatusBar, Header, OptionCard, PrimaryButton,
      SecondaryButton, DoodleIcon)
- [x] App.jsx — Screens 1–4
- [x] App.jsx — Screens 5–8
- [x] Manual click-through smoke test of full flow — automated click-through of all
      8 screens confirmed via headless Chrome screenshots; state (selections, saved
      Mirror Cards, regenerate) persists correctly across navigation.

## 10. Notes from testing

- Initial `MirrorIllustration` (Screen 7) used a badge/medal silhouette (rounded
  shield + ribbon tails) which visually read as an achievement badge — this
  conflicts with the "no reward/badge/achievement language or imagery" rule.
  Replaced with a plain hand mirror (oval + straight handle) to stay on-brand.

## 11. Changelog — softened shadow treatment

Per user feedback: remove the hard black "sticker pop" drop shadow used on every card/
button, and lean further into the piggy-bank moodboard reference (soft blurred shadows,
clean outlined illustrations, no heavy offset shadow chrome). Changes:

- Replaced `--shadow-pop` / `--shadow-pop-sm` (hard `Npx Npx 0 var(--ink)`, no blur) with
  `--shadow-soft` / `--shadow-soft-sm` (blurred, low-opacity, no color-matched-to-ink offset).
- `.phone-frame` no longer has a hard `8px 8px 0 var(--ink)` shell shadow — just a soft
  ambient shadow so the device floats naturally on the page background.
- All `:active` press states changed from "translate into a hard shadow" to a gentle
  `scale(0.97)` + reduced soft shadow — still feels tappable, no black shadow anywhere.
- Selected states (`.option-card.selected`, `.memory-card.selected`, `.chip.selected`,
  `.choice-btn.selected`) now use a slightly larger soft shadow instead of the hard one.
- Black 2.5px outlines are unchanged — outlines still carry the bold/playful look, shadows
  are now purely soft/atmospheric.

## 12. Changelog — cooking-app moodboard vibe (still no black shadow)

Third reference image (taco/cooking app onboarding + level list) pointed at a few more
reusable motifs, applied without reintroducing a hard black shadow and without borrowing
any of its progression/level/lock language (Mindlight explicitly avoids that):

- **Circular "play" affordance**: the reference's Level cards pair a bold color-block card
  with a small white circular button holding a play triangle, signaling "tap to enter."
  Reused this idea for the Home screen's "Start scene" action — it's now a mint card
  (title + one-line subtitle) with a white circular play badge on the right, instead of a
  plain pill button. Added a `play` glyph to the `DoodleIcon`/`ICONS` set for this.
- Kept cream/off-white card backgrounds, bold rounded headlines, and pastel color-block
  fills — already present from earlier passes.
- Explicitly did **not** copy: progress bars, "Level N" labels, checkmarks/completed state,
  or lock icons — those all read as gamification/achievement language, which the product
  brief rules out.

## 13. Changelog — combining the cooking-app + piggy-bank moodboards

User asked to blend both reference images' style rather than lean on one. What each
contributes, and how it's applied to `ClassroomScene` (the shared illustration used on
Preview/Home/Scene screens) without conflicting with earlier "no hard shadow" / "no
gamification" decisions:

- **From the cooking-app reference**: cream/white card chrome, thick black outlines,
  bold rounded headlines, color-block cards, circular play badge — all already applied
  in §12 and unchanged here.
- **From the piggy-bank ("Co") reference, newly applied**:
  - A soft organic **blob/cloud backdrop shape** (built from overlapping plain circles,
    no stroke) behind the character, instead of a flat rectangular "sky" background —
    mirrors the Co illustration's rounded cloud silhouette sitting behind the piggy bank.
  - A small **comic-style speech-bubble doodle** (rounded rect + tail + tiny sparkle)
    floating near the character's head — mirrors Co's "↑ ⌇⌇⌇⌇ $" annotation bubble, reusing
    the sticker vocabulary already established on the Welcome screen.
- Net effect: the illustration keeps its thick black outlines and cream/pastel card
  chrome (cooking-app), but now sits on a softer, rounded organic backdrop with a playful
  annotation accent (piggy-bank).
