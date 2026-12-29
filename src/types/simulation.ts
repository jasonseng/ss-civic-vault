export type DifficultyModeUpper = 'G1' | 'G2G3';

export interface ManifestoArtifactItem {
  id: string;
  badge: string;
  text: string;
}

export interface StudentSubmissionData {
  chapterNum: number;
  shortTitle: string;
  chapterTitle: string;
  difficultyMode: DifficultyModeUpper;
  scoreSummary: string;
  keyLabel?: string;
  endingBadge?: string | null;
  artifactHeading?: string;
  artifactItems?: ManifestoArtifactItem[];
  reflectionPrompt: string;
  defaultReflection?: string;
}

export function toUpperDifficulty(mode: 'g1' | 'g2g3' | 'G1' | 'G2G3'): DifficultyModeUpper {
  return mode === 'g1' || mode === 'G1' ? 'G1' : 'G2G3';
}

export function toLowerDifficulty(mode: 'g1' | 'g2g3' | 'G1' | 'G2G3'): 'g1' | 'g2g3' {
  return mode === 'g1' || mode === 'G1' ? 'g1' : 'g2g3';
}

function sanitizeSegment(raw: string, fallback: string): string {
  const cleaned = raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || fallback;
}

/**
 * Formats the PNG filename required for Google Classroom uploads:
 * `{CLASS}_{SANITISED_NAME}_Ch{chapterNum}_{shortTitle}.png`
 */
export function formatSubmissionFilename(
  studentClass: string,
  studentName: string,
  chapterNum: number,
  shortTitle: string,
): string {
  const cls = sanitizeSegment(studentClass, 'CLASS');
  const name = sanitizeSegment(studentName, 'STUDENT');
  const title = shortTitle.replace(/[^A-Za-z0-9]+/g, '') || 'Chapter';
  return `${cls}_${name}_Ch${chapterNum}_${title}.png`;
}
