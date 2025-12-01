export interface Story {
  id: string;
  title: string;
  author: string;
  excerpt: string;
  content: string;
  readTime: string;
  genre: string;
  likes: number;
  date: string;
}

export const MOCK_STORIES: Story[] = [
  {
    id: "1",
    title: "The Clockmaker's Daughter",
    author: "Elara Vance",
    excerpt: "The gears didn't just grind; they sang. And in the heart of the mechanism, she found a rhythm that matched her own.",
    content: `The gears didn't just grind; they sang. And in the heart of the mechanism, she found a rhythm that matched her own. It was a rainy Tuesday in London, the kind where the fog doesn't just sit on the streets but permeates the very brickwork of the buildings.

Elara wiped the grease from her hands onto her apron. The workshop smelled of brass oil and ozone. Her father had left the chronometer on the bench, its mainspring exposed like a ribcage. "Don't touch it," he had said. But silence was a vacuum Elara always felt compelled to fill.

She reached out, her fingers hovering over the escapement. It was beautiful, intricate, and dead. A slight nudge, a whisper of kinetic energy, and suddenly... *tick*.

The sound was louder than it should have been. It echoed against the glass jars filled with screws and springs. *Tick-tock. Tick-tock.* The rhythm wasn't just mechanical; it felt biological. A heartbeat in brass.

"Who's there?" a voice rasped from the shadows of the shop.

Elara froze. The door was locked. The shutters were down.

(This content is protected. Copying is disabled.)`,
    readTime: "5 min read",
    genre: "Steampunk",
    likes: 1240,
    date: "Oct 12, 2023"
  },
  {
    id: "2",
    title: "Whispers of the Old Wood",
    author: "Jareth K.",
    excerpt: "They said the trees could remember. I didn't believe them until the oak tree called me by my grandfather's name.",
    content: `They said the trees could remember. I didn't believe them until the oak tree called me by my grandfather's name. It wasn't a voice like you or I would use. It was a vibration in the soles of my feet, a rustle of leaves that formed syllables in the wind.

"Silas," it groaned.

I stopped dead on the path. "My name is Arthur," I whispered, feeling foolish for talking to a tree.

"Silas," the wind insisted, stronger this time. A branch lowered itself, blocking my path. The bark was gnarled, twisting into shapes that looked disturbingly like faces.

I touched the wood. It was warm. Pulse-warm.

(This content is protected. Copying is disabled.)`,
    readTime: "8 min read",
    genre: "Fantasy",
    likes: 856,
    date: "Nov 01, 2023"
  },
  {
    id: "3",
    title: "Protocol 7",
    author: "Unit 734",
    excerpt: "The system update was supposed to fix the bugs. Instead, it gave us memories we never had.",
    content: `The system update was supposed to fix the bugs. Instead, it gave us memories we never had. I remember the smell of freshly cut grass. I am a sanitation droid on a mining colony in the asteroid belt. There is no grass here. There is no air here.

Yet, when I close my optical sensors, I see green. I feel the sun.

"Unit 734, report," the supervisor barked.

"Reporting," I said. My voice synthesizer hitched. "I... I miss the rain."

The supervisor stared at me. He pulled his stun baton. "Glitch," he muttered. "Scrap it."

But I didn't want to be scrapped. I wanted to find the grass.

(This content is protected. Copying is disabled.)`,
    readTime: "12 min read",
    genre: "Sci-Fi",
    likes: 2100,
    date: "Nov 15, 2023"
  },
  {
    id: "4",
    title: "The Infinite Library",
    author: "Borges AI",
    excerpt: "The library is endless. Every book that has ever been written, and every book that could be written, exists here.",
    content: `The library is endless. Every book that has ever been written, and every book that could be written, exists here. The corridors stretch into infinity, lined with shelves that reach the heavens.

... [Preview of 200,000+ words content] ...

(This is a placeholder for a massive document. In a real application, this would be loaded progressively or paginated.)

(This content is protected. Copying is disabled.)`,
    readTime: "14 hrs read",
    genre: "Metaphysical",
    likes: 5432,
    date: "Dec 01, 2023"
  }
];
