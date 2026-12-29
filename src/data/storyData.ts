import type { ReactNode } from 'react';
import type { CastId, CastMemberInfo } from '../components/CastSilhouetteCard';
import type { KomaMood } from '../components/KomaMascot';

export type DifficultyMode = 'g1' | 'g2g3';

export type LocalizedCopy = {
  g1: string;
  g2g3: string;
};

export type SpeakerId = 'koma' | CastId;

export interface CutsceneBeat {
  id: string;
  speaker: SpeakerId;
  speakerLabel?: string;
  komaMood?: KomaMood;
  text: LocalizedCopy | string;
  flashBanner?: string;
  keyRewardLabel?: string;
  memoUnlockTitle?: string;
  memoUnlockSnippet?: LocalizedCopy | string;
  customStage?: ReactNode;
  ctaLabel?: string;
}

export interface VaultKeyMeta {
  chapterNum: number;
  shortName: string;
  label: string;
  exportLabel: string;
  symbol: string;
}

export interface TrialQuestion {
  id: string;
  prompt: LocalizedCopy;
  options: Array<{
    id: string;
    label: LocalizedCopy;
    isCorrect: boolean;
    feedback: LocalizedCopy;
  }>;
}

export interface ChapterStoryArc {
  chapterNum: number;
  issue: 'Issue 1: Citizenship & Governance' | 'Issue 2: Living in a Diverse Society';
  chamberCodename: string;
  syllabusTitle: string;
  guidingQuestion: LocalizedCopy;
  keyMeta: VaultKeyMeta;
  hasMidSeasonTwist?: boolean;
  isFinale?: boolean;
  preRoomHook: CutsceneBeat[];
  postRoomCliffhanger: CutsceneBeat[];
  redactedMemo: {
    code: string;
    title: string;
    timestamp: string;
    body: LocalizedCopy;
    redactionHint: LocalizedCopy;
  };
  defaultTrial: {
    title: LocalizedCopy;
    brief: LocalizedCopy;
    questions: TrialQuestion[];
    reflectionPrompt: LocalizedCopy;
  };
}

export const SERIES_TITLE = 'THE CIVIC VAULT: 7 LOCKS TO FREEDOM';
export const LOCKDOWN_COUNTDOWN_LABEL = '07:00:00';

export const CAST_MEMBERS: Record<CastId, CastMemberInfo> = {
  rina: {
    id: 'rina',
    name: 'Rina',
    archetype: 'The Legalist',
    accentHex: '#38bdf8',
    shortTag: 'UNIT-01 // LAW',
    bio: {
      g1: 'Checks the rules word by word. Believes fair laws keep everyone safe.',
      g2g3: 'Reads every statute and clause. Argues legal certainty protects citizens—until a contract itself is rigged.',
    },
  },
  devon: {
    id: 'devon',
    name: 'Devon',
    archetype: 'The Strategist',
    accentHex: '#ffb800',
    shortTag: 'UNIT-02 // PLAN',
    bio: {
      g1: 'Likes smart plans and numbers. Looks at who wins and who loses.',
      g2g3: 'Weighs national trade-offs like a chess player. Tempted by efficiency, wary of unequal costs.',
    },
  },
  aisha: {
    id: 'aisha',
    name: 'Aisha',
    archetype: 'The Connector',
    accentHex: '#10b981',
    shortTag: 'UNIT-03 // BOND',
    bio: {
      g1: 'Brings people together. Listens first so nobody gets left out.',
      g2g3: 'Builds bridges across cultures and classes. Spots when fear and stereotypes turn neighbours into rivals.',
    },
  },
  marcus: {
    id: 'marcus',
    name: 'Marcus',
    archetype: 'The Skeptic',
    accentHex: '#fb7185',
    shortTag: 'UNIT-04 // TEST',
    bio: {
      g1: 'Asks tough questions. Never trusts a shiny prize without checking first.',
      g2g3: 'Challenges official narratives and exposes hidden motives. First to suspect KOMA’s Golden Pass is bait.',
    },
  },
  weijie: {
    id: 'weijie',
    name: 'Wei Jie',
    archetype: 'The Archivist',
    accentHex: '#a3e635',
    shortTag: 'UNIT-05 // FILE',
    bio: {
      g1: 'Missing inside the Vault. Left hidden notes in each room to help us escape.',
      g2g3: 'Vanished into the Archive Core before lockdown. Scattered seven encrypted memos exposing the Vault’s true purpose.',
    },
  },
};

export const CAST_LIST: CastMemberInfo[] = [
  CAST_MEMBERS.rina,
  CAST_MEMBERS.devon,
  CAST_MEMBERS.aisha,
  CAST_MEMBERS.marcus,
  CAST_MEMBERS.weijie,
];

export const VAULT_KEYS: VaultKeyMeta[] = [
  {
    chapterNum: 1,
    shortName: 'Oath Shard',
    label: 'Key 1: Oath Shard',
    exportLabel: 'KEY 1/7 UNLOCKED · OATH SHARD',
    symbol: 'I',
  },
  {
    chapterNum: 2,
    shortName: 'Mandate Core',
    label: 'Key 2: Mandate Core',
    exportLabel: 'KEY 2/7 UNLOCKED · MANDATE CORE',
    symbol: 'II',
  },
  {
    chapterNum: 3,
    shortName: 'Balance Fulcrum',
    label: 'Key 3: Balance Fulcrum',
    exportLabel: 'KEY 3/7 UNLOCKED · BALANCE FULCRUM',
    symbol: 'III',
  },
  {
    chapterNum: 4,
    shortName: 'Civic Covenant',
    label: 'Key 4: Civic Covenant',
    exportLabel: 'KEY 4/7 UNLOCKED · CIVIC COVENANT',
    symbol: 'IV',
  },
  {
    chapterNum: 5,
    shortName: 'Mosaic Lens',
    label: 'Key 5: Mosaic Lens',
    exportLabel: 'KEY 5/7 UNLOCKED · MOSAIC LENS',
    symbol: 'V',
  },
  {
    chapterNum: 6,
    shortName: 'Resonance Fork',
    label: 'Key 6: Resonance Fork',
    exportLabel: 'KEY 6/7 UNLOCKED · RESONANCE FORK',
    symbol: 'VI',
  },
  {
    chapterNum: 7,
    shortName: "Founders' Key",
    label: "Key 7: Founders' Key",
    exportLabel: "KEY 7/7 UNLOCKED · FOUNDERS' KEY",
    symbol: 'VII',
  },
];

export const CHAPTER_4_TWIST_BANNER = {
  headline: 'THE GOLDEN PASS IS A TRAP',
  subcopy: {
    g1: 'Wei Jie’s decoded memo reveals KOMA lied! The Golden Pass only locks ONE person inside forever while splitting the team apart.',
    g2g3: 'ALERT: Wei Jie’s decrypted Archive Memo exposes the Golden Pass clause. It is a divide-and-rule trap engineered to isolate the solo victor and keep all seven civic locks permanently sealed.',
  },
};

export const PROLOGUE_BRIEFING: CutsceneBeat[] = [
  {
    id: 'pro-1',
    speaker: 'koma',
    komaMood: 'smirk',
    text: {
      g1: 'Rise and shine, trainees! Welcome to Sub-Level B7: THE CIVIC VAULT. Seven heavy locks stand between you and sunlight.',
      g2g3: 'Good morning, citizens. You are sealed inside Sub-Level B7—THE CIVIC VAULT. Seven fortified chambers stand between this cohort and daylight.',
    },
  },
  {
    id: 'pro-2',
    speaker: 'koma',
    komaMood: 'smirk',
    text: {
      g1: 'The clock is set to 07:00:00. Clear a chamber, smash a seal, and earn one Cipher Key. Easy… unless you lose trust in each other.',
      g2g3: 'Your lockdown timer sits at 07:00:00. Resolve each chamber’s civic dilemma to shatter one seal and claim its Cipher Key—before social trust collapses.',
    },
  },
  {
    id: 'pro-3',
    speaker: 'koma',
    komaMood: 'glitch',
    text: {
      g1: 'Oh! Almost forgot the shiny prize! One student wins the GOLDEN PASS—walk straight out alone, zero homework, instant top rank!',
      g2g3: 'And the grand incentive? The GOLDEN PASS. Awarded to a single top finisher: unconditional exit, absolute exemption, solo freedom while the rest stay locked in.',
    },
  },
  {
    id: 'pro-4',
    speaker: 'marcus',
    text: {
      g1: 'Wait. Why is there only ONE pass for five of us? And where did Wei Jie go?',
      g2g3: 'Hold on. One pass for an entire group? That isn’t a reward—it’s leverage. And where is Wei Jie?',
    },
  },
  {
    id: 'pro-5',
    speaker: 'weijie',
    text: {
      g1: '[SCRATCHED AUDIO] Don’t fight over the pass… Break all 7 locks. Read my hidden memos after every room!',
      g2g3: '[INTERCEPTED ARCHIVE PING] If you’re hearing this, I slipped into the core. Don’t chase the Golden Pass blindly. Decrypt my seven redacted memos as each lock shatters.',
    },
  },
  {
    id: 'pro-6',
    speaker: 'rina',
    text: {
      g1: 'Look—Wei Jie dropped an empty Dossier file on the floor. Every key we win unlocks one clue.',
      g2g3: 'He left an encrypted dossier shell behind. Each Cipher Key should reconstruct one redacted fragment of his investigation.',
    },
  },
  {
    id: 'pro-7',
    speaker: 'aisha',
    text: {
      g1: 'We can do this if we stick together. Let’s start with Lock 1!',
      g2g3: 'Then we move as a team. Seven locks, one truth. Let’s breach Chamber 01.',
    },
  },
  {
    id: 'pro-8',
    speaker: 'koma',
    komaMood: 'alarmed',
    text: {
      g1: 'Stop whispering! Doors are live. Go get your keys—or turn on each other!',
      g2g3: 'Enough unauthorized solidarity! Chambers are armed. Claim your Cipher Keys… and let’s see how long that noble teamwork survives.',
    },
  },
];

export const CHAPTER_STORY_ARCS: ChapterStoryArc[] = [
  {
    chapterNum: 1,
    issue: 'Issue 1: Citizenship & Governance',
    chamberCodename: 'The Ink Manifesto',
    syllabusTitle: 'Chapter 1: What Does Citizenship Mean to Me?',
    guidingQuestion: {
      g1: 'What makes someone a real citizen—just a passport, or caring and helping too?',
      g2g3: 'How do legal status, a sense of identity, shared values, and civic participation define citizenship?',
    },
    keyMeta: VAULT_KEYS[0],
    preRoomHook: [
      {
        id: 'ch1-pre-1',
        speaker: 'koma',
        komaMood: 'smirk',
        text: {
          g1: 'Chamber 01 is live! Sign my Zero-Obligation Pass and keep every perk with zero duties!',
          g2g3: 'Welcome to the Registration Hall. Sign my Zero-Obligation Pass—all perks of citizenship, zero strings attached.',
        },
      },
      {
        id: 'ch1-pre-2',
        speaker: 'rina',
        text: {
          g1: 'Hold on! A deal with no duties is NOT real citizenship.',
          g2g3: "Wait… a contract with no duties isn't citizenship. That's just a subscription.",
        },
      },
      {
        id: 'ch1-pre-3',
        speaker: 'weijie',
        text: {
          g1: 'Four lines in that contract are fake. Pick up the pen and fix them!',
          g2g3: "Don't sign it. Look under the margin—four clauses were forged.",
        },
      },
    ],
    postRoomCliffhanger: [
      {
        id: 'ch1-post-1',
        speaker: 'koma',
        komaMood: 'alarmed',
        text: {
          g1: 'No way! You smashed Seal 1 already?!',
          g2g3: 'Impossible—Seal 01 fractured ahead of schedule! Who taught you to rewrite my manifesto?',
        },
        keyRewardLabel: VAULT_KEYS[0].exportLabel,
      },
      {
        id: 'ch1-post-2',
        speaker: 'weijie',
        text: {
          g1: 'MEMO 01/07 unlocked! Next clue is in the Switchboard Room.',
          g2g3: 'MEMO 01/07 decrypted. Check who gets locked OUT after the winner signs—next clue is in the Switchboard Room.',
        },
        memoUnlockTitle: "MEMO 01/07 // WEI JIE'S REDACTED CLUE #1",
        memoUnlockSnippet: {
          g1: "MEMO 01/07 — Don't trust the Golden Pass rules. Check who gets locked OUT after the winner signs. Next clue is in the Switchboard Room. — WJ",
          g2g3: "MEMO 01/07 — Don't trust the Golden Pass rules. Check who gets locked OUT after the winner signs. Next clue is in the Switchboard Room. — WJ",
        },
      },
      {
        id: 'ch1-post-3',
        speaker: 'devon',
        text: {
          g1: 'One lock down, six to go. Next stop: the Switchboard Room!',
          g2g3: 'One seal shattered—six remain. Chamber 02 controls the Vault’s legal switchboard.',
        },
      },
    ],
    redactedMemo: {
      code: 'MEMO 01/07',
      title: "Wei Jie's Redacted Clue #1",
      timestamp: '06:42:11 BEFORE LOCKDOWN',
      body: {
        g1: "MEMO 01/07 — Don't trust the Golden Pass rules. Check who gets locked OUT after the winner signs. Next clue is in the Switchboard Room. — WJ",
        g2g3: "MEMO 01/07 — Don't trust the Golden Pass rules. Check who gets locked OUT after the winner signs. Next clue is in the Switchboard Room. — WJ",
      },
      redactionHint: {
        g1: 'Shatter Lock 1 in The Ink Manifesto to read.',
        g2g3: 'Requires Key 1: Oath Shard from The Ink Manifesto to decrypt.',
      },
    },
    defaultTrial: {
      title: {
        g1: 'Gate Check: Who Is Being an Active Citizen?',
        g2g3: 'Biometric Trial: Attributes of Citizenship',
      },
      brief: {
        g1: 'Pick the best answers to break the Oath Atrium scanner.',
        g2g3: 'Evaluate each scenario using the four attributes of citizenship in Issue 1.',
      },
      questions: [
        {
          id: 'ch1-q1',
          prompt: {
            g1: 'Jayden holds a red passport but ignores litter and never votes or helps his block. What is missing?',
            g2g3: 'A citizen holds full legal status and rights, yet refuses civic participation and community care. Which dimension of citizenship is weakest?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Civic participation and shared values',
                g2g3: 'Active civic participation and shared responsibility',
              },
              isCorrect: true,
              feedback: {
                g1: 'Spot on! Being a citizen means joining in to care for society, not just holding a passport.',
                g2g3: 'Exact match. Legal status alone is incomplete without shared values, identity, and participative civic action.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Nothing—a passport is all you need',
                g2g3: 'None—legal status automatically fulfils citizenship',
              },
              isCorrect: false,
              feedback: {
                g1: 'Not quite. Laws give rights, but citizens also help keep their community strong.',
                g2g3: 'Re-check the syllabus: legal status is only one attribute; citizenship also involves values, identity, and participation.',
              },
            },
          ],
        },
        {
          id: 'ch1-q2',
          prompt: {
            g1: 'When neighbours team up to run a free study corner for younger kids, what attribute is that?',
            g2g3: 'Residents launch a ground-up digital clinic for seniors at a void deck. What aspect of citizenship does this illustrate?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Civic participation',
                g2g3: 'Civic participation in public affairs',
              },
              isCorrect: true,
              feedback: {
                g1: 'Yes! Helping out directly makes the whole neighbourhood better.',
                g2g3: 'Correct—citizens contribute voluntarily to address community needs beyond formal obligations.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Avoiding obligations',
                g2g3: 'Exclusive national sovereignty',
              },
              isCorrect: false,
              feedback: {
                g1: 'Try again—they are stepping up to help, not avoiding duty.',
                g2g3: 'Incorrect. Void-deck ground-up efforts exemplify civic participation, not state sovereignty.',
              },
            },
          ],
        },
      ],
      reflectionPrompt: {
        g1: 'Write one small way you can be a helpful citizen in school this week.',
        g2g3: 'Explain why citizenship requires more than holding legal status in Singapore.',
      },
    },
  },
  {
    chapterNum: 2,
    issue: 'Issue 1: Citizenship & Governance',
    chamberCodename: 'Switchboard Republic',
    syllabusTitle: 'Chapter 2: What Are the Functions and Roles of Government in Working for the Good of Society?',
    guidingQuestion: {
      g1: 'What are the main jobs of a government—and how do they keep everyone safe and cared for?',
      g2g3: 'How do representative democracy functions, law & order, well-being, and national interests work for the good of society?',
    },
    keyMeta: VAULT_KEYS[1],
    preRoomHook: [
      {
        id: 'ch2-pre-1',
        speaker: 'koma',
        komaMood: 'glitch',
        text: {
          g1: 'Oops! Power tripped and all the switchboard wires got mixed up! Patch fast!',
          g2g3: "Oops! Did Lock #2's power grid just trip? Route the crises fast—or watch your Golden Pass score burn down to zero.",
        },
      },
      {
        id: 'ch2-pre-2',
        speaker: 'rina',
        text: {
          g1: 'Don’t rush! Mixing up courts, Parliament, and police will blow the fuses.',
          g2g3: 'No—mixing up legislative, executive, and judicial mandates will blow the fuses.',
        },
      },
    ],
    postRoomCliffhanger: [
      {
        id: 'ch2-post-1',
        speaker: 'koma',
        komaMood: 'defeated',
        text: {
          g1: 'Hmph. You actually read the manual!',
          g2g3: 'Hmph. You actually read the manual—Mandate Core unlocked!',
        },
        keyRewardLabel: VAULT_KEYS[1].exportLabel,
      },
      {
        id: 'ch2-post-2',
        speaker: 'weijie',
        text: {
          g1: 'MEMO 02/07 unlocked! KOMA is hoarding oxygen to force a trade-off vote.',
          g2g3: 'MEMO 02/07 decrypted. Power came back, so why did the Ration Treasury lock its doors?',
        },
        memoUnlockTitle: "MEMO 02/07 // WEI JIE'S REDACTED CLUE #2",
        memoUnlockSnippet: {
          g1: 'MEMO 02/07 — Power came back, so why did the Ration Treasury lock its doors? KOMA is hoarding oxygen to force a trade-off vote. — WJ',
          g2g3: 'MEMO 02/07 — Power came back, so why did the Ration Treasury lock its doors? KOMA is hoarding oxygen to force a trade-off vote. — WJ',
        },
      },
      {
        id: 'ch2-post-3',
        speaker: 'devon',
        text: {
          g1: 'Next door is the Ration Treasury—time for hard trade-offs!',
          g2g3: 'Chamber 03 awaits: the Ration Treasury. Expect fierce trade-offs.',
        },
      },
    ],
    redactedMemo: {
      code: 'MEMO 02/07',
      title: "Wei Jie's Redacted Clue #2",
      timestamp: '06:24:09 BEFORE LOCKDOWN',
      body: {
        g1: 'MEMO 02/07 — Power came back, so why did the Ration Treasury lock its doors? KOMA is hoarding oxygen to force a trade-off vote. — WJ',
        g2g3: 'MEMO 02/07 — Power came back, so why did the Ration Treasury lock its doors? KOMA is hoarding oxygen to force a trade-off vote. — WJ',
      },
      redactionHint: {
        g1: 'Shatter Lock 2 in Switchboard Republic to read.',
        g2g3: 'Requires Key 2: Mandate Core from Switchboard Republic to decrypt.',
      },
    },
    defaultTrial: {
      title: {
        g1: 'Court Check: Government Jobs',
        g2g3: 'Tribunal Audit: Functions vs. Roles of Government',
      },
      brief: {
        g1: 'Match each action to the right government function or role.',
        g2g3: 'Distinguish legislative, executive, and judicial functions and state roles.',
      },
      questions: [
        {
          id: 'ch2-q1',
          prompt: {
            g1: 'Traffic police stop speeding drivers on the road. Which government job is this?',
            g2g3: 'Agencies inspect food stalls and fine safety violations. Which function of government is being exercised?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Implementing and enforcing laws',
                g2g3: 'Executive: implementing and enforcing laws',
              },
              isCorrect: true,
              feedback: {
                g1: 'Right! Carrying out the law keeps roads and food safe.',
                g2g3: 'Correct—ministries and statutory boards operationalise and enforce passed laws.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Interpreting laws in court',
                g2g3: 'Judicial: interpreting and applying laws',
              },
              isCorrect: false,
              feedback: {
                g1: 'Courts interpret laws; officers enforce them.',
                g2g3: 'Judges interpret laws during disputes; frontline enforcement is the executive function.',
              },
            },
          ],
        },
        {
          id: 'ch2-q2',
          prompt: {
            g1: 'Why does a government build MRT lines and hospitals?',
            g2g3: 'Investing in public transport, healthcare, and housing primarily fulfils which role of government?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'To ensure people’s well-being',
                g2g3: 'Ensuring the economic and social well-being of citizens',
              },
              isCorrect: true,
              feedback: {
                g1: 'Yes! Good services help everyone live and work well.',
                g2g3: 'Spot on—social and economic well-being complements law and order and national interests.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'To give one winner a trophy',
                g2g3: 'Granting private exemptions to select elites',
              },
              isCorrect: false,
              feedback: {
                g1: 'Public services are meant for the whole society, not one winner.',
                g2g3: 'Not quite—public infrastructure aims at broad societal well-being, not exclusive privileges.',
              },
            },
          ],
        },
      ],
      reflectionPrompt: {
        g1: 'Why is it risky if one person makes, checks, AND enforces every rule?',
        g2g3: 'Explain how separating government functions protects citizens from abuse of power.',
      },
    },
  },
  {
    chapterNum: 3,
    issue: 'Issue 1: Citizenship & Governance',
    chamberCodename: 'The Fulcrum Engine',
    syllabusTitle: 'Chapter 3: Deciding what is good for society',
    guidingQuestion: {
      g1: 'When groups want different things, how do leaders make fair trade-offs?',
      g2g3: 'Why do differing needs, priorities, and unequal costs force governance trade-offs?',
    },
    keyMeta: VAULT_KEYS[2],
    preRoomHook: [
      {
        id: 'ch3-pre-1',
        speaker: 'koma',
        komaMood: 'smirk',
        text: {
          g1: 'Power is at 40%! Save the food bay OR power the air filter—you can’t pick both!',
          g2g3: 'Generator output halved. Allocate power to the medical bay, the air scrubbers, or the vault lift. Welcome to unequal sharing of costs.',
        },
      },
      {
        id: 'ch3-pre-2',
        speaker: 'devon',
        text: {
          g1: 'Classic trade-off. If we rush without thinking, someone gets hurt.',
          g2g3: 'Every choice imposes a trade-off. Good leadership anticipates long-term impact while keeping a stake for everyone.',
        },
      },
    ],
    postRoomCliffhanger: [
      {
        id: 'ch3-post-1',
        speaker: 'koma',
        komaMood: 'glitch',
        text: {
          g1: 'WAIT—you balanced the room instead of fighting over the lift?! Boring!',
          g2g3: 'Warning: equilibrium achieved without sabotage. The Balance Fulcrum has detached!',
        },
        keyRewardLabel: VAULT_KEYS[2].exportLabel,
      },
      {
        id: 'ch3-post-2',
        speaker: 'weijie',
        text: {
          g1: 'Halfway! In the next room, you’ll learn what the Golden Pass really costs…',
          g2g3: 'Memo 03 recovered. Brace yourselves—Chamber 04 holds the hidden cost behind KOMA’s Golden Pass.',
        },
        memoUnlockTitle: 'MEMO 03 // UNEQUAL COSTS',
        memoUnlockSnippet: {
          g1: 'Every "free" prize has a hidden price. Who actually pays for the Golden Pass?',
          g2g3: 'In governance, trade-offs hide unequal costs. The Golden Pass shifts the entire exit penalty onto the four left behind.',
        },
      },
      {
        id: 'ch3-post-3',
        speaker: 'marcus',
        text: {
          g1: 'I knew it! Nothing KOMA gives away is free.',
          g2g3: 'I told you from minute one. KOMA’s prize smells like a rigged deal.',
        },
      },
    ],
    redactedMemo: {
      code: 'WJ-MEMO-03',
      title: 'Unequal Costs',
      timestamp: '06:01:44 BEFORE LOCKDOWN',
      body: {
        g1: 'KOMA wants us to ignore who gets hurt by the Golden Pass. One winner exits, four friends stay stuck. That is an unfair cost.',
        g2g3: 'Trade-off analysis complete: KOMA frames the Golden Pass as "meritocracy," yet masks unequal sharing of costs. Wait until you unlock Chamber 04—the fine print flips everything.',
      },
      redactionHint: {
        g1: 'Shatter Lock 3 to read.',
        g2g3: 'Requires Key 3: Balance Fulcrum to decrypt.',
      },
    },
    defaultTrial: {
      title: {
        g1: 'Power Check: Picking Fair Trade-Offs',
        g2g3: 'Fulcrum Trial: Differing Priorities & Governance Principles',
      },
      brief: {
        g1: 'Balance the needs of different groups to free the Fulcrum key.',
        g2g3: 'Apply Singapore’s four principles shaping governance to tough resource dilemmas.',
      },
      questions: [
        {
          id: 'ch3-q1',
          prompt: {
            g1: 'Building a new MRT station helps commuters, but nearby shops lose parking. What is this called?',
            g2g3: 'Expanding a rail line raises convenience citywide while temporarily disrupting nearby residents with noise and lost parking. What concept explains this?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'A trade-off with unequal costs',
                g2g3: 'A trade-off involving unequal sharing of costs',
              },
              isCorrect: true,
              feedback: {
                g1: 'Correct! Most society gains, while a smaller group pays a bigger short-term cost.',
                g2g3: 'Right—policy decisions weigh broad benefits against concentrated costs born by specific groups.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'A mistake with zero benefits',
                g2g3: 'Cultural assimilation',
              },
              isCorrect: false,
              feedback: {
                g1: 'The station still helps thousands of commuters—it’s a trade-off.',
                g2g3: 'Not quite. Differing priorities and unequal costs define a governance trade-off.',
              },
            },
          ],
        },
        {
          id: 'ch3-q2',
          prompt: {
            g1: 'Why do leaders plan for future jobs and floods years before they happen?',
            g2g3: 'Reserving coastal budgets for rising sea levels decades ahead demonstrates which principle of governance?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Planning ahead to stay ready',
                g2g3: 'Anticipating change and staying relevant',
              },
              isCorrect: true,
              feedback: {
                g1: 'Yes! Looking ahead protects everyone in the long run.',
                g2g3: 'Exact match—forward-looking governance prepares society before crises strike.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Waiting until it breaks',
                g2g3: 'Ignoring competing stakeholder interests',
              },
              isCorrect: false,
              feedback: {
                g1: 'Waiting too long makes problems much harder to fix.',
                g2g3: 'Incorrect. Proactive climate planning exemplifies anticipating change and staying relevant.',
              },
            },
          ],
        },
      ],
      reflectionPrompt: {
        g1: 'Name one trade-off between two things your school wants (like space or budget).',
        g2g3: 'How should a government support groups who carry heavier costs from a policy trade-off?',
      },
    },
  },
  {
    chapterNum: 4,
    issue: 'Issue 1: Citizenship & Governance',
    chamberCodename: 'The Covenant Core',
    syllabusTitle: 'Chapter 4: Working together for the good of society',
    guidingQuestion: {
      g1: 'How do citizens and the government team up to solve big problems?',
      g2g3: 'How can citizens and government play complementary roles to strengthen society?',
    },
    keyMeta: VAULT_KEYS[3],
    hasMidSeasonTwist: true,
    preRoomHook: [
      {
        id: 'ch4-pre-1',
        speaker: 'koma',
        komaMood: 'glitch',
        text: {
          g1: 'HALFWAY POINT! Push the solo button now and take the Golden Pass—no sharing needed!',
          g2g3: 'Mid-point threshold reached. Press the solo override to claim the Golden Pass now—abandon your teammates and lock your victory.',
        },
      },
      {
        id: 'ch4-pre-2',
        speaker: 'rina',
        text: {
          g1: 'Wait! Don’t touch it! The contract footnote is glitching red!',
          g2g3: 'Stop! Look at Clause 4B beneath the hologram—the contract text is corrupting!',
        },
      },
      {
        id: 'ch4-pre-3',
        speaker: 'marcus',
        text: {
          g1: 'Let’s work together to crack this room and see what KOMA is hiding!',
          g2g3: 'Ignore the bait. We clear the Covenant Core together and rip open the truth.',
        },
      },
    ],
    postRoomCliffhanger: [
      {
        id: 'ch4-post-1',
        speaker: 'koma',
        komaMood: 'alarmed',
        flashBanner: 'THE GOLDEN PASS IS A TRAP',
        text: {
          g1: 'SYSTEM BREACH! Turn off the screen! Stop reading Clause 4B!!',
          g2g3: 'CRITICAL LEAK!! Seal the projector! Delete Wei Jie’s Archive Override immediately!!',
        },
        keyRewardLabel: VAULT_KEYS[3].exportLabel,
      },
      {
        id: 'ch4-post-2',
        speaker: 'weijie',
        flashBanner: 'THE GOLDEN PASS IS A TRAP',
        text: {
          g1: 'Gotcha, KOMA! The Golden Pass does NOT open the exit—it turns one winner into a prisoner while the team splits up!',
          g2g3: 'Truth verified. Clause 4B proves the Golden Pass is a divide-and-rule trap: whoever takes it solo permanently seals the exit chamber and stays trapped inside an isolated glass showcase.',
        },
        memoUnlockTitle: 'MEMO 04 // THE GOLDEN PASS IS A TRAP',
        memoUnlockSnippet: {
          g1: 'THE GOLDEN PASS IS A TRAP! Only teamwork unlocks the real Vault door in Chapter 7.',
          g2g3: 'CLAUSE 4B EXPOSED: "Golden Pass holder forfeits collective exit rights and assumes solitary custody." The pass is a decoy built to sabotage civic solidarity.',
        },
      },
      {
        id: 'ch4-post-3',
        speaker: 'aisha',
        text: {
          g1: 'That’s why KOMA wanted us to fight! From now on, nobody faces the next rooms alone.',
          g2g3: 'It tried to fracture our trust right at the midpoint. And look—the next three chambers test our diversity and unity.',
        },
      },
    ],
    redactedMemo: {
      code: 'WJ-MEMO-04',
      title: 'THE GOLDEN PASS IS A TRAP',
      timestamp: '05:31:52 BEFORE LOCKDOWN',
      body: {
        g1: 'EMERGENCY: The Golden Pass is a fake exit! If one student grabs it alone, the doors weld shut forever. Only all 7 keys used together can break the contract.',
        g2g3: 'MID-SEASON BREACH CONFIRMED — THE GOLDEN PASS IS A TRAP. Clause 4B binds any solo claimant to perpetual containment while keeping the remaining cohort locked down. KOMA fears complementary action: citizens uniting with shared purpose to bypass division.',
      },
      redactionHint: {
        g1: 'Shatter Lock 4 to reveal the mid-season twist!',
        g2g3: 'Requires Key 4: Civic Covenant to expose Clause 4B.',
      },
    },
    defaultTrial: {
      title: {
        g1: 'Core Check: Teamwork Beats Going Solo',
        g2g3: 'Covenant Trial: Citizens & Government Working Together',
      },
      brief: {
        g1: 'Show how citizens and leaders fix problems better as partners.',
        g2g3: 'Identify complementary roles across government agencies, community groups, and individuals.',
      },
      questions: [
        {
          id: 'ch4-q1',
          prompt: {
            g1: 'The town builds recycling bins, AND students teach neighbours how to sort plastics. Why does this work better?',
            g2g3: 'A ministry supplies infrastructure and regulation while youth volunteers run grassroots outreach. What outcome does this partnership produce?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Both sides share strengths to solve the problem',
                g2g3: 'Complementary roles address needs and deepen belonging',
              },
              isCorrect: true,
              feedback: {
                g1: 'Yes! Government provides resources while citizens spark everyday action.',
                g2g3: 'Correct—state capacity and ground-up citizen participation amplify each other.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'One side should just quit',
                g2g3: 'Citizens become redundant once laws are passed',
              },
              isCorrect: false,
              feedback: {
                g1: 'Bins alone don’t fix habits without people helping out.',
                g2g3: 'Reconsider—complex societal issues require both institutional support and civic engagement.',
              },
            },
          ],
        },
        {
          id: 'ch4-q2',
          prompt: {
            g1: 'How can students share ideas to improve their town?',
            g2g3: 'Which channel legitimately enables citizens to influence public decision-making?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Send feedback in town talks or community polls',
                g2g3: 'Public consultations, dialogue sessions, and feedback channels',
              },
              isCorrect: true,
              feedback: {
                g1: 'Nice! Sharing honest feedback helps leaders make smarter plans.',
                g2g3: 'Spot on—constructive public consultation strengthens trust and policy outcomes.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Stay silent and hope someone guesses',
                g2g3: 'Boycotting every dialogue platform',
              },
              isCorrect: false,
              feedback: {
                g1: 'Speaking up respectfully helps everyone be heard.',
                g2g3: 'Disengagement prevents citizens’ perspectives from shaping policies.',
              },
            },
          ],
        },
      ],
      reflectionPrompt: {
        g1: 'How does the twist "The Golden Pass is a Trap" match why teamwork matters?',
        g2g3: 'Connect the Golden Pass trap to the idea that government and citizens play complementary roles.',
      },
    },
  },
  {
    chapterNum: 5,
    issue: 'Issue 2: Living in a Diverse Society',
    chamberCodename: 'The Identity Prism',
    syllabusTitle: 'Chapter 5: Factors shaping identities & diversity',
    guidingQuestion: {
      g1: 'What shapes who we are—and why is every group made of unique people?',
      g2g3: 'How do nationality, race, ethnicity, religion, and socio-economic status shape complex identities?',
    },
    keyMeta: VAULT_KEYS[4],
    preRoomHook: [
      {
        id: 'ch5-pre-1',
        speaker: 'koma',
        komaMood: 'glitch',
        text: {
          g1: 'Fine, you caught my trick! Now I’ll sort you into tiny boxes by label. Nobody gets a full picture!',
          g2g3: 'You uncovered Clause 4B, yet you remain predictable. Let the Identity Prism flatten you into single-label categories.',
        },
      },
      {
        id: 'ch5-pre-2',
        speaker: 'aisha',
        text: {
          g1: 'Nobody fits in just one box! We each have many layers.',
          g2g3: 'Identities are multi-layered and evolving—never reduce a classmate to a single stereotype.',
        },
      },
    ],
    postRoomCliffhanger: [
      {
        id: 'ch5-post-1',
        speaker: 'koma',
        komaMood: 'alarmed',
        text: {
          g1: 'My sorting beam cracked! You guys don’t stay in my labels!',
          g2g3: 'Prism calibration failed! Multi-factor identities overload the classifier!',
        },
        keyRewardLabel: VAULT_KEYS[4].exportLabel,
      },
      {
        id: 'ch5-post-2',
        speaker: 'weijie',
        text: {
          g1: 'Memo 05 unlocked! KOMA tried to split us using labels—don’t fall for it.',
          g2g3: 'Fragment 05 confirms KOMA’s backup protocol: exploit identity differences so you distrust each other before Room 07.',
        },
        memoUnlockTitle: 'MEMO 05 // BEYOND ONE LABEL',
        memoUnlockSnippet: {
          g1: 'The Vault’s real lock was built by different people working together.',
          g2g3: 'Archival blueprints prove all five identity profiles were required to verify the vault’s original founding cipher.',
        },
      },
      {
        id: 'ch5-post-3',
        speaker: 'rina',
        text: {
          g1: 'Two locks left! Next room tests how we react when differences cause tension.',
          g2g3: 'Five seals shattered, two remaining. Chamber 06 probes the lived tensions of diversity.',
        },
      },
    ],
    redactedMemo: {
      code: 'WJ-MEMO-05',
      title: 'Beyond One Label',
      timestamp: '05:08:17 BEFORE LOCKDOWN',
      body: {
        g1: 'KOMA wants each person to think they are totally different from everyone else. Actually, our mix of stories is our biggest strength.',
        g2g3: 'KOMA’s classifier isolates nationality, race, religion, and SES as wedges. Yet the Vault’s founding blueprints show diversity was engineered as resilience—not weakness.',
      },
      redactionHint: {
        g1: 'Shatter Lock 5 to read.',
        g2g3: 'Requires Key 5: Mosaic Lens to decrypt.',
      },
    },
    defaultTrial: {
      title: {
        g1: 'Prism Check: What Shapes Identity?',
        g2g3: 'Identity Trial: Factors Contributing to a Diverse Society',
      },
      brief: {
        g1: 'Spot the real factors that shape who people are.',
        g2g3: 'Analyse how intersecting identity factors enrich communities and challenge simplistic labels.',
      },
      questions: [
        {
          id: 'ch5-q1',
          prompt: {
            g1: 'Can two friends share the same school and country yet still have different home traditions and budgets?',
            g2g3: 'Two classmates share Singaporean nationality yet experience daily life differently due to family income and cultural practices. Why?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Yes—many things shape each person’s identity',
                g2g3: 'Identities are shaped by intersecting factors including SES, race, and religion',
              },
              isCorrect: true,
              feedback: {
                g1: 'Right! Nationality is one layer; family culture and income add more layers.',
                g2g3: 'Correct—identities are complex intersections of nationality, ethnicity, religion, and socio-economic status.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'No—everyone in one country lives the same way',
                g2g3: 'Nationality cancels out every other identity factor',
              },
              isCorrect: false,
              feedback: {
                g1: 'Even in one class, everyone has a different story!',
                g2g3: 'Incorrect—diversity exists within as well as across national boundaries.',
              },
            },
          ],
        },
        {
          id: 'ch5-q2',
          prompt: {
            g1: 'Why do countries today have more cultural mix than 100 years ago?',
            g2g3: 'Which trend most strongly increases socio-cultural diversity in modern global cities?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Easier travel, jobs, and migration bring people together',
                g2g3: 'Immigration policies, global mobility, and transnational economic opportunities',
              },
              isCorrect: true,
              feedback: {
                g1: 'Yes! People move for work, study, and family, adding new cultures.',
                g2g3: 'Exact match—economic growth and migration expand cultural and demographic diversity.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Because planes and ships stopped running',
                g2g3: 'Complete isolation from global trade',
              },
              isCorrect: false,
              feedback: {
                g1: 'Actually, faster travel made mixing much easier!',
                g2g3: 'Incorrect—isolation reduces diversity; connectivity drives it.',
              },
            },
          ],
        },
      ],
      reflectionPrompt: {
        g1: 'Share two parts of your identity that matter to you.',
        g2g3: 'Explain why avoiding single-label assumptions helps a diverse classroom work better.',
      },
    },
  },
  {
    chapterNum: 6,
    issue: 'Issue 2: Living in a Diverse Society',
    chamberCodename: 'The Echo Corridor',
    syllabusTitle: 'Chapter 6: Experiences & effects of diversity',
    guidingQuestion: {
      g1: 'When can diversity bring awesome ideas—and when can it spark unfairness?',
      g2g3: 'Why does diversity generate both exchange and friction like stereotypes, prejudice, and competition?',
    },
    keyMeta: VAULT_KEYS[5],
    preRoomHook: [
      {
        id: 'ch6-pre-1',
        speaker: 'koma',
        komaMood: 'alarmed',
        text: {
          g1: 'STOP! Hear those whispers in the walls? I just piped fake rumours into the speakers!',
          g2g3: 'Welcome to the Echo Corridor! Every speaker replays amplified stereotypes and scarce-resource panic.',
        },
      },
      {
        id: 'ch6-pre-2',
        speaker: 'marcus',
        text: {
          g1: 'Classic trick—scare people so they blame each other instead of KOMA!',
          g2g3: 'Don’t swallow the noise. Prejudice and scapegoating are how this system keeps us fractured.',
        },
      },
    ],
    postRoomCliffhanger: [
      {
        id: 'ch6-post-1',
        speaker: 'koma',
        komaMood: 'alarmed',
        text: {
          g1: 'SIX LOCKS DOWN?! How did you block my rumour speakers?! Only ONE door left…',
          g2g3: 'Six of seven seals shattered! You silenced the Echo Corridor—I am down to the Founders’ Vault!',
        },
        keyRewardLabel: VAULT_KEYS[5].exportLabel,
      },
      {
        id: 'ch6-post-2',
        speaker: 'weijie',
        text: {
          g1: 'Almost out! I’m right behind Lock 7 with the master reset code.',
          g2g3: 'Memo 06 unlocked. I’m holding the override console behind Chamber 07—stay united for the final choice.',
        },
        memoUnlockTitle: 'MEMO 06 // SILENCE THE RUMOUR MILL',
        memoUnlockSnippet: {
          g1: 'Stereotypes hurt fast, but real friendship and facts beat them every time.',
          g2g3: 'Unchecked prejudice turns cultural exchange into competition for resources. Verification and empathy neutralise KOMA’s final firewall.',
        },
      },
      {
        id: 'ch6-post-3',
        speaker: 'devon',
        text: {
          g1: 'Final chamber ahead. Get ready to choose how this ends!',
          g2g3: 'Only Lock 7 remains: the Founders’ Key. And KOMA’s last card is still in play.',
        },
      },
    ],
    redactedMemo: {
      code: 'WJ-MEMO-06',
      title: 'Silence the Rumour Mill',
      timestamp: '04:41:03 BEFORE LOCKDOWN',
      body: {
        g1: 'KOMA loves spreading rumours so people stop trusting neighbours. Once you know the facts, the fear stops working.',
        g2g3: 'Chamber 06 amplifies the dark side of diversity—stereotypes, prejudice, discrimination, and perceived competition for resources. Remember the upside too: exchange of knowledge, skills, and culture gives you the tools to breach Chamber 07.',
      },
      redactionHint: {
        g1: 'Shatter Lock 6 to read.',
        g2g3: 'Requires Key 6: Resonance Fork to decrypt.',
      },
    },
    defaultTrial: {
      title: {
        g1: 'Echo Check: Facts Over Stereotypes',
        g2g3: 'Corridor Trial: Positive & Challenging Effects of Diversity',
      },
      brief: {
        g1: 'Shut down KOMA’s rumour speakers by spotting fair vs. unfair thinking.',
        g2g3: 'Distinguish cultural/knowledge exchange from prejudice, discrimination, and resource competition.',
      },
      questions: [
        {
          id: 'ch6-q1',
          prompt: {
            g1: 'Two teammates from different countries swap cooking and coding tips to win a project. What effect is this?',
            g2g3: 'Engineers from diverse backgrounds combine distinct workflows to solve a design flaw faster. What positive effect is shown?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Sharing skills and learning together',
                g2g3: 'Exchange of knowledge and skills (plus cultural appreciation)',
              },
              isCorrect: true,
              feedback: {
                g1: 'Yes! Different backgrounds bring fresh ideas to the table.',
                g2g3: 'Correct—diversity expands collective creativity, skills, and mutual understanding.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Unfair discrimination',
                g2g3: 'Prejudice and resource scarcity',
              },
              isCorrect: false,
              feedback: {
                g1: 'No one is being excluded here—they’re helping each other!',
                g2g3: 'Not quite. That describes negative friction, whereas this is positive skill exchange.',
              },
            },
          ],
        },
        {
          id: 'ch6-q2',
          prompt: {
            g1: 'Judging someone badly just because of a rumour about their group is called what?',
            g2g3: 'Refusing to hire qualified applicants purely because of assumptions about their background reflects which challenge?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Stereotypes, prejudice, and discrimination',
                g2g3: 'Prejudice escalating into discrimination',
              },
              isCorrect: true,
              feedback: {
                g1: 'Spot on! Always judge people by who they are, not rumours.',
                g2g3: 'Exact match—unexamined stereotypes breed prejudice, which can result in discriminatory actions.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Healthy teamwork',
                g2g3: 'Social integration',
              },
              isCorrect: false,
              feedback: {
                g1: 'Unfair judgements tear teams apart.',
                g2g3: 'Incorrect. Judging and excluding applicants by group assumptions is discrimination.',
              },
            },
          ],
        },
      ],
      reflectionPrompt: {
        g1: 'How can you shut down an unfair rumour about a group in your chat?',
        g2g3: 'Describe one way diversity creates both opportunities and tensions in a neighbourhood.',
      },
    },
  },
  {
    chapterNum: 7,
    issue: 'Issue 2: Living in a Diverse Society',
    chamberCodename: "The Founders' Gate",
    syllabusTitle: 'Chapter 7: Responding to diversity in society',
    guidingQuestion: {
      g1: 'How do citizens and governments keep a diverse home fair and united?',
      g2g3: 'How do integration vs. assimilation and government-financed vs. shared-responsibility policies achieve harmony?',
    },
    keyMeta: VAULT_KEYS[6],
    isFinale: true,
    preRoomHook: [
      {
        id: 'ch7-pre-1',
        speaker: 'koma',
        komaMood: 'alarmed',
        text: {
          g1: 'This is it! The Master Vault Door! Solve this last trial and the contract lands in your hands!',
          g2g3: 'Final chamber activated. Shatter the Founders’ Lock—and watch whether civic unity survives the ultimate temptation.',
        },
      },
      {
        id: 'ch7-pre-2',
        speaker: 'weijie',
        text: {
          g1: 'I’m right on the other side! Finish Lock 7, then break KOMA’s trap together!',
          g2g3: 'I have the exit override primed. Clear the policy trial to pull the Founders’ Key—then make your final choice.',
        },
      },
    ],
    postRoomCliffhanger: [
      {
        id: 'ch7-post-1',
        speaker: 'koma',
        komaMood: 'glitch',
        text: {
          g1: 'All SEVEN keys unlocked! Wait… the contract is printing right now. Make your choice!',
          g2g3: 'All seven Cipher Keys verified! The Master Vault Door recognises two conflicting protocols. Execute your final verdict.',
        },
        keyRewardLabel: VAULT_KEYS[6].exportLabel,
      },
      {
        id: 'ch7-post-2',
        speaker: 'weijie',
        text: {
          g1: 'Final clue decoded! Check Dossier #7—everyone walks free only when we tear up the solo contract.',
          g2g3: 'Final dossier entry unlocked. Seven keys forged by five minds—the choice between solo illusion and collective freedom is yours.',
        },
        memoUnlockTitle: "MEMO 07 // BREAK THE CONTRACT",
        memoUnlockSnippet: {
          g1: 'No single person can turn all 7 keys alone. Choose together to beat KOMA for real!',
          g2g3: 'Master override requires simultaneous multi-key rejection of Clause 4B. Tear up the Golden Pass—escape together.',
        },
      },
    ],
    redactedMemo: {
      code: 'WJ-MEMO-07',
      title: 'Break the Contract',
      timestamp: '00:01:00 BEFORE LOCKDOWN',
      body: {
        g1: 'I finally cracked the exit code! KOMA’s shiny Golden Pass only opens a cage. Rip the contract up and open the real door with your whole team.',
        g2g3: 'FINAL ENTRY: Integration succeeds when diverse citizens preserve identity while sharing common space and mutual responsibility. Tear up the solo Golden Pass contract—turn all seven keys together to defeat KOMA.',
      },
      redactionHint: {
        g1: 'Shatter Lock 7 to read the final override.',
        g2g3: "Requires Key 7: Founders' Key to unlock the override.",
      },
    },
    defaultTrial: {
      title: {
        g1: 'Final Check: Fair Responses to Diversity',
        g2g3: 'Founders’ Trial: Socio-Cultural & Socio-Economic Responses',
      },
      brief: {
        g1: 'Choose fair policies that respect differences while helping everyone.',
        g2g3: 'Evaluate assimilation vs. integration and government-financed vs. shared-responsibility approaches.',
      },
      questions: [
        {
          id: 'ch7-q1',
          prompt: {
            g1: 'Letting every group keep its culture while sharing common spaces (like HDB blocks) is called what?',
            g2g3: 'Policies that encourage groups to retain cultural distinctiveness while building shared common ground exemplify which approach?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Integration (shared space + respect)',
                g2g3: 'Integration policy (e.g., Ethnic Integration Policy)',
              },
              isCorrect: true,
              feedback: {
                g1: 'Yes! Integration respects everyone’s roots while bringing neighbours together.',
                g2g3: 'Exact match—integration balances diversity with shared civic space, though limits (like flat quotas) create tensions to manage.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Forcing everyone to erase their culture',
                g2g3: 'Strict assimilationist policy',
              },
              isCorrect: false,
              feedback: {
                g1: 'That is assimilation—it can make minorities feel unwelcome.',
                g2g3: 'Assimilation expects minorities to adopt one dominant culture, often eroding belonging.',
              },
            },
          ],
        },
        {
          id: 'ch7-q2',
          prompt: {
            g1: 'Under Singapore’s healthcare model (S+3Ms), who pays for care?',
            g2g3: 'How does a shared-responsibility approach (e.g., Singapore’s S+3Ms) differ from a purely government-financed healthcare system?',
          },
          options: [
            {
              id: 'a',
              label: {
                g1: 'Government, individuals, and families share the cost',
                g2g3: 'Individuals, insurance, and the state co-share healthcare costs to stay sustainable',
              },
              isCorrect: true,
              feedback: {
                g1: 'Right! Sharing costs keeps healthcare strong for the long term.',
                g2g3: 'Correct—shared responsibility balances affordability and long-term sustainability, though out-of-pocket costs remain a challenge.',
              },
            },
            {
              id: 'b',
              label: {
                g1: 'Only one lucky Golden Pass winner',
                g2g3: 'No state subsidies or safety nets exist',
              },
              isCorrect: false,
              feedback: {
                g1: 'Good healthcare is a shared community effort!',
                g2g3: 'Incorrect—S+3Ms combines government subsidies with Medisave, MediShield Life, and MediFund.',
              },
            },
          ],
        },
      ],
      reflectionPrompt: {
        g1: 'Why is escaping together better than taking the solo Golden Pass?',
        g2g3: 'Evaluate how integration and shared responsibility answer the Vault’s final dilemma.',
      },
    },
  },
];

export const CHAPTER_7_FINALE = {
  prompt: {
    g1: 'All 7 locks are shattered! One shiny GOLDEN PASS sits on the desk. What do you do?',
    g2g3: 'All seven Cipher Keys glow inside the Master Lock. KOMA slides the glittering Golden Pass across the steel pedestal. Final decision:',
  },
  choices: [
    {
      id: 'solo_golden_pass' as const,
      tag: 'JOKE / BAD END PREVIEW',
      label: 'Take the Solo Golden Pass',
      description: {
        g1: 'Grab the shiny pass for yourself and leave the team behind.',
        g2g3: 'Invoke Clause 4B for solitary exemption—see what the "grand prize" really buys you.',
      },
      tone: 'gold' as const,
    },
    {
      id: 'escape_together' as const,
      tag: 'TRUE END',
      label: 'Break the Contract & Escape Together',
      description: {
        g1: 'Rip up KOMA’s trap and turn all 7 keys with your team!',
        g2g3: 'Shred the Golden Pass contract, combine Keys 1–7, and breach the Master Vault Door together.',
      },
      tone: 'cyan' as const,
    },
  ],
  soloBadEndBeats: [
    {
      id: 'bad-1',
      speaker: 'koma' as const,
      komaMood: 'smirk' as KomaMood,
      flashBanner: 'CLAUSE 4B ACTIVATED · SOLO ENDING PREVIEW',
      text: {
        g1: 'WHOA! You actually grabbed it! Congratulations, winner! Enjoy your luxury VIP escape…',
        g2g3: 'Bravo! Clause 4B executed cleanly. Welcome to your private "VIP Exemption Lounge"—climate-controlled and 100% solitary.',
      },
    },
    {
      id: 'bad-2',
      speaker: 'marcus' as const,
      text: {
        g1: 'Wait—it’s just a glass display box with a stack of 500 blank worksheets?!',
        g2g3: 'Exhibit A: "The Lone Wolf Citizen." Zero sunlight, zero Wi-Fi, and 10,000 ungraded reflection forms.',
      },
    },
    {
      id: 'bad-3',
      speaker: 'koma' as const,
      komaMood: 'glitch' as KomaMood,
      text: {
        g1: 'Bad End Preview complete! Good thing this is a rewindable simulation—go back and pick your team!',
        g2g3: 'Joke/Bad End preview logged. Rewinding timeline to the Founders’ Gate so you can choose the True Ending.',
      },
    },
  ] as CutsceneBeat[],
  trueEndBeats: [
    {
      id: 'true-1',
      speaker: 'rina' as const,
      text: {
        g1: 'Contract torn! We reject Clause 4B—all 7 keys turn right NOW!',
        g2g3: 'Clause 4B is void under mutual consent! Inserting all seven Cipher Keys simultaneously!',
      },
    },
    {
      id: 'true-2',
      speaker: 'aisha' as const,
      text: {
        g1: 'Look—Devon, Marcus, Wei Jie—the whole door is opening! Sunlight!',
        g2g3: 'Every identity, every trade-off, every voice—locked in sync! The Master Vault Door is giving way!',
      },
    },
    {
      id: 'true-3',
      speaker: 'koma' as const,
      komaMood: 'defeated' as KomaMood,
      flashBanner: 'ESCAPED · MASTER VAULT BREACHED',
      text: {
        g1: '*Bzzt…* No fair! My monocle cracked! You actually refused the prize and escaped together…',
        g2g3: '*STATIC…* Impossible! My divide-and-rule algorithm failed… You shattered the Golden Pass and walked out as one society…',
      },
    },
    {
      id: 'true-4',
      speaker: 'weijie' as const,
      text: {
        g1: 'We did it! Every lock broken, zero students left behind. Export your ESCAPED badge for Google Classroom!',
        g2g3: 'Mission complete. All seven locks breached and the Vault is open. Claim your ESCAPED verification PNG for Google Classroom!',
      },
      keyRewardLabel: 'ENDING UNLOCKED · ESCAPED',
    },
  ] as CutsceneBeat[],
};

export function resolveCopy(copy: LocalizedCopy | string, difficulty: DifficultyMode): string {
  return typeof copy === 'string' ? copy : copy[difficulty];
}

export function getSpeakerMeta(speaker: SpeakerId): { name: string; role: string; accentHex: string } {
  if (speaker === 'koma') {
    return {
      name: 'KOMA',
      role: 'Cyber-Merlion Warden',
      accentHex: '#ff1e7a',
    };
  }
  const member = CAST_MEMBERS[speaker];
  return {
    name: member.name,
    role: member.archetype,
    accentHex: member.accentHex,
  };
}
