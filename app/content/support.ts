/** Copied from the app's tested support pages (period-tracker/website/pages.ts). Has to match what the app does. */
export const QUESTIONS: { topic: string; items: { q: string; a: string }[] }[] = [
  {
    topic: 'Your log',
    items: [
      {
        q: 'I forgot my PIN',
        a: 'Tap “Forgot PIN?” on the lock screen, then “Reset Her Bloom”. This deletes everything you’ve logged, and you start again. We can’t see or change your PIN.',
      },
      {
        q: 'I have a new phone. Where’s my log?',
        a: 'Your log is only on your old phone. It isn’t in phone backups, so it doesn’t move across, and we don’t have a copy. If you still have the old phone, “Share a summary” in Settings gives you the main dates to keep.',
      },
      {
        q: 'I logged the wrong day',
        a: 'Tap the flower on the Today screen to open the calendar, then tap the day you want to change.',
      },
      {
        q: 'The guess for my next period was wrong',
        a: 'It’s only a guess, and periods can take a few years to settle into a pattern. Logging the first day of each period helps the guesses get closer. Never use the dates to prevent or plan a pregnancy.',
      },
    ],
  },
  {
    topic: 'Reminders',
    items: [
      {
        q: 'How do I change or stop reminders?',
        a: 'Open Settings in Her Bloom and look under Reminders. You can also keep them private, so they never mention periods or feelings.',
      },
      {
        q: 'My reminders don’t arrive',
        a: 'Check that notifications for Her Bloom are allowed in your phone’s own settings, then open Her Bloom once so it can plan the next ones.',
      },
    ],
  },
  {
    topic: 'Sharing with a guardian',
    items: [
      {
        q: 'How do I stop sharing with someone?',
        a: 'Go to Settings, then “Share with a grown-up”, and tap Remove next to their name. What they had from you is deleted from their phone the next time Her Bloom opens there with internet.',
      },
      {
        q: 'The invite code doesn’t work',
        a: 'Each code works once and stops working after 7 days. Making a new code also cancels the last unused one. Ask for a new code and try again.',
      },
      {
        q: 'I’m a guardian and there’s no update',
        a: 'Updates arrive when both phones have opened Her Bloom with internet. You only see what the young person ticked. No update doesn’t mean everything is fine, so ask them how they are.',
      },
      {
        q: 'Can you show me my child’s log?',
        a: 'No. We don’t have it, so we can’t open it or send it to anyone. Your child can choose to share updates with you from Settings.',
      },
    ],
  },
];

/** What is deleted, and when. The times are the ones the app's server uses. */
export const KEPT: [what: string, when: string][] = [
  ['Your log, notes, settings and PIN', 'Only on your phone. “Delete all data” removes them straight away.'],
  [
    'Your random ID, links to guardians or children, invite codes and the address for notifications',
    'Deleted from our server by “Delete all data” or “Stop using Her Bloom as a guardian”. Otherwise kept while sharing is set up. Unused invite codes stop working after 7 days and are then deleted.',
  ],
  [
    'Locked updates waiting for a guardian',
    'Deleted with your sharing records, once the guardian’s phone has saved them, when a newer one replaces them, or after about 30 days.',
  ],
  [
    'Feedback you sent',
    'Deleted after about a year. It isn’t linked to you, so deleting your data in the app doesn’t remove it.',
  ],
  [
    'Our server company’s technical records and backups',
    'May last a little longer than the rest. Updates inside them are still locked, so we can’t read them.',
  ],
];
