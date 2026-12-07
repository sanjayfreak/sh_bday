import { DEFAULT_MEMORIES } from '../utils/defaultMemories';

/**
 * Edit this file directly before building/hosting to permanently customize
 * the birthday surprise you send to her.
 *
 * Tip: To add your own photos permanently for her to see on any device:
 *   1. Put your photos inside `public/photos/` (e.g., `public/photos/1.jpg`)
 *   2. Update `memories` below with `{ image: '/photos/1.jpg', caption: '...', date: '...', rotation: -3 }`
 *
 * You can also open `?edit=true` in your browser to preview edits live.
 */
export const BIRTHDAY_CONFIG = {
  herName: 'Shru',

  balloonMessages: [
    'You deserve all the happiness in the world.',
    'Keep smiling because your smile is special.',
    'May all your dreams come true.',
    'Never forget how precious you are.',
    'Today is all about you!',
    'Every moment with you feels like pure magic.',
  ],

  memories: DEFAULT_MEMORIES,

  letterBody: `On your special day, I just want you to know how special you are. I hope this new year of your life brings you endless happiness, beautiful memories, success, and everything your heart wishes for.

Keep smiling, keep shining, and never stop being the wonderful person you are.

Happy Birthday! ❤️`,

  // Optional: put an MP3 inside `public/music.mp3` and set customAudioUrl: '/music.mp3'
  customAudioUrl:  '/music/so.mp3',
};
