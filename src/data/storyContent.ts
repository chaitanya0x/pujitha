export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  body: string;
  sceneMood: 'hello' | 'latenight' | 'adventure' | 'forever';
  duduNote: string;
}

export interface LoveNote {
  id: string;
  category: string;
  message: string;
}

export interface BirthdayCoupon {
  id: string;
  title: string;
  detail: string;
  validity: string;
}

export const LOVE_LETTER = {
  greeting: 'Dearest Bubu,',
  dateLine: 'Written on your birthday · From Dudu, always',
  paragraphs: [
    'Happy Birthday to the girl who turns every ordinary Tuesday into my favorite memory. Before you, days just passed by on a calendar—now they feel like tiny chapters I never want to rush through.',
    'Thank you for the soft way you laugh when something catches you off guard, for the warmth you bring into every room, and for letting me be the Dudu to your Bubu through sleepy mornings, silly inside jokes, and late-night talks.',
    'I built this little pastel corner of the internet so you always have a place to open whenever you want a reminder of how deeply loved, admired, and cherished you are—today and on every birthday to come.',
  ],
  closing: 'Forever yours,',
  signature: 'Your Dudu',
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'first-hello',
    number: '01',
    title: 'The First Hello',
    subtitle: 'When two shy bears crossed paths',
    dateLabel: 'Chapter 01 · The Spark',
    body: 'I still remember how easy it felt the very first time we started talking. What began as simple little messages quickly became the part of the day I looked forward to the most.',
    sceneMood: 'hello',
    duduNote: 'Secret: I smiled at my phone for twenty minutes straight.',
  },
  {
    id: 'late-night',
    number: '02',
    title: 'Late Night Talks',
    subtitle: 'Hours that felt like five minutes',
    dateLabel: 'Chapter 02 · Under the Stars',
    body: 'From telling stories about nothing at all to sharing our quietest dreams while the rest of the world was asleep—every midnight conversation made me fall for your heart a little more.',
    sceneMood: 'latenight',
    duduNote: 'Neither of us ever wanted to be the first to say goodnight.',
  },
  {
    id: 'adventures',
    number: '03',
    title: 'Tiny Adventures',
    subtitle: 'Snacks, laughter, and sunny walks',
    dateLabel: 'Chapter 03 · Our Favorite Moments',
    body: 'Whether we are hunting down sweet treats, taking blurry selfies, or just walking side by side doing nothing special—anywhere with you instantly becomes my favorite place to be.',
    sceneMood: 'adventure',
    duduNote: 'You always get the first bite of whatever dessert we share.',
  },
  {
    id: 'forever',
    number: '04',
    title: 'Today & Every Year Ahead',
    subtitle: 'Happy Birthday, my sweetest Bubu',
    dateLabel: 'Chapter 04 · Your Special Day',
    body: 'This year, I wish you gentle mornings, big dreams coming true, endless reasons to smile, and a hundred more cozy memories with me right beside you cheering you on.',
    sceneMood: 'forever',
    duduNote: 'Spoiler alert: I am never letting go of your hand.',
  },
];

export const LOVE_NOTES: LoveNote[] = [
  {
    id: 'note-1',
    category: 'Your Smile',
    message: 'The way your whole face lights up when you talk about something you love is my favorite sight in the world.',
  },
  {
    id: 'note-2',
    category: 'Little Habits',
    message: 'How you get extra cozy and sleepy under warm blankets—like the cutest little Bubu bear in hibernation.',
  },
  {
    id: 'note-3',
    category: 'Kindness',
    message: 'Your gentle heart and the thoughtful way you care about the people around you inspire me every single day.',
  },
  {
    id: 'note-4',
    category: 'Our Laughs',
    message: 'No one else on earth understands our silly inside jokes or makes me laugh until my cheeks hurt the way you do.',
  },
  {
    id: 'note-5',
    category: 'Comfort',
    message: 'Holding your hand feels like taking a deep breath after a long week. You are my calmest, safest place.',
  },
  {
    id: 'note-6',
    category: 'Future',
    message: 'I cannot wait for all the birthdays, trips, sleepy Sundays, and tiny everyday miracles waiting for us ahead.',
  },
];

export const BIRTHDAY_COUPONS: BirthdayCoupon[] = [
  {
    id: 'coupon-kisses',
    title: 'Unlimited Forehead Kisses',
    detail: 'Redeemable anytime, anywhere—especially when you are sleepy or need extra warmth.',
    validity: 'Valid Forever · No Expiry',
  },
  {
    id: 'coupon-movie',
    title: 'Cozy Movie & Cuddle Marathon',
    detail: 'You pick the movies, I bring all your favorite snacks and build the ultimate blanket fort.',
    validity: 'Valid Anytime · Dudu Delivery Included',
  },
  {
    id: 'coupon-snacks',
    title: 'Midnight Dessert & Boba Run',
    detail: 'One spontaneous sweet-treat quest whenever a sudden craving strikes.',
    validity: 'Valid 24/7 · Express Service',
  },
  {
    id: 'coupon-date',
    title: 'Your Dream Birthday Date',
    detail: 'A full day planned around everything you love most—dressed up, slow-paced, and all about you.',
    validity: 'Valid This Birthday Season',
  },
];

export const CHARACTER_QUIPS = {
  bubu: [
    'Yay! Today is my birthday!',
    'Dudu made this whole world for us!',
    'Sending you a squishy bear hug!',
    'Look at the pretty butterflies!',
  ],
  dudu: [
    'Happy Birthday, my sweetest Bubu!',
    'Every star up here is cheering for you.',
    'Psst… tap the heart seal when you are ready!',
    'I brought endless hugs just for you.',
  ],
  bunny: [
    'Hop, hop! Happy Birthday, Bubu!',
    'Make the biggest birthday wish!',
  ],
};
