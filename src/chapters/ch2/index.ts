import { registerChapterComponent } from '../chapterRegistry';
import { SwitchboardRepublicGame } from './SwitchboardRepublicGame';

registerChapterComponent(2, SwitchboardRepublicGame, {
  selfContainedLifecycle: true,
});

export { SwitchboardRepublicGame };
