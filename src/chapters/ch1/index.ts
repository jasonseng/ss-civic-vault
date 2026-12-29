import { registerChapterComponent } from '../chapterRegistry';
import { InkManifestoGame } from './InkManifestoGame';

registerChapterComponent(1, InkManifestoGame, {
  selfContainedLifecycle: true,
});

export { InkManifestoGame };
