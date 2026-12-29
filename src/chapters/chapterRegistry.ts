import type { ComponentType } from 'react';
import type { ChapterStoryArc, DifficultyMode } from '../data/storyData';
import type { DifficultyModeUpper, StudentSubmissionData } from '../types/simulation';

export interface ChapterModuleProps {
  arc: ChapterStoryArc;
  difficulty: DifficultyMode;
  difficultyMode?: DifficultyModeUpper;
  onComplete: (result: { score: number; maxScore: number; reflection?: string }) => void;
  onSubmitData?: (submission: StudentSubmissionData) => void;
  onExit: () => void;
}

export interface RegisteredChapterEntry {
  component: ComponentType<ChapterModuleProps>;
  /** When true, the chapter manages its own intro cutscene, unlockVaultKey call, cliffhanger, and exporter handoff. */
  selfContainedLifecycle?: boolean;
}

const customChapters = new Map<number, RegisteredChapterEntry>();

/**
 * Registers a custom chapter module (Prompts 1–7) to override the built-in
 * playable trial for that chamber inside ChamberRoomShell.
 */
export function registerChapterComponent(
  chapterNum: number,
  component: ComponentType<ChapterModuleProps>,
  options?: { selfContainedLifecycle?: boolean },
): void {
  if (Number.isInteger(chapterNum) && chapterNum >= 1 && chapterNum <= 7) {
    customChapters.set(chapterNum, {
      component,
      selfContainedLifecycle: Boolean(options?.selfContainedLifecycle),
    });
  }
}

export function getRegisteredChapterComponent(
  chapterNum: number,
): ComponentType<ChapterModuleProps> | undefined {
  return customChapters.get(chapterNum)?.component;
}

export function getRegisteredChapterEntry(
  chapterNum: number,
): RegisteredChapterEntry | undefined {
  return customChapters.get(chapterNum);
}
