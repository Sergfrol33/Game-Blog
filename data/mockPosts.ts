
import { BlogPost, Comment } from '../types';

const COMMON_COMMENTS: Comment[] = [
  {
    id: 'c1',
    author: 'FragMaster99',
    text: 'Great write-up! I really hope the hardware lives up to the hype this time.',
    date: '2 hours ago',
    avatarColor: 'bg-orange-500',
    rank: 'Veteran'
  },
  {
    id: 'c2',
    author: 'Lara_C',
    text: 'The art style in that indie game looks incredible. Definitely adding to my wishlist.',
    date: '5 hours ago',
    avatarColor: 'bg-green-500',
    rank: 'Pro'
  }
];

export const MOCK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of VR Gaming: What to Expect in 2025',
    excerpt: 'Virtual Reality is evolving faster than ever. From haptic suits to 8K resolution, here is what is next for gamers.',
    content: `## The VR Revolution
    
The landscape of virtual reality is shifting. As we look toward 2025, several key technologies are converging to create truly immersive experiences that were once the stuff of science fiction.

### 1. Ultra-High Resolution Displays
Next-generation headsets are targeting 8K resolution per eye, effectively eliminating the "screen door effect" that has plagued earlier iterations.

### 2. Full-Body Haptics
No longer limited to just controllers, new suits allow players to feel the impact of virtual environments, from the brush of wind to the recoil of a weapon.

### 3. AI-Driven NPCs
AI models like Gemini are being integrated into game engines, allowing for NPCs that can have dynamic, voice-based conversations with players, making worlds feel truly alive.`,
    category: 'Hardware',
    author: "Alex 'Gamer' Chen",
    date: 'Oct 12, 2024',
    image: 'https://picsum.photos/seed/vr/1200/600',
    tags: ['VR', 'Future', 'Tech'],
    comments: [
      {
        id: '1-1',
        author: 'NeoPlayer',
        text: 'The 8K resolution will be a game changer. My current headset is basically a screen door strapped to my face.',
        date: '1 day ago',
        avatarColor: 'bg-blue-500',
        rank: 'Legend'
      },
      ...COMMON_COMMENTS
    ]
  },
  {
    id: '2',
    title: 'Shadow Realms: The Unexpected Indie Hit of the Year',
    excerpt: 'A deep dive into why this atmospheric platformer is topping the charts and winning hearts.',
    content: `## Why Shadow Realms Matters
    
In a world of AAA sequels, *Shadow Realms* stands out as a testament to pure creative vision. Developed by a team of three, it has somehow managed to capture the industry's attention.

### Atmosphere over Graphics
The game uses a unique charcoal-pencil art style that creates a haunting atmosphere. It's not about polygon counts; it's about mood.

### Tight Mechanics
Every jump feels earned. The precision platforming reminds us of classics like *Celeste* but with a dark, psychological twist.`,
    category: 'Review',
    author: 'Sarah Jenkins',
    date: 'Oct 10, 2024',
    image: 'https://picsum.photos/seed/indie/1200/600',
    tags: ['Indie', 'Review', 'Platformer'],
    comments: [
      {
        id: '2-1',
        author: 'IndieLover',
        text: 'The sound design is actually what hooked me. Those whispers in the shadows are terrifying.',
        date: '3 days ago',
        avatarColor: 'bg-purple-500',
        rank: 'Explorer'
      }
    ]
  },
  {
    id: '3',
    title: 'Steam Deck 2 Rumors: Everything We Know',
    excerpt: 'Leaked specs suggest a massive leap in performance and battery life for the handheld giant.',
    content: `## The Next Handheld King?
    
Rumors are swirling about Valve's next move. While the OLED refresh was welcome, fans are hungry for a true successor.

### Leaked Specs
Sources suggest a custom APU based on AMD's latest architecture, promising a 40% performance uplift.

### Display Upgrades
Expect a 120Hz VRR panel, making those challenging frames much smoother on the go.`,
    category: 'Hardware',
    author: "Mike 'TechGuru' Rossi",
    date: 'Oct 08, 2024',
    image: 'https://picsum.photos/seed/deck/1200/600',
    tags: ['Steam Deck', 'Valve', 'Hardware'],
    comments: [
      {
        id: '3-1',
        author: 'DeckUser',
        text: 'VRR is all I need. Playing Elden Ring on the go is great, but the micro-stuttering on the current Deck can be annoying.',
        date: '1 week ago',
        avatarColor: 'bg-red-500',
        rank: 'Contributor'
      }
    ]
  }
];
