import type { CastId } from '../../components/CastSilhouetteCard';
import type { KomaMood } from '../../components/KomaMascot';
import type { DifficultyModeUpper, ManifestoArtifactItem } from '../../types/simulation';

export type JackId =
  | 'functions_democracy'
  | 'law_and_order'
  | 'well_being'
  | 'national_interests';

export const CH2_STORAGE_KEY = 'ss_trials_ch2_state';
export const CH2_SHORT_TITLE = 'SwitchboardRepublic';
export const CH2_FULL_TITLE =
  'Chapter 2: What Are the Functions and Roles of Government in Working for the Good of Society?';
export const CH2_KEY_LABEL = 'KEY 2/7 UNLOCKED · MANDATE CORE';
export const CH2_CLUE_TEXT =
  'MEMO 02/07 — Power came back, so why did the Ration Treasury lock its doors? KOMA is hoarding oxygen to force a trade-off vote. — WJ';
export const CH2_REFLECTION_PROMPT =
  'Inquiry Focus — Working for the good of society: Whose responsibility is it? Which government role is most critical during a national crisis, and why?';
export const CH2_ARTIFACT_HEADING = 'VERIFIED SWITCHBOARD DISPATCH LOG (6 LINES + OVERLOAD)';
export const OVERLOAD_DURATION_SECONDS = 40;

export interface SwitchboardJackMeta {
  id: JackId;
  shortLabel: string;
  title: string;
  subtitle: string;
  colorHex: string;
  darkBgHex: string;
  g1Cue: string;
  socketY: number;
}

export const SWITCHBOARD_JACKS: SwitchboardJackMeta[] = [
  {
    id: 'functions_democracy',
    shortLabel: 'Govt Functions',
    title: 'Functions of Government',
    subtitle: 'Representative Democracy — Laws, Execution, Adjudication',
    colorHex: '#00f0ff',
    darkBgHex: '#07222b',
    g1Cue: 'Make, carry out & judge laws',
    socketY: 64,
  },
  {
    id: 'law_and_order',
    shortLabel: 'Law & Order',
    title: 'Maintaining Law & Order',
    subtitle: 'Public Safety, Policing & Emergency Order',
    colorHex: '#facc15',
    darkBgHex: '#2b2406',
    g1Cue: 'Keep streets & people safe',
    socketY: 162,
  },
  {
    id: 'well_being',
    shortLabel: 'Well-Being',
    title: 'Ensuring Economic & Social Well-Being',
    subtitle: 'Housing, Healthcare, Education & Jobs',
    colorHex: '#34d399',
    darkBgHex: '#07291f',
    g1Cue: 'HDB, clinics, schools & jobs',
    socketY: 260,
  },
  {
    id: 'national_interests',
    shortLabel: 'National Interests',
    title: 'Protecting National Interests',
    subtitle: 'Sovereignty, Diplomacy & Defence',
    colorHex: '#ff007f',
    darkBgHex: '#2b081b',
    g1Cue: 'Defend SG & foreign ties',
    socketY: 358,
  },
];

export interface Ch2CrisisLine {
  id: string;
  lineNum: number;
  code: string;
  callerLabel: Record<DifficultyModeUpper, string>;
  crisisText: Record<DifficultyModeUpper, string>;
  correctJack: JackId;
  artifactBadge: string;
  artifactSummary: Record<DifficultyModeUpper, string>;
  takeaway: Record<DifficultyModeUpper, string>;
  wrongHints: Record<JackId, Record<DifficultyModeUpper, string>>;
  castReaction?: {
    speaker: CastId;
    line: Record<DifficultyModeUpper, string>;
  };
  komaReaction?: {
    mood: KomaMood;
    line: Record<DifficultyModeUpper, string>;
  };
}

export const CH2_MAIN_LINES: Ch2CrisisLine[] = [
  {
    id: 'line-1',
    lineNum: 1,
    code: 'LINE 01',
    callerLabel: {
      G1: 'PARLIAMENT CHAMBER',
      G2G3: 'PARLIAMENT · LEGISLATIVE MANDATE',
    },
    crisisText: {
      G1: 'MPs elected by citizens are debating and voting to PASS a new Emergency Power & Anti-Scam law. Which switchboard jack owns this?',
      G2G3: 'Elected MPs in Parliament debate, amend, and pass an Emergency Grid & Anti-Scam Bill to set clear statutory penalties. Route this dispatch.',
    },
    correctJack: 'functions_democracy',
    artifactBadge: 'L1 · Law-Making',
    artifactSummary: {
      G1: 'Parliament passes Emergency Power law → Functions of Government.',
      G2G3: 'Parliament debates & passes Bill → Legislative Function of Government.',
    },
    takeaway: {
      G1: 'Making and passing laws is a key job of Parliament in Singapore’s representative democracy. Citizens vote for MPs to speak up and make fair rules.',
      G2G3: 'In a representative democracy, the legislative function (Parliament) makes and passes laws on behalf of citizens. Even when a Bill addresses scams or grids, the act of legislating itself belongs to Functions of Government.',
    },
    wrongHints: {
      functions_democracy: { G1: '', G2G3: '' },
      law_and_order: {
        G1: 'Hint: Officers aren’t chasing criminals here—MPs are MAKING the law!',
        G2G3: 'Subtle cross-wire! Although the Bill mentions scams, Parliament debating and passing legislation is the legislative function, not frontline policing.',
      },
      well_being: {
        G1: 'Hint: This isn’t about hospitals or HDB—MPs are passing a new law.',
        G2G3: 'Not social well-being—no subsidies or services are being disbursed here; Parliament is exercising its law-making function.',
      },
      national_interests: {
        G1: 'Hint: This is about Parliament making laws inside Singapore.',
        G2G3: 'This dispatch concerns domestic legislation passed by Parliament, not external defence or diplomacy.',
      },
    },
  },
  {
    id: 'line-2',
    lineNum: 2,
    code: 'LINE 02',
    callerLabel: {
      G1: 'DISTRICT SAFETY HQ',
      G2G3: 'INTERNAL SECURITY & PUBLIC SAFETY',
    },
    crisisText: {
      G1: 'Traffic lights went dark! Police (SPF) and SCDF rush out to stop crashes, break-ins, and panic on the streets. Patch this line!',
      G2G3: 'Grid failure triggers junction gridlock, depot trespassing, and phishing scares. SPF, SCDF, and cyber-patrol units deploy immediately to keep citizens safe.',
    },
    correctJack: 'law_and_order',
    artifactBadge: 'L2 · Law & Order',
    artifactSummary: {
      G1: 'SPF & SCDF keep dark streets safe → Maintaining Law & Order.',
      G2G3: 'SPF, SCDF & cyber patrols protect safety → Maintaining Law & Order.',
    },
    takeaway: {
      G1: 'Maintaining law and order keeps streets, homes, and public spaces safe every day. Police and emergency crews step in fast when danger hits.',
      G2G3: 'Maintaining law and order protects citizens’ lives and property while deterring crime and disorder. Visible frontline agencies such as SPF and SCDF preserve calm during high-stress emergencies.',
    },
    wrongHints: {
      functions_democracy: {
        G1: 'Hint: Police and rescue crews are keeping people safe, not voting on laws.',
        G2G3: 'Close, but focus on the specific role: dispatching SPF/SCDF to deter crime and secure roads fulfils Maintaining Law & Order.',
      },
      law_and_order: { G1: '', G2G3: '' },
      well_being: {
        G1: 'Hint: That jack is for housing, clinics, and jobs—this call is about safety!',
        G2G3: 'Policing and emergency response protect physical security (law & order) rather than long-term social/economic welfare.',
      },
      national_interests: {
        G1: 'Hint: No foreign army here—this is about safety inside our town.',
        G2G3: 'Internal traffic control, crime prevention, and rescue operations fall under domestic Law & Order, not foreign defence.',
      },
    },
    castReaction: {
      speaker: 'rina',
      line: {
        G1: 'Clear call. Police handle safety, order is back!',
        G2G3: 'Clear jurisdiction. Order restored.',
      },
    },
  },
  {
    id: 'line-3',
    lineNum: 3,
    code: 'LINE 03',
    callerLabel: {
      G1: 'SUPREME COURT LINE',
      G2G3: 'JUDICIARY · JUDICIAL MANDATE',
    },
    crisisText: {
      G1: 'Two companies argue over what the emergency law means. Judges in Court read the law fairly and decide who is right. Route it!',
      G2G3: 'Two power contractors clash over how an emergency clause applies to outage liability. The Courts independently interpret and apply the law to resolve the dispute.',
    },
    correctJack: 'functions_democracy',
    artifactBadge: 'L3 · Adjudication',
    artifactSummary: {
      G1: 'Courts read the law and judge fairly → Functions of Government.',
      G2G3: 'Judiciary interprets & applies law → Judicial Function of Government.',
    },
    takeaway: {
      G1: 'Courts do the important job of reading and applying the law fairly. Even during a blackout, judges settle arguments without taking sides.',
      G2G3: 'The judicial function interprets and applies laws independently to adjudicate disputes fairly. Separating adjudication from law-making and execution protects citizens against arbitrary power.',
    },
    wrongHints: {
      functions_democracy: { G1: '', G2G3: '' },
      law_and_order: {
        G1: 'Hint: Judges in court interpret laws—that’s a Function of Government!',
        G2G3: 'Subtle cross-wire! Police maintain order on the ground, whereas judges interpreting statutes in court perform the judicial function of government.',
      },
      well_being: {
        G1: 'Hint: No HDB or hospital grant here—courts are judging a law dispute.',
        G2G3: 'Resolving statutory liability disputes is the judicial function, not economic or social welfare delivery.',
      },
      national_interests: {
        G1: 'Hint: This is a local court ruling, not defending borders.',
        G2G3: 'Domestic contract interpretation by the Judiciary belongs to Functions of Government, not external national interests.',
      },
    },
  },
  {
    id: 'line-4',
    lineNum: 4,
    code: 'LINE 04',
    callerLabel: {
      G1: 'COMMUNITY CARE DESK',
      G2G3: 'SOCIAL & ECONOMIC SUPPORT',
    },
    crisisText: {
      G1: 'Families face clinic bills and paused shifts after the blackout. Agencies give polyclinic subsidies, HDB utility rebates, and job support!',
      G2G3: 'Extended disruption hits low-income households and shift workers. Ministries roll out polyclinic subsidies, HDB U-Save rebates, and SkillsFuture job-support grants.',
    },
    correctJack: 'well_being',
    artifactBadge: 'L4 · Well-Being',
    artifactSummary: {
      G1: 'Clinics, HDB rebates & job help → Economic & Social Well-Being.',
      G2G3: 'Healthcare, HDB rebates & job grants → Economic & Social Well-Being.',
    },
    takeaway: {
      G1: 'Governments look after people’s everyday well-being through housing, healthcare, schools, and jobs. Help during hard times keeps families steady.',
      G2G3: 'Ensuring economic and social well-being means supporting citizens’ basic needs and livelihoods through public housing, affordable healthcare, education, and employment policies.',
    },
    wrongHints: {
      functions_democracy: {
        G1: 'Hint: Subsidies and HDB help go straight to Well-Being!',
        G2G3: 'Look at the specific role being delivered: healthcare subsidies, housing rebates, and job support directly target Economic & Social Well-Being.',
      },
      law_and_order: {
        G1: 'Hint: Nobody is breaking the law here—families need care and jobs!',
        G2G3: 'Support grants and clinic subsidies address livelihoods and welfare rather than policing or public safety.',
      },
      well_being: { G1: '', G2G3: '' },
      national_interests: {
        G1: 'Hint: This helps families at home with bills, clinics, and work.',
        G2G3: 'Internal welfare rebates and workforce grants serve Economic & Social Well-Being, not diplomacy or defence.',
      },
    },
    castReaction: {
      speaker: 'aisha',
      line: {
        G1: 'Healthcare and jobs keep families standing when sirens hit.',
        G2G3: 'Healthcare and jobs keep families standing when sirens hit.',
      },
    },
  },
  {
    id: 'line-5',
    lineNum: 5,
    code: 'LINE 05',
    callerLabel: {
      G1: 'MINISTRY OPS DESK',
      G2G3: 'CABINET & STATUTORY BOARDS · EXECUTIVE',
    },
    crisisText: {
      G1: 'Parliament already passed the Resilience Act! Now Ministers and agencies like PUB, LTA, and EMA put the new rules into action across town.',
      G2G3: 'After Parliament approves the Resilience Act, Cabinet Ministers and statutory boards (PUB, LTA, EMA) formulate operational directives and execute the policy nationwide.',
    },
    correctJack: 'functions_democracy',
    artifactBadge: 'L5 · Execution',
    artifactSummary: {
      G1: 'Ministers & agencies carry out laws → Functions of Government.',
      G2G3: 'Cabinet & agencies execute passed Act → Executive Function.',
    },
    takeaway: {
      G1: 'Carrying out approved laws is the executive job of government. Ministries and agencies turn ideas on paper into real action.',
      G2G3: 'The executive function (Cabinet, Ministries, and statutory boards) formulates, implements, and enforces laws passed by Parliament so public policy works on the ground.',
    },
    wrongHints: {
      functions_democracy: { G1: '', G2G3: '' },
      law_and_order: {
        G1: 'Hint: Agencies are carrying out a new Act—that’s a Function of Government!',
        G2G3: 'Don’t get cross-wired: implementing an approved Resilience Act via PUB, LTA, and EMA is the executive function of government.',
      },
      well_being: {
        G1: 'Hint: This line highlights HOW agencies put a passed Act into action.',
        G2G3: 'While PUB/LTA touch daily life, the dispatch tests the executive function: Cabinet and agencies implementing legislation passed by Parliament.',
      },
      national_interests: {
        G1: 'Hint: These local agencies are running Singapore’s passed laws.',
        G2G3: 'Executing a domestic Resilience Act through statutory boards is the executive function, not foreign diplomacy.',
      },
    },
  },
  {
    id: 'line-6',
    lineNum: 6,
    code: 'LINE 06',
    callerLabel: {
      G1: 'COASTAL & FOREIGN DESK',
      G2G3: 'DEFENCE & DIPLOMACY · SOVEREIGNTY',
    },
    crisisText: {
      G1: 'Unknown ships approach our sea lane during the outage! The SAF protects our borders while MFA talks with ASEAN neighbours to keep trade open.',
      G2G3: 'Foreign vessels probe maritime lanes while cyber-attacks strike undersea cables. SAF sustains deterrence while MFA secures ASEAN supply-corridor agreements to guard sovereignty.',
    },
    correctJack: 'national_interests',
    artifactBadge: 'L6 · National Interests',
    artifactSummary: {
      G1: 'SAF defends borders & MFA works with ASEAN → National Interests.',
      G2G3: 'SAF deterrence & MFA ASEAN pacts → Protecting National Interests.',
    },
    takeaway: {
      G1: 'Protecting national interests keeps Singapore independent, safe, and friendly with other countries. Defence (SAF) and diplomacy (MFA) work together.',
      G2G3: 'Protecting national interests safeguards Singapore’s sovereignty, territorial integrity, and strategic access to trade through strong deterrence (SAF) and constructive diplomacy (MFA).',
    },
    wrongHints: {
      functions_democracy: {
        G1: 'Hint: Ships and foreign talks mean Protecting National Interests!',
        G2G3: 'Focus on the core state role: defending borders and securing diplomatic corridors protect Singapore’s National Interests.',
      },
      law_and_order: {
        G1: 'Hint: Police keep streets safe inside SG; SAF & MFA guard against outside threats!',
        G2G3: 'Internal policing maintains law & order; external maritime deterrence (SAF) and foreign diplomacy (MFA) protect National Interests.',
      },
      well_being: {
        G1: 'Hint: Not clinics or HDB—this line protects our borders and global ties!',
        G2G3: 'Securing sea-lanes and sovereign treaties safeguards National Interests rather than domestic social welfare.',
      },
      national_interests: { G1: '', G2G3: '' },
    },
    castReaction: {
      speaker: 'devon',
      line: {
        G1: 'Fine… even a lone wolf needs borders that hold.',
        G2G3: 'Fine… even a lone wolf needs borders that hold.',
      },
    },
    komaReaction: {
      mood: 'alarmed',
      line: {
        G1: 'Hmph. You actually read the manual.',
        G2G3: 'Hmph. You actually read the manual.',
      },
    },
  },
];

export interface Ch2OverloadLine {
  id: string;
  tag: string;
  text: Record<DifficultyModeUpper, string>;
  correctJack: JackId;
}

export const CH2_OVERLOAD_LINES: Ch2OverloadLine[] = [
  {
    id: 'ov-1',
    tag: 'OVERLOAD A',
    text: {
      G1: 'Dark MRT station crowds! Send SPF & SCDF to keep everyone calm and safe.',
      G2G3: 'Peak-hour MRT blackout triggers crowding and false alarms; deploy SPF & SCDF units to secure stations and preserve public safety.',
    },
    correctJack: 'law_and_order',
  },
  {
    id: 'ov-2',
    tag: 'OVERLOAD B',
    text: {
      G1: 'Urgent CHAS medical subsidies, food vouchers & wage help for needy families.',
      G2G3: 'Emergency CHAS healthcare subsidies, targeted utility rebates, and wage-support payouts activated for vulnerable households.',
    },
    correctJack: 'well_being',
  },
  {
    id: 'ov-3',
    tag: 'OVERLOAD C',
    text: {
      G1: 'MFA signs fast air-sea deal + Navy escorts vital food ships into SG!',
      G2G3: 'MFA finalises bilateral air-sea corridor pacts while RSN naval vessels escort critical external supply convoys into Singapore waters.',
    },
    correctJack: 'national_interests',
  },
];

export interface Ch2PersistedState {
  stage: 'intro' | 'routing' | 'overload' | 'cliffhanger';
  lineIndex: number;
  patchedMainIds: string[];
  patchedOverloadIds: string[];
  wrongAttemptsById: Record<string, number>;
  confusionPct: number;
  overloadRecharges: number;
}

export const DEFAULT_CH2_STATE: Ch2PersistedState = {
  stage: 'intro',
  lineIndex: 0,
  patchedMainIds: [],
  patchedOverloadIds: [],
  wrongAttemptsById: {},
  confusionPct: 0,
  overloadRecharges: 0,
};

export function loadCh2State(): Ch2PersistedState {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(CH2_STORAGE_KEY) : null;
    if (!raw) {
      return {
        ...DEFAULT_CH2_STATE,
        patchedMainIds: [],
        patchedOverloadIds: [],
        wrongAttemptsById: {},
      };
    }
    const parsed = JSON.parse(raw) as Partial<Ch2PersistedState>;
    const stage =
      parsed.stage === 'routing' || parsed.stage === 'overload' || parsed.stage === 'cliffhanger'
        ? parsed.stage
        : 'intro';
    const lineIndex =
      typeof parsed.lineIndex === 'number' && parsed.lineIndex >= 0 && parsed.lineIndex < CH2_MAIN_LINES.length
        ? Math.floor(parsed.lineIndex)
        : 0;
    return {
      stage,
      lineIndex,
      patchedMainIds: Array.isArray(parsed.patchedMainIds) ? parsed.patchedMainIds : [],
      patchedOverloadIds: Array.isArray(parsed.patchedOverloadIds) ? parsed.patchedOverloadIds : [],
      wrongAttemptsById:
        parsed.wrongAttemptsById && typeof parsed.wrongAttemptsById === 'object'
          ? parsed.wrongAttemptsById
          : {},
      confusionPct:
        typeof parsed.confusionPct === 'number'
          ? Math.min(100, Math.max(0, parsed.confusionPct))
          : 0,
      overloadRecharges:
        typeof parsed.overloadRecharges === 'number' ? Math.max(0, parsed.overloadRecharges) : 0,
    };
  } catch {
    return {
      ...DEFAULT_CH2_STATE,
      patchedMainIds: [],
      patchedOverloadIds: [],
      wrongAttemptsById: {},
    };
  }
}

export function saveCh2State(state: Ch2PersistedState): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(CH2_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota or private mode issues
  }
}

export function clearCh2State(): Ch2PersistedState {
  const fresh: Ch2PersistedState = {
    stage: 'routing',
    lineIndex: 0,
    patchedMainIds: [],
    patchedOverloadIds: [],
    wrongAttemptsById: {},
    confusionPct: 0,
    overloadRecharges: 0,
  };
  saveCh2State(fresh);
  return fresh;
}

export function computeCh2ScoreSummary(state: Ch2PersistedState): {
  mainCleared: number;
  overloadCleared: number;
  firstTryCount: number;
  accuracyPct: number;
  scoreSummary: string;
} {
  const mainCleared = CH2_MAIN_LINES.filter((l) => state.patchedMainIds.includes(l.id)).length;
  const overloadCleared = CH2_OVERLOAD_LINES.filter((l) => state.patchedOverloadIds.includes(l.id)).length;
  const completedIds = [...state.patchedMainIds, ...state.patchedOverloadIds];
  const uniqueCompleted = Array.from(new Set(completedIds));
  const firstTryCount = uniqueCompleted.filter((id) => (state.wrongAttemptsById[id] ?? 0) === 0).length;
  const accuracyPct =
    uniqueCompleted.length > 0 ? Math.round((firstTryCount / uniqueCompleted.length) * 100) : 100;
  const overloadLabel = overloadCleared === 3 ? 'Overload Cleared' : `Overload ${overloadCleared}/3`;
  return {
    mainCleared,
    overloadCleared,
    firstTryCount,
    accuracyPct,
    scoreSummary: `${mainCleared}/6 Lines Patched + ${overloadLabel} · First-Try Accuracy: ${accuracyPct}%`,
  };
}

export function buildCh2Artifacts(
  difficultyMode: DifficultyModeUpper,
  overloadCleared = true,
): ManifestoArtifactItem[] {
  const items: ManifestoArtifactItem[] = CH2_MAIN_LINES.map((line) => ({
    id: line.id,
    badge: line.artifactBadge,
    text: line.artifactSummary[difficultyMode],
  }));
  items.push({
    id: 'ch2-overload-finale',
    badge: 'OVERLOAD · 3/3',
    text: overloadCleared
      ? 'Dome Grid Stabilized — SPF/SCDF order, CHAS/wage relief & MFA/RSN supply corridors synced.'
      : 'Parliamentary Overload Finale ready to clear.',
  });
  return items;
}
