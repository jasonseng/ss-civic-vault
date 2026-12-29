import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';
import { CastSilhouetteCard } from '../components/CastSilhouetteCard';
import { ClassroomExporter } from '../components/ClassroomExporter';
import { KomaMascot, type KomaMood } from '../components/KomaMascot';
import { CAST_LIST, CHAPTER_4_TWIST_BANNER } from '../data/storyData';
import {
  VAULT_STORAGE_KEY,
  formatKeyLabel,
  getVaultProgress,
  recordFinaleChoice,
  resetVaultProgress,
  unlockVaultKey,
} from '../utils/vaultProgress';

describe('The Civic Vault — Persistence & Contracts', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('persists unlockVaultKey(1..7) under ss_trials_vault_progress and triggers Ch 4 twist', () => {
    expect(getVaultProgress().unlockedKeys).toEqual([]);
    expect(getVaultProgress().twistRevealed).toBe(false);

    unlockVaultKey(1);
    expect(getVaultProgress().unlockedKeys).toEqual([1]);
    expect(getVaultProgress().unlockedMemos).toEqual([1]);
    expect(getVaultProgress().twistRevealed).toBe(false);

    const stored = JSON.parse(window.localStorage.getItem(VAULT_STORAGE_KEY) ?? '{}');
    expect(stored.unlockedKeys).toEqual([1]);

    unlockVaultKey(4);
    expect(getVaultProgress().twistRevealed).toBe(true);

    unlockVaultKey(7);
    expect(formatKeyLabel(1)).toBe('KEY 1/7 UNLOCKED · OATH SHARD');
    expect(formatKeyLabel(4)).toBe('KEY 4/7 UNLOCKED · CIVIC COVENANT');
    expect(formatKeyLabel(7)).toBe("KEY 7/7 UNLOCKED · FOUNDERS' KEY");
  });

  it('records finale choices and grants ESCAPED badge only on true ending', () => {
    const bad = recordFinaleChoice('solo_trap_previewed');
    expect(bad.finaleChoice).toBe('solo_trap_previewed');
    expect(bad.endingBadge).toBeNull();

    const trueEnd = recordFinaleChoice('escaped_together');
    expect(trueEnd.finaleChoice).toBe('escaped_together');
    expect(trueEnd.endingBadge).toBe('ESCAPED');

    const reset = resetVaultProgress();
    expect(reset.unlockedKeys).toEqual([]);
    expect(reset.endingBadge).toBeNull();
    expect(reset.prologueSeen).toBe(true);
  });
});

describe('Inline SVG Visual Assets (Zero External Images)', () => {
  it('renders KomaMascot inline SVG for all 4 moods with no img elements', () => {
    const moods: KomaMood[] = ['smirk', 'glitch', 'alarmed', 'defeated'];
    for (const mood of moods) {
      const { container, unmount } = render(<KomaMascot mood={mood} />);
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveAttribute('data-koma-mood', mood);
      expect(container.querySelectorAll('img').length).toBe(0);
      unmount();
    }
  });

  it('renders CastSilhouetteCard inline SVGs for all 5 recurring cast members', () => {
    expect(CAST_LIST).toHaveLength(5);
    for (const member of CAST_LIST) {
      const { container, unmount } = render(
        <CastSilhouetteCard member={member} mode="dossier" difficulty="g2g3" />,
      );
      expect(screen.getByText(member.name)).toBeInTheDocument();
      expect(screen.getByText(member.archetype)).toBeInTheDocument();
      expect(container.querySelector('svg')).toBeInTheDocument();
      expect(container.querySelectorAll('img').length).toBe(0);
      unmount();
    }
  });
});

describe('ClassroomExporter & App Dual-Difficulty Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('displays optional keyLabel, endingBadge, and verification code inside ClassroomExporter', () => {
    render(
      <ClassroomExporter
        chapterTitle="Ch 7: The Founders' Gate"
        chapterNum={7}
        score={2}
        maxScore={2}
        keyLabel="KEY 7/7 UNLOCKED · FOUNDERS' KEY"
        endingBadge="ESCAPED"
        unlockedKeysCount={7}
      />,
    );

    expect(screen.getByTestId('exporter-key-badge')).toHaveTextContent(
      "KEY 7/7 UNLOCKED · FOUNDERS' KEY",
    );
    expect(screen.getByTestId('exporter-ending-badge')).toHaveTextContent('ESCAPED');
    expect(screen.getByTestId('exporter-verification-code')).toHaveTextContent(
      /^CV-K7-ESC-[0-9A-F]{6}$/,
    );
  });

  it('opens Prologue Briefing on first load, toggles G1/G2-G3, and reveals Ch 4 twist via Teacher Override', () => {
    render(<App />);

    // Prologue briefing modal renders automatically
    expect(screen.getByText('KOMA BRIEFING // PROLOGUE')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Skip Briefing' }));

    // Toggle G1 Simplified vs G2-G3 Standard
    fireEvent.click(screen.getByRole('button', { name: 'G1 Simplified' }));
    expect(
      screen.getByText('Break all 7 locks, read Wei Jie’s hidden notes, and escape together.'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'G2-G3 Standard' }));
    expect(
      screen.getByText('Seven civic chambers. Seven Cipher Keys. One rigged Golden Pass contract.'),
    ).toBeInTheDocument();

    // Teacher Override reveals Chapter 4 Twist banner
    fireEvent.click(screen.getByRole('button', { name: 'Teacher Override Settings' }));
    const ch4Btn = screen
      .getByText('Ch 4: The Covenant Core')
      .closest('.teacher-row')!
      .querySelector('button')!;
    fireEvent.click(ch4Btn);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(
      screen.getByRole('heading', { level: 2, name: CHAPTER_4_TWIST_BANNER.headline }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: CHAPTER_4_TWIST_BANNER.headline }),
    ).toBeInTheDocument();
  });
});
