import React, { useState } from 'react'

/* =========================================================================
   Mindlight — clickable prototype
   Plain JS + React only (no TypeScript, no Tailwind, no UI kit).
   All 8 screens live in this single file per the requested project
   structure (App.jsx + styles.css). See solution.md for the full plan.
   ========================================================================= */

/* -------------------------------------------------------------------------
   DoodleIcon — a tiny hand-drawn-feeling icon library.
   Every icon is built from plain SVG primitives (no image assets) so the
   whole prototype stays self-contained. Icons are intentionally simple/
   sticker-like rather than literal illustrations.
   ------------------------------------------------------------------------- */

const INK = '#201C16'

function IconSvg({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

const ICONS = {
  behind: (
    <IconSvg>
      <path d="M6 4h12L13 12l5 8H6l5-8-5-8z" />
    </IconSvg>
  ),
  unknown: (
    <IconSvg>
      <circle cx="12" cy="12" r="9" />
      <text x="12" y="16.5" fontSize="11" fontWeight="800" textAnchor="middle" stroke="none" fill={INK}>
        ?
      </text>
    </IconSvg>
  ),
  compare: (
    <IconSvg>
      <rect x="6" y="10" width="4" height="9" rx="1.4" />
      <rect x="14" y="5" width="4" height="14" rx="1.4" />
    </IconSvg>
  ),
  wrong: (
    <IconSvg>
      <path d="M12 21V11" />
      <path d="M12 11L6 5" />
      <path d="M12 11L18 5" />
      <circle cx="6" cy="4.2" r="1.3" fill={INK} stroke="none" />
      <circle cx="18" cy="4.2" r="1.3" fill={INK} stroke="none" />
    </IconSvg>
  ),
  anxious: (
    <IconSvg>
      <path d="M4 12c1.5-4 4.5-6 7-4.4 2 1.3 1.6 4-.4 4.6-1.6.5-2.6-1-1.5-2.2 1-1 3 0 3.4 1.8.5 2.4-1.6 4.6-4 4.6" />
    </IconSvg>
  ),
  sad: (
    <IconSvg>
      <path d="M6.5 13a3.8 3.8 0 0 1 .4-7.6A4.8 4.8 0 0 1 16 4a3.3 3.3 0 0 1 1 6.4" />
      <path d="M8.5 17v2M12 17v2.6M15.5 17v2" />
    </IconSvg>
  ),
  lonely: (
    <IconSvg>
      <path d="M12 4l1.8 4.6 4.7.4-3.7 3 1.2 5-4-2.8-4 2.8 1.2-5-3.7-3 4.7-.4L12 4z" />
    </IconSvg>
  ),
  tired: (
    <IconSvg>
      <text x="4" y="10" fontSize="6" fontWeight="800" stroke="none" fill={INK}>z</text>
      <text x="9" y="15.5" fontSize="8" fontWeight="800" stroke="none" fill={INK}>z</text>
      <text x="15" y="21" fontSize="10" fontWeight="800" stroke="none" fill={INK}>Z</text>
    </IconSvg>
  ),
  stuck: (
    <IconSvg>
      <path d="M4 12c2-4 6-4 8 0s6 4 8 0" />
      <path d="M4 12c2 4 6 4 8 0s6-4 8 0" />
    </IconSvg>
  ),
  other: (
    <IconSvg>
      <circle cx="6" cy="12" r="1.5" fill={INK} stroke="none" />
      <circle cx="12" cy="12" r="1.5" fill={INK} stroke="none" />
      <circle cx="18" cy="12" r="1.5" fill={INK} stroke="none" />
    </IconSvg>
  ),
  toy: (
    <IconSvg>
      <circle cx="12" cy="13.5" r="6" />
      <circle cx="6.4" cy="7.2" r="2.2" />
      <circle cx="17.6" cy="7.2" r="2.2" />
      <circle cx="9.6" cy="13" r="0.9" fill={INK} stroke="none" />
      <circle cx="14.4" cy="13" r="0.9" fill={INK} stroke="none" />
      <path d="M9.8 16.3q2.2 1.6 4.4 0" />
    </IconSvg>
  ),
  school: (
    <IconSvg>
      <path d="M12 6.2c-2-1.6-5-2-8-1v13c3-1 6-.6 8 1 2-1.6 5-2 8-1v-13c-3-1-6-.6-8 1z" />
      <path d="M12 6.2v13" />
    </IconSvg>
  ),
  activity: (
    <IconSvg>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.3l2.6 1.9-1 3-3.2 0-1-3z" />
    </IconSvg>
  ),
  place: (
    <IconSvg>
      <path d="M4 12l8-7 8 7" />
      <path d="M6 11v8h12v-8" />
      <path d="M10 19v-5h4v5" />
    </IconSvg>
  ),
  moment: (
    <IconSvg>
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
      <path d="M6.5 6.5l2.6 2.6M14.9 14.9l2.6 2.6M17.5 6.5l-2.6 2.6M9.1 14.9l-2.6 2.6" />
    </IconSvg>
  ),
  joy: (
    <IconSvg>
      <path d="M12 20s-7.2-4.4-9.4-9C1.3 7 3.3 4 6.6 4 9 4 10.8 5.5 12 7.5 13.2 5.5 15 4 17.4 4c3.3 0 5.3 3 4 7-2.2 4.6-9.4 9-9.4 9z" />
    </IconSvg>
  ),
  breathe: (
    <IconSvg>
      <path d="M4 9c3 0 3-3 6-3s3 4 6 4 3-2.5 4-2" />
      <path d="M4 16c3 0 3 3 6 3s3-4 6-4 3 2.5 4 2" />
    </IconSvg>
  ),
  copy: (
    <IconSvg>
      <path d="M2 12s4-6.2 10-6.2 10 6.2 10 6.2-4 6.2-10 6.2S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </IconSvg>
  ),
  giveup: (
    <IconSvg>
      <path d="M4.5 18.3L14 8.8l2.2 2.2-9.5 9.5H4.5v-2.2z" />
      <path d="M13 6.8l2.5 2.5" />
    </IconSvg>
  ),
  mirror: (
    <IconSvg>
      <circle cx="12" cy="10" r="6.4" />
      <path d="M12 16.4V21" />
      <path d="M9 21h6" />
      <path d="M9 9c.6-1.6 2-2.4 3.6-2" />
    </IconSvg>
  ),
  water: (
    <IconSvg>
      <path d="M12 3c4 5 7 8.6 7 12a7 7 0 1 1-14 0c0-3.4 3-7 7-12z" />
    </IconSvg>
  ),
  break: (
    <IconSvg>
      <circle cx="12" cy="13" r="7.2" />
      <path d="M12 9v4l3 2" />
      <path d="M9.2 3.4h5.6" />
    </IconSvg>
  ),
  selfkind: (
    <IconSvg>
      <path d="M12 20s-7.2-4.4-9.4-9C1.3 7 3.3 4 6.6 4 9 4 10.8 5.5 12 7.5 13.2 5.5 15 4 17.4 4c3.3 0 5.3 3 4 7-2.2 4.6-9.4 9-9.4 9z" />
    </IconSvg>
  ),
  chevron: (
    <IconSvg>
      <path d="M9 5l7 7-7 7" />
    </IconSvg>
  ),
  play: (
    <IconSvg>
      <path d="M8.5 6.5v11l9-5.5-9-5.5z" fill={INK} stroke="none" />
    </IconSvg>
  ),
  back: (
    <IconSvg>
      <path d="M15 5l-7 7 7 7" />
    </IconSvg>
  ),
}

function DoodleIcon({ name, bg = 'white', size = 'md' }) {
  const sizeClass = size === 'sm' ? 'sz-sm' : size === 'lg' ? 'sz-lg' : ''
  return (
    <span className={`icon-badge bg-${bg} ${sizeClass}`}>
      {ICONS[name] || ICONS.other}
    </span>
  )
}

/* -------------------------------------------------------------------------
   ClassroomScene — one reusable illustration reused (with small variations)
   as the "younger self in a classroom" moment on the preview, home and
   scene screens, as requested by the spec.
   ------------------------------------------------------------------------- */

function ClassroomScene({ mood = 'soft', seed = 0 }) {
  const mouths = {
    soft: 'M144 148q8 7 16 0',
    unsure: 'M144 150q8 -3 16 0',
    thinking: 'M146 149h12',
  }
  const hairTilt = seed % 2 === 0 ? -4 : 4

  return (
    <svg viewBox="0 0 320 210" className="scene-illustration">
      {/* soft organic blob backdrop (piggy-bank-reference cloud shape), sitting on
          the scene-card's own pastel background instead of a flat rectangle */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="70" cy="88" r="66" />
        <circle cx="160" cy="58" r="80" />
        <circle cx="252" cy="92" r="70" />
        <circle cx="170" cy="128" r="86" />
      </g>
      {/* floor */}
      <rect x="0" y="150" width="320" height="60" fill="#F4E9D8" />
      {/* window */}
      <rect x="230" y="24" width="62" height="52" rx="10" fill="#FFF6DC" stroke={INK} strokeWidth="2.4" />
      <line x1="261" y1="24" x2="261" y2="76" stroke={INK} strokeWidth="2" />
      <line x1="230" y1="50" x2="292" y2="50" stroke={INK} strokeWidth="2" />
      <circle cx="246" cy="38" r="6" fill="#FFE79A" stroke={INK} strokeWidth="2" />
      {/* shelf + plant */}
      <rect x="24" y="60" width="52" height="10" rx="3" fill="#FFD6E4" stroke={INK} strokeWidth="2" />
      <path d="M46 60c0-10 8-16 8-16s8 6 8 16" fill="#C8F2DD" stroke={INK} strokeWidth="2" />
      {/* desk */}
      <rect x="118" y="150" width="110" height="10" rx="3" fill="#E3D9FF" stroke={INK} strokeWidth="2.4" />
      <rect x="126" y="160" width="8" height="34" fill="#E3D9FF" stroke={INK} strokeWidth="2" />
      <rect x="212" y="160" width="8" height="34" fill="#E3D9FF" stroke={INK} strokeWidth="2" />
      {/* character body */}
      <g transform={`rotate(${hairTilt / 3} 173 160)`}>
        <rect x="150" y="120" width="46" height="40" rx="16" fill="#FFD6E4" stroke={INK} strokeWidth="2.4" />
        {/* head */}
        <circle cx="173" cy="98" r="26" fill="#FFF1DD" stroke={INK} strokeWidth="2.4" />
        {/* hair */}
        <path
          d={`M149 92c-2-14 8-24 24-24s26 10 24 24c-6-6-14-8-24-8s-18 2-24 8z`}
          fill="#5A4632"
          stroke={INK}
          strokeWidth="2.2"
          transform={`rotate(${hairTilt} 173 76)`}
        />
        {/* eyes */}
        <circle cx="164" cy="99" r="2.4" fill={INK} />
        <circle cx="182" cy="99" r="2.4" fill={INK} />
        {/* cheeks */}
        <circle cx="158" cy="106" r="4" fill="#FFB3CF" opacity="0.7" />
        <circle cx="188" cy="106" r="4" fill="#FFB3CF" opacity="0.7" />
        {/* mouth */}
        <path d={mouths[mood] || mouths.soft} stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* arms resting on desk */}
        <path d="M152 150q-6 6 2 12" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M194 150q6 6-2 12" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
      {/* chair legs */}
      <line x1="160" y1="196" x2="156" y2="208" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="186" y1="196" x2="190" y2="208" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* little floating doodles */}
      <path d="M40 120l2.4 5.6L48 128l-5.6 2.4L40 136l-2.4-5.6L32 128l5.6-2.4z" fill="#FFE79A" stroke={INK} strokeWidth="1.6" />
      <circle cx="270" cy="120" r="5" fill="#C8F2DD" stroke={INK} strokeWidth="1.8" />
      {/* comic-style speech-bubble doodle (piggy-bank-reference annotation motif) */}
      <g transform="translate(200 46)">
        <path d="M0 8a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v10a8 8 0 0 1-8 8H14l-8 7v-7a8 8 0 0 1-6-7.7z"
          fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
        <path d="M15 13l1.6 3.9 3.9 1.6-3.9 1.6L15 24l-1.6-3.9L9.5 18.5l3.9-1.6z" fill="#FFE79A" stroke={INK} strokeWidth="1.1" />
        <path d="M27 13.5h10M27 18h7" stroke={INK} strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      </g>
    </svg>
  )
}

function MirrorIllustration() {
  {/* A plain hand mirror (oval + handle) — deliberately not badge/medal-shaped,
      since Mindlight avoids achievement/reward visual language. */}
  return (
    <svg viewBox="0 0 140 150" width="120" height="128">
      <rect x="63" y="96" width="14" height="38" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="70" cy="52" rx="42" ry="44" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="70" cy="52" rx="30" ry="32" fill="#E3D9FF" stroke={INK} strokeWidth="2" />
      <path d="M62 48l3.5 8.6L74.4 58l-6.6 5.4L69.6 72 62 67l-7.6 5 1.8-8.6L48.6 58l8.9-1.4z"
        fill="#FFE79A" stroke={INK} strokeWidth="1.6" />
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Shared chrome: PhoneFrame, StatusBar, Header
   ------------------------------------------------------------------------- */

function PhoneFrame({ children }) {
  return (
    <div className="app-page">
      <div className="phone-frame">
        <div className="phone-notch" />
        <StatusBar />
        {children}
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <span className="status-bar__icons">
        <span className="status-bar__bars">
          <span /><span /><span /><span />
        </span>
        <span className="status-bar__battery"><i /></span>
      </span>
    </div>
  )
}

function Header({ title, subtitle, onBack }) {
  return (
    <div className="stack-sm">
      <div className="app-header">
        {onBack && (
          <button className="app-header__back" onClick={onBack} aria-label="Back">
            {ICONS.back}
          </button>
        )}
        <span className="app-wordmark">
          <span className="app-wordmark__dot" />
          Mindlight
        </span>
      </div>
      {title && (
        <div className="app-header__title-row">
          <h1 className="screen-title">{title}</h1>
          {subtitle && <p className="screen-subtitle">{subtitle}</p>}
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
   Generic interactive primitives
   ------------------------------------------------------------------------- */

function OptionCard({ icon, label, selected, onClick, accent = 'lavender' }) {
  return (
    <button
      type="button"
      className={`option-card accent-${accent}${selected ? ' selected' : ''}`}
      onClick={onClick}
    >
      <DoodleIcon name={icon} bg={accent} />
      <span className="option-card__label">{label}</span>
      <span className="option-card__chevron">{ICONS.chevron}</span>
    </button>
  )
}

function OptionRow({ icon, label, selected, onClick }) {
  return (
    <button type="button" className={`option-row${selected ? ' selected' : ''}`} onClick={onClick}>
      <DoodleIcon name={icon} bg="white" size="sm" />
      <span className="option-row__label">{label}</span>
      <span className="radio-circle">{selected && <span className="radio-circle__dot" />}</span>
    </button>
  )
}

function PrimaryButton({ children, onClick, accent = 'yellow', disabled }) {
  return (
    <button
      type="button"
      className={`btn-primary accent-${accent}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

function SecondaryButton({ children, onClick }) {
  return (
    <button type="button" className="btn-secondary" onClick={onClick}>
      {children}
    </button>
  )
}

function CarouselDots({ count = 3, active = 0 }) {
  return (
    <div className="carousel-dots">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={i === active ? 'active' : ''} />
      ))}
    </div>
  )
}

/* =========================================================================
   SCREEN 1 — Welcome / Gentle entry
   Lets the user name what's weighing on them tonight with a low-pressure,
   single-select set of big illustrated cards.
   ========================================================================= */

const WEIGHING_OPTIONS = [
  { id: 'behind', label: 'I feel behind', icon: 'behind', accent: 'pink' },
  { id: 'unknown', label: "I don't know what I want", icon: 'unknown', accent: 'lavender' },
  { id: 'compare', label: 'I keep comparing myself', icon: 'compare', accent: 'mint' },
  { id: 'wrong', label: "I'm afraid I chose wrong", icon: 'wrong', accent: 'sky' },
]

function WelcomeScreen({ answers, setAnswers, goTo }) {
  return (
    <div className="screen">
      <Header />
      <div className="welcome-hero">
        <h1 className="screen-title">Welcome</h1>
        <p className="screen-subtitle">What is weighing on you tonight?</p>
        <div className="welcome-hero__stickers">
          <span className="sticker bg-yellow">✦</span>
          <span className="sticker bg-pink">♡</span>
        </div>
      </div>

      <div className="option-grid">
        {WEIGHING_OPTIONS.map((opt) => (
          <OptionCard
            key={opt.id}
            icon={opt.icon}
            label={opt.label}
            accent={opt.accent}
            selected={answers.weighingOn === opt.id}
            onClick={() => setAnswers((a) => ({ ...a, weighingOn: opt.id }))}
          />
        ))}
      </div>

      <div className="mt-auto">
        <PrimaryButton onClick={() => goTo('concern')}>Start</PrimaryButton>
      </div>
    </div>
  )
}

/* =========================================================================
   SCREEN 2 — Choose current concern
   ========================================================================= */

const CONCERN_OPTIONS = [
  { id: 'anxious', label: 'Anxious or overwhelmed', icon: 'anxious' },
  { id: 'sad', label: 'Sad or down', icon: 'sad' },
  { id: 'lonely', label: 'Lonely or disconnected', icon: 'lonely' },
  { id: 'stressed', label: 'Stressed or tired', icon: 'tired' },
  { id: 'stuck', label: 'Unmotivated or stuck', icon: 'stuck' },
  { id: 'other', label: 'Something else', icon: 'other' },
]

function ConcernScreen({ answers, setAnswers, goTo }) {
  return (
    <div className="screen">
      <Header title="What feels closest right now?" />

      <div className="concern-list">
        {CONCERN_OPTIONS.map((opt) => (
          <OptionRow
            key={opt.id}
            icon={opt.icon}
            label={opt.label}
            selected={answers.concern === opt.id}
            onClick={() => setAnswers((a) => ({ ...a, concern: opt.id }))}
          />
        ))}
      </div>

      <div className="optional-section">
        <p className="optional-label">add a few words · optional</p>
        <textarea
          className="input-textarea"
          placeholder="type here"
          value={answers.concernNote}
          onChange={(e) => setAnswers((a) => ({ ...a, concernNote: e.target.value }))}
        />
      </div>

      <div className="mt-auto">
        <PrimaryButton onClick={() => goTo('youngerSelfSetup')}>Continue</PrimaryButton>
      </div>
    </div>
  )
}

/* =========================================================================
   SCREEN 3 — Younger self setup
   Symbolic clues (memories + personality chips) used to "generate" the
   younger self shown on the next screen. Nothing here is diagnostic —
   it is simply flavor text the user picks for themselves.
   ========================================================================= */

const MEMORY_OPTIONS = [
  { id: 'toy', label: 'favorite toy', icon: 'toy' },
  { id: 'school', label: 'school days', icon: 'school' },
  { id: 'activity', label: 'favorite activity', icon: 'activity' },
  { id: 'place', label: 'special place', icon: 'place' },
  { id: 'moment', label: 'proud moment', icon: 'moment' },
  { id: 'joy', label: 'little joys', icon: 'joy' },
]

const PERSONALITY_CHIPS = ['kind', 'curious', 'brave', 'shy', 'creative', 'silly']

function YoungerSelfSetupScreen({ answers, setAnswers, goTo }) {
  const toggleMemory = (id) =>
    setAnswers((a) => ({
      ...a,
      memoryClues: a.memoryClues.includes(id)
        ? a.memoryClues.filter((m) => m !== id)
        : [...a.memoryClues, id],
    }))

  const toggleChip = (chip) =>
    setAnswers((a) => ({
      ...a,
      personalityChips: a.personalityChips.includes(chip)
        ? a.personalityChips.filter((c) => c !== chip)
        : [...a.personalityChips, chip],
    }))

  return (
    <div className="screen">
      <Header title="let's imagine younger you" />

      <div className="memory-grid">
        {MEMORY_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`memory-card${answers.memoryClues.includes(opt.id) ? ' selected' : ''}`}
            onClick={() => toggleMemory(opt.id)}
          >
            <DoodleIcon name={opt.icon} bg="white" size="sm" />
            <span className="memory-card__label">{opt.label}</span>
          </button>
        ))}
      </div>

      <p className="section-caption">pick a few clues</p>

      <div className="chip-row">
        {PERSONALITY_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            className={`chip${answers.personalityChips.includes(chip) ? ' selected' : ''}`}
            onClick={() => toggleChip(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="custom-inputs">
        <input
          className="input-text"
          type="text"
          placeholder="type here..."
          value={answers.customClue1}
          onChange={(e) => setAnswers((a) => ({ ...a, customClue1: e.target.value }))}
        />
        <input
          className="input-text"
          type="text"
          placeholder="type here..."
          value={answers.customClue2}
          onChange={(e) => setAnswers((a) => ({ ...a, customClue2: e.target.value }))}
        />
      </div>

      <div className="mt-auto">
        <PrimaryButton accent="lavender" onClick={() => goTo('previewYoungerSelf')}>
          Generate younger self
        </PrimaryButton>
      </div>
    </div>
  )
}

/* =========================================================================
   SCREEN 4 — Preview younger self
   ========================================================================= */

const PREVIEW_DESCRIPTIONS = [
  'Your younger self is waiting in a quiet classroom. They seem careful, a little unsure, and full of possibilities.',
  'Your younger self is doodling quietly at their desk. They seem thoughtful, a little shy, and quietly hopeful.',
  'Your younger self is looking toward the window. They seem curious, a little cautious, and ready to be noticed.',
]

function PreviewYoungerSelfScreen({ answers, setAnswers, goTo }) {
  const idx = answers.regenCount % PREVIEW_DESCRIPTIONS.length

  return (
    <div className="screen">
      <Header title="Here's younger you" />

      <div className="scene-card">
        <span className="scene-card__label">A moment from your story</span>
        <ClassroomScene mood="soft" seed={answers.regenCount} />
      </div>

      <div className="desc-card">
        <p>&ldquo;{PREVIEW_DESCRIPTIONS[idx]}&rdquo;</p>
      </div>

      <div className="mt-auto stack-sm">
        <PrimaryButton onClick={() => goTo('home')}>Continue</PrimaryButton>
        <div className="btn-row">
          <SecondaryButton onClick={() => goTo('youngerSelfSetup')}>Edit</SecondaryButton>
          <SecondaryButton
            onClick={() => setAnswers((a) => ({ ...a, regenCount: a.regenCount + 1 }))}
          >
            Regenerate
          </SecondaryButton>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   SCREEN 5 — Home / relationship space
   ========================================================================= */

function HomeScreen({ answers, goTo }) {
  return (
    <div className="screen" style={{ paddingBottom: 4 }}>
      <Header />

      <div className="scene-card">
        <span className="scene-card__label">A moment from your story</span>
        <ClassroomScene mood="soft" seed={answers.regenCount} />
      </div>
      <CarouselDots count={3} active={0} />

      <button type="button" className="scene-start-card" onClick={() => goTo('scene')}>
        <span className="scene-start-card__text">
          <span className="scene-start-card__title">Start scene</span>
          <span className="scene-start-card__subtitle">step into the moment</span>
        </span>
        <span className="play-badge">{ICONS.play}</span>
      </button>

      <div className="stack-sm">
        <h2 className="section-title">Current Mirror Cards</h2>
        <div className="mirror-cards-row">
          {answers.savedMirrorCards.map((card, i) => (
            <div className="mirror-card-mini" key={i}>
              <DoodleIcon name={card.icon} bg="white" size="sm" />
              <span className="mirror-card-mini__text">{card.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="stack-sm">
        <h2 className="section-title">To-do Action</h2>
        <div className="todo-card">
          <DoodleIcon name="breathe" bg="white" />
          <div>
            <p className="todo-card__title">Take a mindful moment</p>
            <p className="todo-card__subtitle">Pause for 5 minutes and check in with yourself.</p>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

function BottomNav() {
  return (
    <div className="bottom-nav">
      <button className="bottom-nav__item active" type="button">
        <span className="bottom-nav__dot">🏠</span>
        Dashboard
      </button>
      <button className="bottom-nav__item" type="button">
        <span className="bottom-nav__dot">🪞</span>
        Cards
      </button>
      <button className="bottom-nav__item" type="button">
        <span className="bottom-nav__dot">•••</span>
        More
      </button>
    </div>
  )
}

/* =========================================================================
   SCREEN 6 — Scene intro / choice moment
   ========================================================================= */

const SCENE_CHOICES = [
  { id: 'breathe', label: 'Take a deep breath and try anyway.', icon: 'breathe' },
  { id: 'copy', label: "Copy someone's answer quietly.", icon: 'copy' },
  { id: 'giveup', label: 'Give up and stare at your paper.', icon: 'giveup' },
]

function SceneScreen({ answers, setAnswers, goTo }) {
  const handleChoice = (id) => {
    setAnswers((a) => ({ ...a, sceneChoice: id }))
    setTimeout(() => goTo('mirrorCard'), 260)
  }

  return (
    <div className="screen">
      <Header onBack={() => goTo('home')} />

      <div className="narrative-card">
        <p>
          You're sitting in class. Everyone else seems to know the answer. Your heart starts to
          race.
        </p>
      </div>

      <div className="scene-card">
        <ClassroomScene mood="unsure" seed={1} />
      </div>

      <div className="reflection-mini-card">
        <ul>
          <li>You want to do well.</li>
          <li>You don't want to feel stupid.</li>
        </ul>
      </div>

      <p className="section-caption" style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink)' }}>
        what do you do?
      </p>

      <div className="choice-list">
        {SCENE_CHOICES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`choice-btn${answers.sceneChoice === c.id ? ' selected' : ''}`}
            onClick={() => handleChoice(c.id)}
          >
            <DoodleIcon name={c.icon} bg="white" size="sm" />
            {c.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/* =========================================================================
   SCREEN 7 — Mirror card + reflection
   The card's wording is descriptive, never evaluative — it reflects a
   tendency the user showed, it does not grade the choice they made.
   ========================================================================= */

const MIRROR_CARDS = {
  breathe: {
    title: 'You imagine with your heart.',
    body: [
      'You dream big and see possibilities others might miss.',
      'Your kindness and creativity make the world brighter.',
      'Trust the magic you carry within.',
    ],
  },
  copy: {
    title: 'You look for safety first.',
    body: [
      'You notice pressure quickly and look for a way through it.',
      'Wanting reassurance is not the same as not trusting yourself.',
      'Your instinct to stay safe has carried you far.',
    ],
  },
  giveup: {
    title: 'You protect yourself by stepping back.',
    body: [
      'When things feel too big, you give yourself a pause.',
      'That pause is not failure — it is self-protection.',
      "You're allowed to try again in your own time.",
    ],
  },
}

function MirrorCardScreen({ answers, setAnswers, goTo }) {
  const card = MIRROR_CARDS[answers.sceneChoice] || MIRROR_CARDS.breathe

  const handleSave = () => {
    setAnswers((a) => ({
      ...a,
      mirrorSaved: true,
      savedMirrorCards: [...a.savedMirrorCards, { text: card.title, icon: 'mirror' }],
    }))
    goTo('anchorAction')
  }

  const handleLetGo = () => {
    setAnswers((a) => ({ ...a, mirrorSaved: false }))
    goTo('anchorAction')
  }

  return (
    <div className="screen">
      <Header onBack={() => goTo('scene')} title="A mirror appeared." />

      <div className="mirror-card-large">
        <MirrorIllustration />
        <p className="mirror-card-large__title">{card.title}</p>
        <ul>
          {card.body.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="reflection-card">
        <p className="reflection-card__prompt">
          What does this reflection bring up for you? Write anything that comes to mind...
        </p>
        <textarea
          className="input-textarea"
          placeholder="type here"
          value={answers.mirrorReflectionText}
          onChange={(e) => setAnswers((a) => ({ ...a, mirrorReflectionText: e.target.value }))}
        />
      </div>

      <p className="section-caption" style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink)' }}>
        Does this feel like you today?
      </p>

      <div className="mt-auto stack-sm">
        <PrimaryButton accent="lavender" onClick={handleSave}>Yes, save this card.</PrimaryButton>
        <div className="btn-row">
          <SecondaryButton onClick={() => {}}>Edit wording</SecondaryButton>
          <SecondaryButton onClick={handleLetGo}>Let it go</SecondaryButton>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   SCREEN 8 — Anchor sentence + small action
   ========================================================================= */

const ANCHOR_SENTENCES = [
  { id: 's1', label: 'I am enough, just as I am.' },
  { id: 's2', label: 'I am growing in my own way.' },
  { id: 's3', label: 'I can take small steps forward.' },
]

const ANCHOR_ACTIONS = [
  { id: 'a1', label: 'Drink a glass of water', icon: 'water' },
  { id: 'a2', label: 'Take a 5 minute break', icon: 'break' },
  { id: 'a3', label: 'Do one kind thing for myself', icon: 'selfkind' },
]

function AnchorActionScreen({ answers, setAnswers, goTo }) {
  return (
    <div className="screen">
      <Header onBack={() => goTo('mirrorCard')} title="Take one sentence with you." />

      <div className="sentence-list">
        {ANCHOR_SENTENCES.map((s) => (
          <OptionRow
            key={s.id}
            icon="joy"
            label={s.label}
            selected={answers.anchorSentence === s.id}
            onClick={() => setAnswers((a) => ({ ...a, anchorSentence: s.id }))}
          />
        ))}
      </div>

      <p className="section-caption" style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink)' }}>
        choose one small action for tomorrow
      </p>

      <div className="action-list">
        {ANCHOR_ACTIONS.map((a) => (
          <OptionRow
            key={a.id}
            icon={a.icon}
            label={a.label}
            selected={answers.anchorAction === a.id}
            onClick={() => setAnswers((s) => ({ ...s, anchorAction: a.id }))}
          />
        ))}
      </div>

      <div className="btn-row">
        <SecondaryButton onClick={() => {}}>Edit wording</SecondaryButton>
        <SecondaryButton onClick={() => {}}>Add my own</SecondaryButton>
      </div>

      <div className="mt-auto">
        <PrimaryButton accent="mint" onClick={() => goTo('home')}>return to home</PrimaryButton>
      </div>
    </div>
  )
}

/* =========================================================================
   App — owns navigation + shared answer state
   ========================================================================= */

const INITIAL_ANSWERS = {
  weighingOn: null,
  concern: null,
  concernNote: '',
  memoryClues: [],
  personalityChips: [],
  customClue1: '',
  customClue2: '',
  regenCount: 0,
  sceneChoice: null,
  mirrorReflectionText: '',
  mirrorSaved: false,
  savedMirrorCards: [
    { text: 'I am enough', icon: 'joy' },
    { text: 'I can grow', icon: 'moment' },
    { text: 'I choose kindness', icon: 'selfkind' },
  ],
  anchorSentence: null,
  anchorAction: null,
}

export default function App() {
  const [screen, setScreen] = useState('welcome')
  const [answers, setAnswers] = useState(INITIAL_ANSWERS)

  const goTo = (next) => setScreen(next)

  const screenProps = { answers, setAnswers, goTo }

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return <WelcomeScreen {...screenProps} />
      case 'concern':
        return <ConcernScreen {...screenProps} />
      case 'youngerSelfSetup':
        return <YoungerSelfSetupScreen {...screenProps} />
      case 'previewYoungerSelf':
        return <PreviewYoungerSelfScreen {...screenProps} />
      case 'home':
        return <HomeScreen {...screenProps} />
      case 'scene':
        return <SceneScreen {...screenProps} />
      case 'mirrorCard':
        return <MirrorCardScreen {...screenProps} />
      case 'anchorAction':
        return <AnchorActionScreen {...screenProps} />
      default:
        return <WelcomeScreen {...screenProps} />
    }
  }

  return <PhoneFrame key={screen}>{renderScreen()}</PhoneFrame>
}
