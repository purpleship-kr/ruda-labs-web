import type { GameCopy, NoticeCopy } from './studioData';

/* English copy for studioData.ts, keyed by the same game and notice ids.
   Titles of games come from `enTitle` there; versions, dates, images and
   links are shared. Add an entry here whenever one is added there: the build
   fails on a missing id (see studioContent.ts). */

export const STUDIO_COPY_EN = {
  lead: 'An indie game studio making small worlds that stay with you',
  description:
    'RudaLabs makes indie games that come alive at your fingertips, from warm-hearted town sims to deep martial arts management strategy.',
};

export const GAME_COPY_EN: Record<string, GameCopy> = {
  'capybara-crush': {
    subtitle: 'A yuzu-scented physics puzzle drop',
    genre: 'Cozy Physics Puzzle',
    description:
      'Drop one and it bounces, rolls along, and pops when it meets its match! A relaxing puzzle about merging capybaras and fruit. Every time a fruit you thought had missed rolls over and sets off a chain combo, the hot spring gains another yuzu or ornament.',
    highlights: [
      'A satisfying feel: bouncy, squishy, then pop, they merge',
      'Chain combos born from a planned move and a stroke of luck',
      'Weekly challenges and a global leaderboard that call for “just one more round”',
      'A light, squishy round on mobile whenever you like',
    ],
  },
  'capybara-snackbar': {
    subtitle: 'A late-night snack bar bustling with animal guests',
    genre: 'Cozy Tycoon',
    description:
      'When the lights come on at the little wooden food stall, hungry animal guests gather one by one: the guest whose eyes go wide at the first bite, the regular who stays long after the plate is empty. Combine recipes, fall into step with your laid-back capybara chefs, and grow the best snack bar in town.',
    highlights: [
      'Over 30 handmade snacks, and recipe combinations to match every guest’s taste',
      'Quirky reactions and regulars’ stories that change with the time of day',
      'Earnings your chefs keep stacking up while you are away',
      'Cloud saves that let you pick up your business anywhere',
    ],
  },
  'murim-manager': {
    subtitle: 'A martial arts sim of running a sect and raising disciples',
    genre: 'Strategy / Sect Sim',
    description:
      'All that is left is a weathered signboard and a handful of disciples. Become the master of a fallen minor sect, scout talent, pass on your martial arts, and make your name known across the martial world again. In a duel, whoever reads the opponent’s next move wins. Press the attack now, or save your inner energy and wait a turn: the call is yours.',
    highlights: [
      'Turn-based duels of wits: read affinities, inner energy and techniques, then strike where it is least expected',
      'Sect management on a tight budget: training or buildings, which comes first?',
      'The reward of watching a clumsy disciple grow into a pillar of the sect',
      'A martial world that shifts every season, and fateful encounters that arrive unannounced',
    ],
  },
  'paris-hotel': {
    subtitle: 'Paris at dusk, and the secrets of suspicious guests',
    genre: 'Cozy Mystery Sim',
    description:
      'As dusk falls, suspicious guests check in to a small hotel in Paris. Be a kind manager by day and a curious detective by night. A remark that differs from yesterday’s, or a belonging that does not match the luggage, becomes the key to last night’s strange incident.',
    highlights: [
      'A deduction board that links contradictions and clues into an “aha!”',
      'Guests who each hide a secret behind a friendly smile',
      'Rooms to decorate your way while you catch your breath between cases',
      'Branching endings that depend on whom you trusted',
    ],
  },
  'capybara-town': {
    subtitle: 'A little town you decorate together with capybaras',
    genre: 'Town Builder',
    description:
      'Place a house, plant a tree, and watch for a while. The capybara residents start their day, unhurried, along the paths you laid out. With no right answers and no rush, it is a town-building game about decorating as you please and watching the residents’ quirky daily lives.',
    highlights: [
      'Free-form town decorating, charming down to the alley behind the houses',
      'Residents’ days that change with the weather and the seasons',
      'A one-of-a-kind capybara made by choosing its outfit and expression',
    ],
  },
  'hedgehog-town': {
    subtitle: 'The story of a hedgehog mail carrier’s forest village',
    genre: 'Cozy Exploration',
    description:
      'A hedgehog mail carrier sets off down the forest path with a bag full of letters. Knock on a door and a small favor follows the warm hello; the side path you took for a shortcut hides collectibles. A forest adventure where the detours are more fun than the deliveries.',
    highlights: [
      'A hand-drawn forest village full of things you will want to poke at',
      'Neighbors’ small favors and stories that begin with a single letter',
      'A collection book that fills up the more side paths you explore',
      'Festival minigames that set the whole village buzzing',
    ],
  },
  'jemmotta-tower': {
    subtitle: 'A 3D tower-jumping action game up a mossy stone tower above the sunset clouds',
    genre: '3D Tower Platformer',
    description:
      'An adventurer in a red cape climbs an ancient stone tower rising above the sunset clouds. Leap past rotating sweepers, collapsing bridges and updrafts on your way to the summit. Race side by side with the ghost of your best run and keep the combo going without a single mistake in this 3D tower-climbing action game.',
    highlights: [
      'Three themes (Sunset Stone Tower, Starlit Aurora Spire, Golden Storm Ruins) plus an endless sky tower',
      'A ghost racer of your best run, no-fall flow combos, and shortcuts for experts',
      'A smart 3/4 auto camera built for spiral towers, with a landing guide ring for mid-air jumps',
      'Cape, hat and jump trail customization, plus daily challenge missions',
    ],
  },
};

export const NOTICE_COPY_EN: Record<string, NoticeCopy> = {
  'release-jemmotta-200': {
    title: 'Skyward Tower v2.0.0 — A full 3D sunset tower renewal!',
    summary:
      'The 2D prototype has been completely reborn as a full 3D tower in the sunset sky. Three themed towers, an endless sky tower, the ghost racer and the smart 3/4 camera are all waiting for you now.',
    details: [
      '[New] Added three themed towers (Sunset Stone Tower, Starlit Aurora Spire, Golden Storm Ruins) and the Endless sky tower.',
      '[New] Added a ghost racer of your best run, no-fall flow combos, expert shortcuts, and a shop for capes and jump trails.',
      '[Improved] Added a 3/4 auto-follow camera tuned for spiral towers, a landing guide ring for mid-air jumps, and six-level wind physics balancing.',
      '[Optimized] Zero-hitch WebGL batched rendering and the upgrade to Godot 4.8 keep play at a smooth 60fps on both web and mobile.',
    ],
  },
  'notice-studio-open': {
    title: 'The official RudaLabs website and patch notes hub is open',
    summary:
      'The official studio hub is now open: one place for news on every RudaLabs release and every project in development.',
    details: [
      'See the latest versions of the released games (Capybara Crush, Capybara Snack Bar) and the titles in development at a glance.',
      'From now on, all major announcements, regular patch notes and developer notes (devlogs) will be published on this Quest Board.',
      'For bug reports and partnership inquiries, please use the email address in the contact section below.',
    ],
  },
  'patch-capybara-crush-124': {
    title: 'Capybara Crush v1.2.4 — Sharper drops, more satisfying pops!',
    summary:
      'To spare you the “but I put it right there!” moments, we tuned touch drops on mobile and made chained combos feel smoother.',
    details: [
      '[Improved] Tuned touch detection on mobile so the fruit drops exactly where your fingertip aims. Go ahead and trust that shot into a narrow gap.',
      '[Improved] Reduced the stutter when many fruits merge in a row. Enjoy the pop, pop, pop rhythm of a chain combo without a hitch.',
      '[Fixed] Fixed the next-fruit preview overlapping on some screen sizes. Now you can plan your next move at ease.',
      '[Stability] Your high score now stays safely on your device even when the connection drops. That personal best you set on the subway is safe.',
    ],
  },
  'patch-murim-085': {
    title: 'Murim Manager v0.8.5-beta — Duels that read one move ahead, and secret requests from the alliances',
    summary:
      'No more winning duels just by sending out your strongest disciple! Reading your opponent matters more now, and the orthodox and unorthodox factions have sent 12 new requests.',
    details: [
      '[Balance] Raised the affinity multiplier between external arts, internal arts and lightness skill from 1.25x to 1.35x. Even an outmatched disciple can turn the tables by reading the opponent well.',
      '[New] At sect master level 5, 12 requests from the orthodox and unorthodox alliances unlock. Follow your principles or take the profit: the sect master’s dilemma deepens.',
      '[UI] The disciple info panel now shows the synergy of the equipped inner arts at a glance. Check your secret combination one last time right before a duel.',
    ],
  },
  'devlog-paris-hotel': {
    title: 'Paris Hotel Devlog #3 — Suspicious guests check in at dusk',
    summary:
      'In a hotel where everyone is a little suspicious, where does the fun of spotting the real clue come from? Here is the thinking behind the deduction board and the Parisian dusk.',
    details: [
      '“It’s my first time in Paris.” What if an old Paris metro ticket turns up in the bag of the guest who said so? Small mismatches like this are exactly the moments we want to create.',
      'In the deduction board prototype we just finished, you place a guest’s belongings and conversations side by side and look for contradictions. Rather than handing over the answer, we thought first about the fun of scattered clues connecting until you say “aha!” on your own.',
      'Paris outside the window changes its mood with the hour, too. When a cozy sunset settles and the windows light up one by one, even a guest who seemed ordinary by day starts to look a little suspicious.',
      'A night when you cannot sleep out of curiosity rather than fear. We are polishing it into a mystery you would want to solve with a warm cup of tea at your side.',
    ],
  },
  'patch-snackbar-110': {
    title: 'Capybara Snack Bar v1.1.0 — Piping-hot winter snacks are served!',
    summary:
      'The snack bar gets even busier when the cold wind blows. We prepared a winter menu, with yuzu tea and roasted sweet potatoes, and new stories from the regulars.',
    details: [
      '[New] Five winter-only items join the menu, including yuzu tea, roasted sweet potatoes and bungeoppang (fish-shaped pastries). Warm your frozen guests all the way through.',
      '[New] Added events for regulars. Keep serving their usual snack and you may hear a story you never knew.',
      '[Improved] Capybara chefs who used to block each other in the narrow kitchen now step aside for one another. The laid-back faces are the same; the serving is much smoother.',
    ],
  },
};
