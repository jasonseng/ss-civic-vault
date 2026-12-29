# ARCHITECTURE.md — Prompt 0 Master Shell & "THE CIVIC VAULT: 7 LOCKS TO FREEDOM"

This document specifies the extensible architecture and integration contracts for the serialized Secondary 3 Social Studies escape-room series **THE CIVIC VAULT: 7 LOCKS TO FREEDOM**.

---

## 1. Serialized Chapter Lifecycle

Every chamber (Chapters 1–7) runs inside `src/components/ChamberRoomShell.tsx` with this unified pipeline:

1. **Pre-Room Hook** (`CutscenePlayer`) — Plays 2–3 punchy dialogue beats from `CHAPTER_STORY_ARCS[n].preRoomHook`.
2. **Chamber Gameplay** — Renders either a custom module registered via `registerChapterComponent(chapterNum, Component)` or the built-in `DefaultChamberTrial` aligned to MOE 2023 Sec 3 Social Studies Issues 1 & 2.
3. **Key & Memo Unlock** — Calls **`unlockVaultKey(chapterNum)`** from `src/utils/vaultProgress.ts` upon completion.
4. **Post-Room Cliffhanger** (`CutscenePlayer`) — Rewards the chamber's Cipher Key, reveals the matching fragment of **Wei Jie's Redacted Memo**, and triggers the **Chapter 4 Mid-Season Twist** (`"THE GOLDEN PASS IS A TRAP"`) when `chapterNum === 4`.
5. **Chapter 7 Finale Choice** — Only on `chapterNum === 7`: lets students preview *Take the Solo Golden Pass [Joke/Bad End preview]* (rewindable) or choose *Break the Contract & Escape Together [True End]* (records `endingBadge = "ESCAPED"`).
6. **Classroom PNG Export** (`ClassroomExporter`) — Generates a downloadable `2x` HiDPI PNG displaying Student Name, Class, Timestamp, Reflection, Verification Code, optional `keyLabel`, and optional `endingBadge`.

---

## 2. How Future Chapters Call `unlockVaultKey(chapterNum)`

Future chapter prompts (Prompts 1–7) can integrate cleanly in either of two ways:

### Option A: Plug into `chapterRegistry.ts` (Recommended)
`ChamberRoomShell` automatically calls `unlockVaultKey(arc.chapterNum)` when your module invokes `onComplete({ score, maxScore })`.

```tsx
// Example: src/chapters/Chapter1OathAtrium.tsx
import { registerChapterComponent, type ChapterModuleProps } from './chapterRegistry';

function Chapter1OathAtrium({ arc, difficulty, onComplete }: ChapterModuleProps) {
  const handleFinish = (score: number, maxScore: number) => {
    onComplete({ score, maxScore });
  };

  return (
    <section>
      <h2>{arc.chamberCodename} ({difficulty === 'g1' ? 'G1' : 'G2-G3'})</h2>
      <button type="button" onClick={() => handleFinish(2, 2)}>
        Complete Trial
      </button>
    </section>
  );
}

registerChapterComponent(1, Chapter1OathAtrium);
```

### Option B: Direct Contract Call (Standalone Route / Custom Finish Flow)
If a chapter manages its own completion screen before returning to the hub, call `unlockVaultKey(chapterNum)` directly and pass `formatKeyLabel(chapterNum)` into `ClassroomExporter`:

```tsx
import { ClassroomExporter } from './components/ClassroomExporter';
import { formatKeyLabel, unlockVaultKey } from './utils/vaultProgress';

function finishChapter(chapterNum: number) {
  const updated = unlockVaultKey(chapterNum);
  const keyLabel = formatKeyLabel(chapterNum);
  return { updated, keyLabel };
}

// Later when rendering the exporter modal:
<ClassroomExporter
  chapterTitle="Ch 1: The Oath Atrium"
  chapterNum={1}
  score={2}
  maxScore={2}
  difficulty="g2g3"
  keyLabel={formatKeyLabel(1)} // "KEY 1/7 UNLOCKED · OATH SHARD"
  endingBadge={updated.endingBadge} // null until Ch 7 True End ("ESCAPED")
  unlockedKeysCount={updated.unlockedKeys.length}
/>
```

`unlockVaultKey(chapterNum)`:
- Validates `chapterNum` is an integer in `1..7`.
- Adds `chapterNum` to `unlockedKeys` and `unlockedMemos` (deduplicated & sorted).
- Records an ISO timestamp in `chapterTimestamps[chapterNum]`.
- Automatically sets `twistRevealed = true` whenever `chapterNum === 4`.
- Persists immediately to `localStorage` under `ss_trials_vault_progress` and broadcasts a window event (`ss-vault-progress-updated`) so `useVaultProgress()` updates live across the UI.

---

## 3. `localStorage` Schema

### `ss_trials_vault_progress`
```json
{
  "unlockedKeys": [1, 2, 3, 4],
  "unlockedMemos": [1, 2, 3, 4],
  "prologueSeen": true,
  "twistRevealed": true,
  "finaleChoice": "none",
  "endingBadge": null,
  "chapterTimestamps": {
    "1": "2026-12-29T15:50:00.000Z"
  }
}
```
- `finaleChoice`: `'none' | 'solo_trap_previewed' | 'escaped_together'`
- `endingBadge`: `'ESCAPED' | null`

### `ss_trials_difficulty_mode`
- `'g1' | 'g2g3'` (default `'g2g3'`). Controls all dialogue, dossier memos, chamber guiding questions, trial checks, and exporter difficulty stamps.

---

## 4. Cipher Key Reference (`VAULT_KEYS`)

| Chapter | Sec 3 SS Issue | Key Label | Exporter `keyLabel` Badge |
| --- | --- | --- | --- |
| Ch 1 | Issue 1 (Citizenship) | `Key 1: Oath Shard` | `KEY 1/7 UNLOCKED · OATH SHARD` |
| Ch 2 | Issue 1 (Government) | `Key 2: Mandate Core` | `KEY 2/7 UNLOCKED · MANDATE CORE` |
| Ch 3 | Issue 1 (Trade-offs) | `Key 3: Balance Fulcrum` | `KEY 3/7 UNLOCKED · BALANCE FULCRUM` |
| Ch 4 | Issue 1 (Partnership) ★ Twist | `Key 4: Civic Covenant` | `KEY 4/7 UNLOCKED · CIVIC COVENANT` |
| Ch 5 | Issue 2 (Identity) | `Key 5: Mosaic Lens` | `KEY 5/7 UNLOCKED · MOSAIC LENS` |
| Ch 6 | Issue 2 (Diversity Effects) | `Key 6: Resonance Fork` | `KEY 6/7 UNLOCKED · RESONANCE FORK` |
| Ch 7 | Issue 2 (Responses) ★ Finale | `Key 7: Founders' Key` | `KEY 7/7 UNLOCKED · FOUNDERS' KEY` |

---

## 5. Core Component Contracts

### `src/components/KomaMascot.tsx`
- Pure inline SVG cyber-merlion automaton (half-white, half-ink-black, glowing neon-magenta monocle, zero external images).
- Props: `mood: 'smirk' | 'glitch' | 'alarmed' | 'defeated'`, `size?: number`, `className?: string`, `decorative?: boolean`.
- Re-exports `CastSilhouetteCard`.

### `src/components/CastSilhouetteCard.tsx`
- Inline SVG silhouette cards for the 5 recurring cast members (`rina`, `devon`, `aisha`, `marcus`, `weijie`).
- Props: `member: CastMemberInfo`, `mode?: 'portrait' | 'dossier'`, `difficulty?: 'g1' | 'g2g3'`, `className?: string`.

### `src/components/CutscenePlayer.tsx`
- Native modal `<dialog>` supporting both plain strings and `{ g1, g2g3 }` `LocalizedCopy` beats.
- Props: `title`, `beats`, `difficulty?`, `skippable?`, `skipLabel?`, `completeLabel?`, `choicesPrompt?`, `choices?`, `onChoiceSelect?`, `onComplete`, `onSkip?`.
- Supports beat attachments: `flashBanner`, `keyRewardLabel`, `memoUnlockTitle`, and `memoUnlockSnippet`.

### `src/components/ClassroomExporter.tsx`
- Native modal `<dialog>` rendering a `2x` HiDPI Canvas 2D PNG card.
- Optional escape-progress props (non-breaking extension):
  - `keyLabel?: string` — renders unlocked key chip and draws the key progress banner on the PNG.
  - `endingBadge?: string | null` — renders ending badge chip and draws the angled vault-breaker stamp (`"ESCAPED"`) on the PNG.
  - `unlockedKeysCount?: number` — renders the 7-seal mini progress indicator bar on the PNG.
- Always includes Student Name, Class, Timestamp, Reflection, and deterministic Verification Code (`CV-<TAG>-<ESC|SS3>-<HASH>`).

### `src/components/TeacherOverrideModal.tsx`
- Accessible via the subtle gear icon button in the hub header (`aria-label="Teacher Override Settings"`).
- Lets teachers toggle Chambers 1–7, unlock all 7 chambers, jump directly into the Chapter 7 Finale Choice preview, or reset all vault progress during live classroom projection.

---

## 6. Simulation Types & Self-Contained Chapter Modules (`ch1` Reference)

### `src/types/simulation.ts`
Defines the canonical submission handoff contract passed from any chapter into `<ClassroomExporter submission={...} />`:
- `DifficultyModeUpper`: `'G1' | 'G2G3'`
- `StudentSubmissionData`: `{ chapterNum, shortTitle, chapterTitle, difficultyMode, scoreSummary, keyLabel?, endingBadge?, artifactItems?, reflectionPrompt, defaultReflection? }`
- `formatSubmissionFilename(studentClass, studentName, chapterNum, shortTitle)` → `{CLASS}_{SANITISED_NAME}_Ch{chapterNum}_{shortTitle}.png` (e.g., `3E2_TAN_MEI_LING_Ch1_InkManifesto.png`).

### `selfContainedLifecycle` Registration
When a chapter manages its own intro cutscene (`CutscenePlayer`), completion cliffhanger, `unlockVaultKey(chapterNum)` call, and `StudentSubmissionData` handoff, register it with `{ selfContainedLifecycle: true }`:

```ts
import { registerChapterComponent } from '../chapterRegistry';
import { InkManifestoGame } from './InkManifestoGame';

registerChapterComponent(1, InkManifestoGame, {
  selfContainedLifecycle: true,
});
```

### Reference Implementation: `src/chapters/ch1/` ("The Ink Manifesto")
- `ch1Data.ts` — 4 neon inkwell bottles, 4 authentic Sec 3 SS Chapter 1 rounds (`G1` / `G2G3`), and `ss_trials_ch1_state` persistence helpers.
- `Ch1IntroBeats.tsx` — 4-beat `CutscenePlayer` sequence (`Slash Intro`, KOMA `smirk` pitch, 4-card Cast Splash Grid, Title Slam with `"PICK UP THE PEN"` CTA).
- `InkManifestoGame.tsx` — Redact-and-Rewrite Neon Fountain Pen mechanic (slash forgery → pick inkwell → handwriting flourish + wax stamp / ink-blot retry → cast & KOMA `glitch` reactions → Reset Chamber).
- `Ch1CliffhangerOverlay.tsx` — 2-card reveal (`KEY 1/7 UNLOCKED · OATH SHARD` with alarmed KOMA + Wei Jie's torn `MEMO 01/07` slip) handing off to `ClassroomExporter`.

### Reference Implementation: `src/chapters/ch2/` ("Switchboard Republic")
- `ch2Data.ts` — 4 Switchboard Jacks, 6 authentic Sec 3 SS Chapter 2 routing lines (`G1` / `G2G3`), 3 simultaneous Parliamentary Overload sprint lines, and `ss_trials_ch2_state` persistence helpers.
- `Ch2IntroBeats.tsx` — 4-beat `CutscenePlayer` sequence (`Blackout Dispatch` oscilloscope, KOMA `glitch` dialogue, 4-card Cast Splash Grid, Title Slam with `"OPEN THE LINES"` CTA).
- `SwitchboardRepublicGame.tsx` — Live SVG Bezier patchboard routing (`SIGNAL LOCKED!` / `SHORT CIRCUIT!` + native `<progress>` Public Confusion Meter + 40s Parliamentary Overload sprint with Pause/Resume & recharge safety).
- `Ch2CliffhangerOverlay.tsx` — 2-card reveal (`KEY 2/7 UNLOCKED · MANDATE CORE` with defeated KOMA + Wei Jie's torn `MEMO 02/07` Ration Treasury slip) handing off all 7 `artifactItems` to `ClassroomExporter` (`{CLASS}_{NAME}_Ch2_SwitchboardRepublic.png`).

