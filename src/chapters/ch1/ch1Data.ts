import type { CastId } from '../../components/CastSilhouetteCard';
import type { KomaMood } from '../../components/KomaMascot';
import type { DifficultyModeUpper, ManifestoArtifactItem } from '../../types/simulation';

export type InkwellId =
  | 'legal_status'
  | 'sense_of_identity'
  | 'shared_values'
  | 'civic_participation';

export const CH1_STORAGE_KEY = 'ss_trials_ch1_state';
export const CH1_SHORT_TITLE = 'InkManifesto';
export const CH1_FULL_TITLE = 'Chapter 1: What Does Citizenship Mean to Me?';
export const CH1_KEY_LABEL = 'KEY 1/7 UNLOCKED · OATH SHARD';
export const CH1_CLUE_TEXT =
  "MEMO 01/07 — Don't trust the Golden Pass rules. Check who gets locked OUT after the winner signs. Next clue is in the Switchboard Room. — WJ";
export const CH1_REFLECTION_PROMPT =
  'Inquiry Focus — Working for the good of society: Whose responsibility is it? Which of the 4 citizenship attributes matters most to you, and why?';

export interface InkwellBottleMeta {
  id: InkwellId;
  title: string;
  subtitle: string;
  colorHex: string;
  darkBgHex: string;
  g1Cue: string;
}

export const INKWELL_BOTTLES: InkwellBottleMeta[] = [
  {
    id: 'legal_status',
    title: 'Legal Status',
    subtitle: 'Rights & Obligations of Citizens',
    colorHex: '#38bdf8',
    darkBgHex: '#0a1f2b',
    g1Cue: 'Laws, rights & duties',
  },
  {
    id: 'sense_of_identity',
    title: 'A Sense of Identity',
    subtitle: 'Emotional Attachment & Belonging',
    colorHex: '#ff007f',
    darkBgHex: '#2b081b',
    g1Cue: 'Heart & belonging',
  },
  {
    id: 'shared_values',
    title: 'Shared Values',
    subtitle: 'Common Ideals Binding Citizens',
    colorHex: '#ffb800',
    darkBgHex: '#2b2005',
    g1Cue: 'Rules we share',
  },
  {
    id: 'civic_participation',
    title: 'Civic Participation',
    subtitle: 'Individuals & Community Groups in Public Affairs',
    colorHex: '#00e5cc',
    darkBgHex: '#062623',
    g1Cue: 'Stepping up together',
  },
];

export interface Ch1ClauseSegment {
  id: string;
  text: Record<DifficultyModeUpper, string>;
  isForged: boolean;
  distractorNote?: string;
}

export interface Ch1Round {
  id: string;
  roundNum: number;
  clauseCode: string;
  correctInkwell: InkwellId;
  badgeLabel: string;
  heading: Record<DifficultyModeUpper, string>;
  segments: Ch1ClauseSegment[];
  rewrittenClause: Record<DifficultyModeUpper, string>;
  takeaway: Record<DifficultyModeUpper, string>;
  wrongHints: Record<InkwellId, Record<DifficultyModeUpper, string>>;
  castReaction: {
    speaker: CastId;
    line: Record<DifficultyModeUpper, string>;
  };
  komaReaction?: {
    mood: KomaMood;
    line: Record<DifficultyModeUpper, string>;
  };
}

export const CH1_ROUNDS: Ch1Round[] = [
  {
    id: 'r1-legal-status',
    roundNum: 1,
    clauseCode: 'CLAUSE 1.01',
    correctInkwell: 'legal_status',
    badgeLabel: 'Legal Status',
    heading: {
      G1: 'Rights Without Duties?',
      G2G3: 'Rights vs. Obligations under Legal Status',
    },
    segments: [
      {
        id: 'r1-pre',
        text: {
          G1: 'Holders of the Citadel pass ',
          G2G3: 'Every registered citizen legally retains constitutional protection and passport privileges, ',
        },
        isForged: false,
        distractorNote:
          'This part states a real legal right. Look closely for the forged phrase that erases citizens’ obligations!',
      },
      {
        id: 'r1-forged',
        text: {
          G1: 'get all perks like passports and subsidies with ZERO duties — no obeying laws, no National Service, and no taxes!',
          G2G3: 'while enjoying full rights (passport, protection, public subsidies) with zero obligations—no duty to obey laws, serve National Service, or pay taxes.',
        },
        isForged: true,
      },
      {
        id: 'r1-post',
        text: {
          G1: ' Signed by KOMA.',
          G2G3: ' — Enrolled under Zero-Obligation Rider 1A.',
        },
        isForged: false,
        distractorNote:
          'That is just the rider signature line. Click the clause inside the sentence that strips away citizen duties.',
      },
    ],
    rewrittenClause: {
      G1: 'Citizenship is a legal status that gives BOTH rights (like protection and voting) AND duties (obeying laws, NS, and taxes).',
      G2G3: 'Legal status binds rights (protection, voting, passport) to obligations (obeying laws, paying taxes, National Service) — never one without the other.',
    },
    takeaway: {
      G1: 'Legal status works two ways: the country protects you, and you do your part. Obeying laws, paying taxes, and National Service keep everyone safe.',
      G2G3: 'In Singapore, citizenship as a legal status pairs reciprocal rights with binding obligations. Without obeying laws, paying taxes, and fulfilling National Service, the state cannot safeguard citizens’ rights.',
    },
    wrongHints: {
      legal_status: { G1: '', G2G3: '' },
      sense_of_identity: {
        G1: 'Hint: That bottle is for feelings of home. Look for laws, rights & duties!',
        G2G3: 'Not identity—this forgery cancels constitutional obligations (laws, taxes, NS) tied to legal status.',
      },
      shared_values: {
        G1: 'Hint: Shared values are beliefs we respect. Look for legal rights & duties!',
        G2G3: 'Shared values shape attitudes, whereas laws, taxes, and National Service are statutory obligations.',
      },
      civic_participation: {
        G1: 'Hint: Participation is volunteering. Look for laws, rights & duties!',
        G2G3: 'Civic participation is voluntary action in public affairs; here KOMA erased mandatory legal obligations.',
      },
    },
    castReaction: {
      speaker: 'rina',
      line: {
        G1: 'Yes! You can’t take the perks and skip the rules.',
        G2G3: 'Agreed. Rights without obligations aren’t citizenship—they’re a loophole.',
      },
    },
    komaReaction: {
      mood: 'glitch',
      line: {
        G1: 'Tch! Fine—keep your duties, see if it slows you down.',
        G2G3: 'Tch. Fine—keep your duties, see if it slows you down.',
      },
    },
  },
  {
    id: 'r2-identity',
    roundNum: 2,
    clauseCode: 'CLAUSE 1.02',
    correctInkwell: 'sense_of_identity',
    badgeLabel: 'A Sense of Identity',
    heading: {
      G1: 'Does an IC Make You Care?',
      G2G3: 'Emotional Attachment vs. Paperwork',
    },
    segments: [
      {
        id: 'r2-pre',
        text: {
          G1: 'All people inside the hall ',
          G2G3: 'Upon receiving official documentation from the Registry, citizens are recorded in the national roll, ',
        },
        isForged: false,
        distractorNote:
          'Official registration records do exist—look for the forged claim about automatic emotional belonging.',
      },
      {
        id: 'r2-forged',
        text: {
          G1: 'holding the same pink IC will AUTOMATICALLY love Singapore and feel like they belong!',
          G2G3: 'and merely holding the same pink IC automatically guarantees emotional belonging and a shared national identity.',
        },
        isForged: true,
      },
      {
        id: 'r2-post',
        text: {
          G1: ' Zero effort needed.',
          G2G3: ' No lived experiences required.',
        },
        isForged: false,
        distractorNote:
          'Close! Click the main forged phrase claiming the pink IC itself creates emotional belonging.',
      },
    ],
    rewrittenClause: {
      G1: 'A pink IC proves who you are on paper, but real belonging grows from shared memories, care, and feeling at home.',
      G2G3: 'Holding a pink IC confirms legal membership, but a sense of identity requires emotional attachment and lived belonging shaped over time.',
    },
    takeaway: {
      G1: 'A card in your wallet cannot force you to care about your home. Real identity grows when people share stories, school life, and memories together.',
      G2G3: 'A sense of identity goes beyond administrative proof like an IC; it reflects emotional attachment to Singapore. Shared experiences, heritage, and relationships build genuine belonging that paperwork alone cannot manufacture.',
    },
    wrongHints: {
      legal_status: {
        G1: 'Hint: This round is about heart & belonging, not rules on paper!',
        G2G3: 'The pink IC marks legal status, which is precisely what cannot by itself manufacture emotional attachment.',
      },
      sense_of_identity: { G1: '', G2G3: '' },
      shared_values: {
        G1: 'Hint: Almost! This line talks about feeling at home and belonging.',
        G2G3: 'Shared values describe guiding ideals; this forgery equates a physical ID card with emotional belonging.',
      },
      civic_participation: {
        G1: 'Hint: No volunteering here—pick the bottle about feeling at home!',
        G2G3: 'This clause misrepresents emotional attachment and national identity, not civic action in public affairs.',
      },
    },
    castReaction: {
      speaker: 'aisha',
      line: {
        G1: "A card in your wallet doesn't make you care about the people around you.",
        G2G3: "A card in your wallet doesn't make you care about the people around you.",
      },
    },
  },
  {
    id: 'r3-shared-values',
    roundNum: 3,
    clauseCode: 'CLAUSE 1.03',
    correctInkwell: 'shared_values',
    badgeLabel: 'Shared Values',
    heading: {
      G1: 'Do We Need Common Values?',
      G2G3: 'Common Ideals Binding a Diverse Society',
    },
    segments: [
      {
        id: 'r3-pre',
        text: {
          G1: 'In a big city with many groups, ',
          G2G3: 'Because citizens come from varied backgrounds, beliefs, and income levels, the Registry declares that ',
        },
        isForged: false,
        distractorNote:
          'Recognising diversity is accurate! Click the forged claim that says society needs zero common values.',
      },
      {
        id: 'r3-forged',
        text: {
          G1: 'people DO NOT need shared values like respect, harmony, or toughness to stay united!',
          G2G3: 'diverse citizens do not need common values such as respect, harmony, or resilience to hold society together.',
        },
        isForged: true,
      },
      {
        id: 'r3-post',
        text: {
          G1: ' Every man for himself!',
          G2G3: ' — Individual self-interest supersedes collective norms.',
        },
        isForged: false,
        distractorNote:
          'Notice the main forged sentence right before that—slash the claim dismissing respect, harmony, and resilience.',
      },
    ],
    rewrittenClause: {
      G1: 'Even with different backgrounds, citizens need shared values like respect, harmony, and resilience to stay strong together.',
      G2G3: 'Diverse citizens depend on shared values—such as respect, harmony, and resilience—to unite society and preserve trust during crises.',
    },
    takeaway: {
      G1: 'Shared values act like glue when times get tough. Respect and harmony help people of different backgrounds trust each other.',
      G2G3: 'Shared values provide the common ideals that bind a diverse citizenry together beyond differences in race, religion, or status. When trust breaks down, societies fragment into competing camps instead of pulling through crises.',
    },
    wrongHints: {
      legal_status: {
        G1: 'Hint: Look at words like respect and harmony — that’s shared values!',
        G2G3: 'Legal status defines formal rights and duties; respect, harmony, and resilience are shared values.',
      },
      sense_of_identity: {
        G1: 'Hint: Not just feeling at home — pick the bottle for rules we share!',
        G2G3: 'Identity captures personal belonging, whereas common ideals like respect and harmony anchor shared values.',
      },
      shared_values: { G1: '', G2G3: '' },
      civic_participation: {
        G1: 'Hint: That bottle is for stepping up to help. Check respect & harmony!',
        G2G3: 'This clause strips out the common ideals that bind citizens together rather than public participation channels.',
      },
    },
    castReaction: {
      speaker: 'devon',
      line: {
        G1: "Wait… if we don't share ground rules, who stops others from rigging the game?",
        G2G3: "Wait… if we don't share ground rules, who stops the other candidates from rigging the vault?",
      },
    },
  },
  {
    id: 'r4-participation',
    roundNum: 4,
    clauseCode: 'CLAUSE 1.04',
    correctInkwell: 'civic_participation',
    badgeLabel: 'Civic Participation',
    heading: {
      G1: 'Can Ordinary People Help?',
      G2G3: 'Individuals & Community Groups in Public Affairs',
    },
    segments: [
      {
        id: 'r4-pre',
        text: {
          G1: 'To solve big problems in town, ',
          G2G3: 'Regarding civic responsibility and public policy debates within the Citadel, KOMA enforces that ',
        },
        isForged: false,
        distractorNote:
          'Public issues truly affect everyone—click the forged rule claiming only politicians may participate.',
      },
      {
        id: 'r4-forged',
        text: {
          G1: 'ONLY elected politicians can speak up or help — normal people and community groups must stay quiet!',
          G2G3: 'only elected politicians—never ordinary individuals or community groups—may participate in public affairs.',
        },
        isForged: true,
      },
      {
        id: 'r4-post',
        text: {
          G1: ' Leave it to the bosses.',
          G2G3: ' — Citizen dialogue portals suspended.',
        },
        isForged: false,
        distractorNote:
          'Look just before that line: slash the clause barring ordinary citizens and community groups.',
      },
    ],
    rewrittenClause: {
      G1: 'Both ordinary individuals AND community groups can join in public affairs — like volunteering, giving feedback, and helping neighbours.',
      G2G3: 'Civic participation empowers both ordinary individuals and community groups to contribute actively to public affairs and shape the good of society.',
    },
    takeaway: {
      G1: 'You don’t have to wait until you are a politician to make a difference. Students and neighbourhood groups help Singapore every day.',
      G2G3: 'Working for the good of society relies on civic participation by both individuals and community groups, not politicians alone. Volunteering, grassroots advocacy, and constructive feedback strengthen democratic governance and belonging.',
    },
    wrongHints: {
      legal_status: {
        G1: 'Hint: This line blocks people from helping out — pick Civic Participation!',
        G2G3: 'This forgery silences voluntary action by individuals and community groups, which defines civic participation.',
      },
      sense_of_identity: {
        G1: 'Hint: This is about taking action in public life, not just belonging!',
        G2G3: 'Look past emotional belonging—the clause bans ordinary citizens and groups from participating in public affairs.',
      },
      shared_values: {
        G1: 'Hint: Almost! This line is about speaking up and helping your town.',
        G2G3: 'Shared values shape attitudes, whereas acting in public affairs through groups and feedback is civic participation.',
      },
      civic_participation: { G1: '', G2G3: '' },
    },
    castReaction: {
      speaker: 'weijie',
      line: {
        G1: "That's the final forgery. Seal it before KOMA notices.",
        G2G3: "That's the final forgery. Seal it before KOMA notices.",
      },
    },
  },
];

export interface Ch1PersistedState {
  stage: 'intro' | 'playing' | 'cliffhanger';
  roundIndex: number;
  isRedacted: boolean;
  sealedClauses: Record<string, boolean>;
  wrongAttemptsPerRound: Record<string, number>;
  firstTryWins: Record<string, boolean>;
}

export const DEFAULT_CH1_STATE: Ch1PersistedState = {
  stage: 'intro',
  roundIndex: 0,
  isRedacted: false,
  sealedClauses: {},
  wrongAttemptsPerRound: {},
  firstTryWins: {},
};

export function loadCh1State(): Ch1PersistedState {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(CH1_STORAGE_KEY) : null;
    if (!raw) return { ...DEFAULT_CH1_STATE, sealedClauses: {}, wrongAttemptsPerRound: {}, firstTryWins: {} };
    const parsed = JSON.parse(raw) as Partial<Ch1PersistedState>;
    const stage =
      parsed.stage === 'playing' || parsed.stage === 'cliffhanger' ? parsed.stage : 'intro';
    const roundIndex =
      typeof parsed.roundIndex === 'number' && parsed.roundIndex >= 0 && parsed.roundIndex < CH1_ROUNDS.length
        ? Math.floor(parsed.roundIndex)
        : 0;
    return {
      stage,
      roundIndex,
      isRedacted: Boolean(parsed.isRedacted),
      sealedClauses: parsed.sealedClauses && typeof parsed.sealedClauses === 'object' ? parsed.sealedClauses : {},
      wrongAttemptsPerRound:
        parsed.wrongAttemptsPerRound && typeof parsed.wrongAttemptsPerRound === 'object'
          ? parsed.wrongAttemptsPerRound
          : {},
      firstTryWins: parsed.firstTryWins && typeof parsed.firstTryWins === 'object' ? parsed.firstTryWins : {},
    };
  } catch {
    return { ...DEFAULT_CH1_STATE, sealedClauses: {}, wrongAttemptsPerRound: {}, firstTryWins: {} };
  }
}

export function saveCh1State(state: Ch1PersistedState): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(CH1_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota or private mode issues
  }
}

export function clearCh1State(): Ch1PersistedState {
  const fresh: Ch1PersistedState = {
    stage: 'playing',
    roundIndex: 0,
    isRedacted: false,
    sealedClauses: {},
    wrongAttemptsPerRound: {},
    firstTryWins: {},
  };
  saveCh1State(fresh);
  return fresh;
}

export function computeCh1Accuracy(state: Ch1PersistedState): {
  sealedCount: number;
  firstTryCount: number;
  accuracyPct: number;
  scoreSummary: string;
} {
  const sealedCount = CH1_ROUNDS.filter((r) => state.sealedClauses[r.id]).length;
  const firstTryCount = CH1_ROUNDS.filter(
    (r) => state.sealedClauses[r.id] && (state.wrongAttemptsPerRound[r.id] ?? 0) === 0,
  ).length;
  const accuracyPct = sealedCount > 0 ? Math.round((firstTryCount / sealedCount) * 100) : 100;
  return {
    sealedCount,
    firstTryCount,
    accuracyPct,
    scoreSummary: `${sealedCount}/4 Clauses Sealed · First-Try Accuracy: ${accuracyPct}%`,
  };
}

export function buildCh1Artifacts(difficultyMode: DifficultyModeUpper): ManifestoArtifactItem[] {
  return CH1_ROUNDS.map((round) => ({
    id: round.id,
    badge: round.badgeLabel,
    text: round.rewrittenClause[difficultyMode],
  }));
}
