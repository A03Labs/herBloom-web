/**
 * COPIED from the app: period-tracker/src/content/legal.ts. The app shows the same text, and people agree
 * to it there, so change it in the app first and copy it here. File names below are in the app's repo.
 */
/**
 * The privacy policy and terms, shown in the app at /privacy and /terms, and on the website (website/).
 *
 * Every statement here has to match what the code does. Update it, and LEGAL_UPDATED, whenever
 * services/sharing.ts, services/feedback.ts, lib/share-snapshot.ts, supabase/ or the packages that send data change.
 * A lawyer who knows children's privacy law must review both before release.
 */

/** Fill these in before release. They are shown as they are, so a missing one is easy to spot. */
export const LEGAL_OWNER = 'A03 Labs and Herise Global Initiative';
export const LEGAL_EMAIL = 'heriseglobalinitiative@gmail.com';
export const LEGAL_COUNTRY = 'Nigeria';

export const LEGAL_UPDATED = '1 January 2027';

export type LegalSection = { heading: string; paragraphs?: string[]; bullets?: string[] };
export type LegalDocument = { title: string; summary: string; sections: LegalSection[] };

export const PRIVACY: LegalDocument = {
  title: 'Privacy policy',
  summary:
    'What you log stays on your phone. It only leaves if you choose to share it. We don’t show ads, track you or sell your information.',
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        `Her Bloom is made by ${LEGAL_OWNER}. “We” and “us” on this page means them. You can write to us at ${LEGAL_EMAIL}.`,
        'If you’re under 18, it’s a good idea to read this with a parent, guardian or another adult you trust.',
      ],
    },
    {
      heading: 'What stays on your phone',
      paragraphs: ['Her Bloom saves these on your phone so that it can work. We can’t see them.'],
      bullets: [
        'The name or nickname you type, and your age.',
        'What you log: bleeding, symptoms, pain, mood, feelings, products and notes.',
        'Your settings, your bag list and your flower’s name.',
        'That you agreed to this policy and the terms, and when.',
        'Your PIN, if you turn on app lock. If you unlock with your face or fingerprint, your phone does the checking and Her Bloom never gets a copy.',
      ],
    },
    {
      heading: 'How it’s kept safe',
      bullets: [
        'On iPhone, your log is also locked with a key that stays on that phone.',
        'On Android, your log is kept in Her Bloom’s own private storage.',
        'Her Bloom is set up to stay out of phone backups. That means your log won’t move to a new phone, and we can’t get it back if you lose this one.',
        'Anyone who can unlock your phone could open Her Bloom. App lock adds a PIN.',
      ],
    },
    {
      heading: 'If you share with a guardian',
      paragraphs: [
        'Sharing is off until you invite someone. You tick what they can see, and you can change it at any time. The same ticks apply to everyone you invite. Notes are never shared.',
        'Updates include the name you share with and only the things you ticked. How heavy your bleeding is covers the last 5 weeks. Symptoms, pain, mood, products and signs you might need help cover the last 2 weeks.',
        'Your phone locks each update before it leaves, and only your guardian’s phone has the key. We can’t read it, and neither can the company that runs our server.',
        'An update is deleted from our server once your guardian’s phone has saved it. If nobody collects it, a newer update replaces it or it’s deleted after about 30 days. Your guardian’s phone keeps the latest update.',
      ],
    },
    {
      heading: 'What our server can see',
      paragraphs: ['If you share, or get updates from someone, our server keeps a small amount of information to deliver them:'],
      bullets: [
        'A random ID for your phone. It isn’t your name, email or phone number.',
        'Which random IDs are linked, and when they were linked.',
        'When updates are sent, and whether to send a notification.',
        'A scrambled form of an invite code, which stops working after 7 days, and recent tries at entering a code.',
        'For guardians who turn on notifications, an address for sending them to that phone.',
        'Technical records that online services normally keep, such as internet (IP) address, type of device and time of connection.',
      ],
    },
    {
      heading: 'If you send feedback',
      paragraphs: [
        'When you use “Send feedback”, we get what you typed, whether it’s an idea, a problem or something else, the app version, whether you use iPhone or Android, and the time. We don’t get your name, your log or the random ID used for sharing.',
        'Unlike updates to guardians, we can read these messages. We use them to improve Her Bloom and delete them after about a year. Please leave out names, contact details and anything private. We can’t reply, and because messages aren’t linked to you, “Delete all data” doesn’t remove them.',
        'If you rate or review Her Bloom, that goes to Apple or Google and follows their rules. Reviews are public.',
      ],
    },
    {
      heading: 'If you email us or visit our website',
      paragraphs: [
        'If you email us, we get your email address and whatever you write. We use them to answer you and sort out the problem. You can ask us to delete your messages.',
        'Our website has no ads, cookies or tracking. The company that hosts it may keep ordinary technical records, such as your internet (IP) address.',
      ],
    },
    {
      heading: 'Companies that help us',
      paragraphs: [
        'These are only used for sharing and feedback. They may handle information in countries other than yours.',
      ],
      bullets: [
        'Supabase runs the server that passes on locked updates and stores feedback.',
        'Expo, and then Apple or Google, deliver notifications to guardians. The notification only says there’s a new update in Her Bloom. It never says who it’s about or what’s in it.',
      ],
    },
    {
      heading: 'Things you send yourself',
      paragraphs: [
        'You can send a summary, an invite or a message using another app, such as your messages or email. That app’s own privacy rules then apply, and we can’t get back what you sent. A summary can include period dates, symptoms and pain, but never your notes.',
        'An invite code lets the first person who uses it get your updates, so only send it to someone you trust.',
      ],
    },
    {
      heading: 'What we don’t do',
      bullets: [
        'We don’t show ads.',
        'We don’t sell your information or use it for advertising.',
        'We don’t use tools that track what you do in Her Bloom.',
        'We don’t ask for your email, phone number, location or contacts.',
      ],
    },
    {
      heading: 'Stopping and deleting',
      bullets: [
        'You can change or delete anything you logged, at any time.',
        'To stop sharing with someone, remove them under “Share with a grown-up” in Settings. Her Bloom deletes what it had from you on their phone the next time it opens there with internet. It can’t delete screenshots or things they remember.',
        'Guardians can choose “Stop using Her Bloom as a guardian” to delete the updates on their phone and their sharing records on our server.',
        '“Delete all data” in Settings clears your log, your PIN and your sharing records on our server. If you’re offline, the server part finishes the next time you open Her Bloom with internet.',
        'Use “Delete all data” before you remove the app. Removing the app alone doesn’t tell our server, so your random ID and links would stay there.',
        'Our server company’s own technical records and backups may last a little longer. Updates inside them are still locked.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'Her Bloom is made for young people, so it’s designed to work without collecting what they log. Nobody has to share to use it.',
        'If you’re a parent or guardian and have a question about your child’s information, write to us. We can’t open or send you a child’s log, because we don’t have it.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'Depending on where you live, you may have the right to see, correct, move or delete your information, or to object to how it’s used. You can do most of this in the app. For anything else, write to us.',
        'Sharing is your choice. We use sharing information because you asked us to pass on your updates, and you can take that back at any time by stopping.',
        'Because we only have random IDs, we may not be able to tell which records are yours. You can also complain to the privacy regulator where you live.',
      ],
    },
    {
      heading: 'Changes to this page',
      paragraphs: ['If this policy changes, the new version will be in the app with a new date at the top.'],
    },
  ],
};

export const TERMS: LegalDocument = {
  title: 'Terms of use',
  summary: 'The rules for using Her Bloom, in plain words. You agree to them when you set up Her Bloom.',
  sections: [
    {
      heading: 'About these terms',
      paragraphs: [
        `These terms are between you and ${LEGAL_OWNER}, who make Her Bloom.`,
        'If you’re under 18, or under the age of an adult where you live, read them with a parent or guardian and make sure they’re happy for you to use Her Bloom.',
      ],
    },
    {
      heading: 'Her Bloom isn’t a doctor',
      paragraphs: [
        'Her Bloom helps you keep track of your period and learn about your body. It gives general information. It can’t tell you what’s wrong or replace a doctor or nurse.',
        'If something worries you, tell an adult you trust or a doctor. If you’re in danger or feel very unwell, call your local emergency number. Her Bloom doesn’t contact emergency services, and nobody at Her Bloom sees what you log.',
      ],
    },
    {
      heading: 'Dates are guesses',
      paragraphs: [
        'Her Bloom works out when your next period might start from what you’ve logged. It can be wrong, especially in the first few years.',
        'Never use Her Bloom to prevent a pregnancy, to plan one, or to find out if you’re pregnant.',
      ],
    },
    {
      heading: 'If you share with a guardian',
      bullets: [
        'It’s your choice who to invite and what to tick.',
        'Only send an invite code to someone you know and trust.',
        'You can change what you share, or stop, at any time.',
        'Don’t count on Her Bloom to get help. Updates and notifications can be late or not arrive. If you need someone, tell them yourself.',
      ],
    },
    {
      heading: 'If you’re a guardian',
      bullets: [
        'Only use a code that a young person chose to give you.',
        'Don’t pressure anyone to share, or to share more than they want to.',
        'Keep what you see private, and don’t use it to shame, control or harm anyone.',
        'No update doesn’t mean everything is fine. Her Bloom doesn’t replace talking to your child.',
      ],
    },
    {
      heading: 'Using Her Bloom fairly',
      paragraphs: ['Please don’t:'],
      bullets: [
        'use Her Bloom to hurt, bully or spy on anyone, or to break the law',
        'try to guess invite codes or get into someone else’s information',
        'try to break, overload or get around the security of Her Bloom or its server',
        'copy or sell the app or its content without our permission.',
      ],
    },
    {
      heading: 'Your log',
      paragraphs: [
        'What you log belongs to you. It’s kept on your phone and isn’t backed up, so it’s gone if you lose the phone, remove the app, delete your data or reset a forgotten PIN. We can’t get it back.',
        'The privacy policy explains what happens to your information.',
      ],
    },
    {
      heading: 'Changes to Her Bloom',
      paragraphs: [
        'We may change, pause or stop parts of Her Bloom, including sharing. We may also update these terms. The new version will be in the app with a new date at the top.',
        'You can stop using Her Bloom whenever you like. Use “Delete all data” in Settings first, or “Stop using Her Bloom as a guardian” if you’re a guardian.',
      ],
    },
    {
      heading: 'What we’re responsible for',
      paragraphs: [
        'We try to keep Her Bloom correct and working, but we can’t promise it will always be available or free of mistakes.',
        'As far as the law allows, we’re not responsible for losses caused by relying on a guess, a late or missing update, or a lost log. Nothing here takes away rights the law gives you, or our responsibility where the law says it can’t be limited.',
      ],
    },
    {
      heading: 'The law and contacting us',
      paragraphs: [
        `The law of ${LEGAL_COUNTRY} applies to these terms. You also keep any protections the law gives you where you live.`,
        `Questions? Write to us at ${LEGAL_EMAIL}.`,
      ],
    },
  ],
};

/** The details above that still need filling in. Every page shows a draft banner while there are any. */
export const missingDetails = [LEGAL_OWNER, LEGAL_EMAIL, LEGAL_COUNTRY].filter((v) => v.startsWith('['));
