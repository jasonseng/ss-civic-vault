import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';
import {
  CH2_CLUE_TEXT,
  CH2_KEY_LABEL,
  CH2_STORAGE_KEY,
} from '../chapters/ch2/ch2Data';
import { formatSubmissionFilename } from '../types/simulation';
import { formatKeyLabel, getVaultProgress, unlockVaultKey } from '../utils/vaultProgress';

describe('Chamber 2: Switchboard Republic', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('formats Key 2 label and Google Classroom filename cleanly', () => {
    expect(formatKeyLabel(2)).toBe('KEY 2/7 UNLOCKED · MANDATE CORE');
    expect(formatSubmissionFilename('3E2', 'Tan Mei Ling', 2, 'SwitchboardRepublic')).toBe(
      '3E2_TAN_MEI_LING_Ch2_SwitchboardRepublic.png',
    );
  });

  it('plays the 4-beat blackout cutscene, 6 routing lines, short-circuit retry, overload finale, cliffhanger, and exports 7 artifact items', () => {
    // Unlock Chamber 1 so Chamber 2 is ready on the Vault Door
    unlockVaultKey(1);

    const { container } = render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Skip Briefing' }));
    fireEvent.click(screen.getByRole('button', { name: 'Continue to Chamber 02' }));

    // Beat 1: Blackout Dispatch
    expect(screen.getByText('CHAMBER 02: THE BLACKOUT SWITCHBOARD')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Line' }));

    // Beat 2: KOMA glitch dialogue
    if (screen.queryByRole('button', { name: 'Reveal Line' })) {
      fireEvent.click(screen.getByRole('button', { name: 'Reveal Line' }));
    }
    expect(screen.getByText(/scrambled all the patch labels/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Line' }));

    // Beat 3: Cast Splash Grid
    expect(screen.getByText(/Blame the courts/i)).toBeInTheDocument();
    expect(screen.getByText(/second jack row/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Line' }));

    // Beat 4: Title Slam -> OPEN THE LINES
    expect(screen.getByText('CASE 02: REWIRE THE MANDATE')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'OPEN THE LINES' }));

    // Zero external images inside Chamber 2
    expect(container.querySelectorAll('img').length).toBe(0);

    // Line 1: Test SHORT CIRCUIT wrong jack -> Confusion meter 15% -> correct jack
    fireEvent.click(screen.getByTestId('jack-law_and_order'));
    expect(screen.getByTestId('ch2-short-circuit')).toBeInTheDocument();
    expect(screen.getByTestId('ch2-confusion-value')).toHaveTextContent('15%');
    fireEvent.click(screen.getByTestId('jack-functions_democracy'));
    expect(screen.getByTestId('ch2-signal-locked')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next Ringing Line/i }));

    // Line 2: Law & Order -> Rina reaction
    fireEvent.click(screen.getByTestId('jack-law_and_order'));
    expect(screen.getByText(/Clear jurisdiction\. Order restored\./i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next Ringing Line/i }));

    // Line 3: Judicial -> Functions of Government
    fireEvent.click(screen.getByTestId('jack-functions_democracy'));
    expect(screen.getByTestId('ch2-signal-locked')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next Ringing Line/i }));

    // Line 4: Well-Being -> Aisha reaction
    fireEvent.click(screen.getByTestId('jack-well_being'));
    expect(
      screen.getByText(/Healthcare and jobs keep families standing when sirens hit\./i),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next Ringing Line/i }));

    // Line 5: Executive -> Functions of Government
    fireEvent.click(screen.getByTestId('jack-functions_democracy'));
    expect(screen.getByTestId('ch2-signal-locked')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next Ringing Line/i }));

    // Line 6: National Interests -> Devon + alarmed KOMA
    fireEvent.click(screen.getByTestId('jack-national_interests'));
    expect(
      screen.getByText(/even a lone wolf needs borders that hold\./i),
    ).toBeInTheDocument();
    expect(screen.getByText(/You actually read the manual\./i)).toBeInTheDocument();

    // Advance to Parliamentary Overload Finale (3 simultaneous lines)
    fireEvent.click(screen.getByRole('button', { name: /Start Parliamentary Overload Sprint/i }));
    expect(screen.getByTestId('ch2-overload-timer')).toBeInTheDocument();

    // Route all 3 simultaneous Overload lines
    fireEvent.click(screen.getByTestId('jack-law_and_order'));
    fireEvent.click(screen.getByTestId('jack-well_being'));
    fireEvent.click(screen.getByTestId('jack-national_interests'));
    expect(screen.getByTestId('ch2-grid-stabilized')).toBeInTheDocument();

    // Verify localStorage persistence under ss_trials_ch2_state
    const saved = JSON.parse(window.localStorage.getItem(CH2_STORAGE_KEY) ?? '{}');
    expect(saved.patchedMainIds).toHaveLength(6);
    expect(saved.patchedOverloadIds).toHaveLength(3);

    // Trigger Cliffhanger -> unlockVaultKey(2)
    fireEvent.click(screen.getByRole('button', { name: /Shatter Vault Seal #2/i }));
    expect(getVaultProgress().unlockedKeys).toContain(2);
    expect(getVaultProgress().unlockedMemos).toContain(2);
    expect(screen.getByTestId('ch2-cliffhanger-score')).toHaveTextContent(
      '6/6 Lines Patched + Overload Cleared',
    );
    expect(screen.getByTestId('ch2-clue-memo')).toHaveTextContent(CH2_CLUE_TEXT);
    expect(container.querySelector('[data-koma-mood="defeated"]')).toBeInTheDocument();

    // Handoff to ClassroomExporter
    fireEvent.click(screen.getByRole('button', { name: /GENERATE MY DISPATCH LOG & SUBMIT/i }));
    expect(screen.getByTestId('exporter-key-badge')).toHaveTextContent(CH2_KEY_LABEL);
    expect(screen.getByTestId('exporter-artifact-line-1')).toBeInTheDocument();
    expect(screen.getByTestId('exporter-artifact-line-6')).toBeInTheDocument();
    expect(screen.getByTestId('exporter-artifact-ch2-overload-finale')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Student Name'), { target: { value: 'Tan Mei Ling' } });
    fireEvent.change(screen.getByLabelText('Class'), { target: { value: '3E2' } });
    expect(screen.getByTestId('exporter-filename-preview')).toHaveTextContent(
      '3E2_TAN_MEI_LING_Ch2_SwitchboardRepublic.png',
    );
  });

  it('shows G1 icon cues and supports Reset Chamber', () => {
    unlockVaultKey(1);
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Skip Briefing' }));
    fireEvent.click(screen.getByRole('button', { name: 'G1 Simplified' }));
    fireEvent.click(screen.getByRole('button', { name: 'Continue to Chamber 02' }));
    fireEvent.click(screen.getByRole('button', { name: 'Skip Intro' }));

    expect(screen.getByText(/Icon Cue: Make, carry out & judge laws/i)).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('jack-functions_democracy'));
    expect(screen.getByTestId('ch2-score-chip')).toHaveTextContent('1/6 Lines');

    fireEvent.click(screen.getByRole('button', { name: 'Reset Chamber' }));
    expect(screen.getByTestId('ch2-score-chip')).toHaveTextContent('0/6 Lines');
  });
});
