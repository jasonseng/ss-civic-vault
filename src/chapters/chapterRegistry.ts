import type { ComponentType } from 'react';
import type { ChapterStoryArc, DifficultyMode } from '../data/storyData';

export interface ChapterModuleProps {
  arc: ChapterStoryArc;
  difficulty: DifficultyMode;
  onComplete: (result: { score: number; maxScore: number; reflection?: string }) => void;
  onExit: () => void;
}

const customChapters = new Map<number, ComponentType<ChapterModuleProps>>();

/**
 * Registers a custom chapter module (Prompts 1–7) to override the built-in
 * playable trial for that chamber inside ChamberRoomShell.
 */
export function registerChapterComponent(
  chapterNum: number,
  component: ComponentType<ChapterModuleProps>,
): void {
  if (Number.isInteger(chapterNum) && chapterNum >= 1 && chapterNum <= 7) {
    customChapters.set(chapterNum, component);
  }
}

export function getRegisteredChapterComponent(
  chapterNum: number,
): ComponentType<ChapterModuleProps> | undefined {
  return customChapters.get(chapterNum);
}
