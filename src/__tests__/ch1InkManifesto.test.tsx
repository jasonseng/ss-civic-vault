import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';
import { ClassroomExporter } from '../components/ClassroomExporter';
import {
  CH1_CLUE_TEXT,
  CH1_FULL_TITLE,
  CH1_KEY_LABEL,
  CH1_REFLECTION_PROMPT,
  CH1_SHORT_TITLE,
  CH1_STORAGE_KEY,
  buildCh1Artifacts,
} from '../chapters/ch1/ch1Data';
import {
  formatSubmissionFilename,
  type StudentSubmissionData,
} from '../types/simulation';
import { getVaultProgress } from '../utils/vaultProgress';

describe('Chamber 1: The Ink Manifesto', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('formats Google Classroom PNG filenames cleanly', () => {
    expect(formatSubmissionFilename('3E2', 'Tan Mei Ling', 1, 'InkManifesto')).toBe(
      '3E2_TAN_MEI_LING_Ch1_InkManifesto.png',
    );
    expect(formatSubmissionFilename(' 3-A ', "O'Connor, Sam!", 1, 'InkManifesto')).toBe(
      '3_A_O_CONNOR_SAM_Ch1_InkManifesto.png',
    );
  });

  it('plays the 4-beat intro cutscene, all 4 rounds (with wrong-ink retry), cliffhanger, and exports StudentSubmissionData', () => {
    const { container } = render(<App />);

    // Skip prologue and enter Chamber 01 ("The Ink Manifesto")
    fireEvent.click(screen.getByRole('button', { name: 'Skip Briefing' }));
    fireEvent.click(screen.getByRole('button', { name: 'Start Chamber 01' }));

    // Beat 1: Slash Intro
    expect(screen.getByText('CHAMBER 01: THE REGISTRATION HALL')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Line' }));

    // Beat 2: KOMA smirk pitch (reveal line if typing, then Next Line)
    if (screen.queryByRole('button', { name: 'Reveal Line' })) {
      fireEvent.click(screen.getByRole('button', { name: 'Reveal Line' }));
    }
    expect(screen.getByText(/Zero-Obligation Pass/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Line' }));

    // Beat 3: 4-card Cast Splash Grid
    expect(screen.getByText(/Cohort Reaction/i)).toBeInTheDocument();
    expect(screen.getByText(/subscription/i)).toBeInTheDocument();
    expect(screen.getByText(/four clauses were forged/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Line' }));

    // Beat 4: Title Slam -> PICK UP THE PEN
    expect(
      screen.getByText("CASE 01: WHO WRITES THE CITIZEN'S OATH?"),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'PICK UP THE PEN' }));

    // Zero external images inside Chamber 1
    expect(container.querySelectorAll('img').length).toBe(0);

    // Round 1: Redact forged phrase -> trigger WRONG ink blot -> then SEAL with Legal Status
    fireEvent.click(screen.getByTestId('ch1-forged-phrase'));
    fireEvent.click(screen.getByTestId('inkwell-sense_of_identity'));
    expect(screen.getByTestId('ch1-wrong-blot')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('inkwell-legal_status'));
    expect(screen.getByTestId('ch1-sealed-panel')).toBeInTheDocument();
    expect(screen.getByText(/Tch\. Fine—keep your duties/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next Forged Clause/i }));

    // Round 2: A Sense of Identity
    fireEvent.click(screen.getByTestId('ch1-forged-phrase'));
    fireEvent.click(screen.getByTestId('inkwell-sense_of_identity'));
    expect(screen.getByText(/A card in your wallet/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next Forged Clause/i }));

    // Round 3: Shared Values
    fireEvent.click(screen.getByTestId('ch1-forged-phrase'));
    fireEvent.click(screen.getByTestId('inkwell-shared_values'));
    expect(screen.getByText(/rigging the vault/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next Forged Clause/i }));

    // Round 4: Civic Participation
    fireEvent.click(screen.getByTestId('ch1-forged-phrase'));
    fireEvent.click(screen.getByTestId('inkwell-civic_participation'));
    expect(screen.getByText(/That's the final forgery/i)).toBeInTheDocument();

    // Verify localStorage persistence for ss_trials_ch1_state
    const saved = JSON.parse(window.localStorage.getItem(CH1_STORAGE_KEY) ?? '{}');
    expect(Object.keys(saved.sealedClauses)).toHaveLength(4);

    // Trigger Cliffhanger -> unlockVaultKey(1)
    fireEvent.click(screen.getByRole('button', { name: /Shatter Vault Seal #1/i }));
    expect(getVaultProgress().unlockedKeys).toContain(1);
    expect(getVaultProgress().unlockedMemos).toContain(1);
    expect(screen.getByTestId('ch1-cliffhanger-score')).toHaveTextContent(
      '4/4 Clauses Sealed · First-Try Accuracy: 75%',
    );
    expect(screen.getByTestId('ch1-clue-memo')).toHaveTextContent(CH1_CLUE_TEXT);

    // Handoff to ClassroomExporter
    fireEvent.click(screen.getByRole('button', { name: /GENERATE MY MANIFESTO & SUBMIT/i }));
    expect(screen.getByTestId('exporter-key-badge')).toHaveTextContent(CH1_KEY_LABEL);
    expect(screen.getByTestId('exporter-score-summary')).toHaveTextContent(
      '4/4 Clauses Sealed · First-Try Accuracy: 75%',
    );
    expect(screen.getByTestId('exporter-artifact-r1-legal-status')).toBeInTheDocument();
    expect(screen.getByTestId('exporter-artifact-r4-participation')).toBeInTheDocument();

    // Verify filename updates cleanly with Class & Name
    fireEvent.change(screen.getByLabelText('Student Name'), {
      target: { value: 'Tan Mei Ling' },
    });
    fireEvent.change(screen.getByLabelText('Class'), { target: { value: '3E2' } });
    expect(screen.getByTestId('exporter-filename-preview')).toHaveTextContent(
      '3E2_TAN_MEI_LING_Ch1_InkManifesto.png',
    );
  });

  it('shows G1 icon cues and supports Reset Chamber button', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Skip Briefing' }));
    fireEvent.click(screen.getByRole('button', { name: 'G1 Simplified' }));
    fireEvent.click(screen.getByRole('button', { name: 'Start Chamber 01' }));
    fireEvent.click(screen.getByRole('button', { name: 'Skip Intro' }));

    expect(screen.getByText(/Icon Cue: Laws, rights & duties/i)).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('ch1-forged-phrase'));
    fireEvent.click(screen.getByTestId('inkwell-legal_status'));
    expect(screen.getByTestId('ch1-accuracy-chip')).toHaveTextContent('1/4 Sealed');

    fireEvent.click(screen.getByRole('button', { name: 'Reset Chamber' }));
    expect(screen.getByTestId('ch1-accuracy-chip')).toHaveTextContent('0/4 Sealed');
  });

  it('renders StudentSubmissionData directly inside ClassroomExporter', () => {
    const submission: StudentSubmissionData = {
      chapterNum: 1,
      shortTitle: CH1_SHORT_TITLE,
      chapterTitle: CH1_FULL_TITLE,
      difficultyMode: 'G2G3',
      scoreSummary: '4/4 Clauses Sealed · First-Try Accuracy: 100%',
      keyLabel: CH1_KEY_LABEL,
      artifactItems: buildCh1Artifacts('G2G3'),
      reflectionPrompt: CH1_REFLECTION_PROMPT,
    };

    render(<ClassroomExporter submission={submission} unlockedKeysCount={1} />);
    expect(screen.getByTestId('exporter-key-badge')).toHaveTextContent(CH1_KEY_LABEL);
    expect(screen.getByTestId('exporter-score-summary')).toHaveTextContent('100%');
    expect(screen.getByText(/Manifesto Clauses Attached \(4\)/i)).toBeInTheDocument();
  });
});
