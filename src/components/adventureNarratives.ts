// Adventure narrative data for each quest type

export interface QuestPhase {
  time: number;
  phase: string;
  narrative: string;
  heartRate: number;
  zone: number;
  distance: number;
  powerUp?: string;
  warning?: boolean;
  special?: string;
}

export const adventureNarratives: Record<string, QuestPhase[]> = {
  'hunt-begins': [
    {
      time: 0,
      phase: 'intro',
      narrative: 'Guardian. The tracks in the mud are fresh. The Damned have stolen the Runestone and are fleeing into the forest.',
      heartRate: 125,
      zone: 2,
      distance: 0,
    },
    {
      time: 10,
      phase: 'hill-climb',
      narrative: 'You are now in full combat with the Beast! Hold Zone 4 for 60 seconds to defeat him!',
      heartRate: 165,
      zone: 4,
      distance: 1.2,
      powerUp: 'Fire Sword Charged',
    },
    {
      time: 25,
      phase: 'recovery',
      narrative: 'Danger! The Beast poisoned you. Hold Zone 1 for 2 minutes while moving to survive!',
      heartRate: 110,
      zone: 1,
      distance: 2.8,
      warning: true,
    },
    {
      time: 35,
      phase: 'spring',
      narrative: 'You found a holy spring! Stop, bow three times, and drink before it runs dry.',
      heartRate: 115,
      zone: 2,
      distance: 4.1,
      special: 'Holy Spring',
    },
    {
      time: 42,
      phase: 'final-sprint',
      narrative: 'A portal is opening! SPRINT through it before it closes, then calm your body!',
      heartRate: 172,
      zone: 5,
      distance: 4.7,
      powerUp: 'Portal Active',
    },
  ],

  'shadow-wyrm': [
    {
      time: 0,
      phase: 'intro',
      narrative: 'The ancient Wyrm stirs in its mountain lair. Smoke rises from the peaks. You must reach the dragon before it takes flight!',
      heartRate: 130,
      zone: 2,
      distance: 0,
    },
    {
      time: 10,
      phase: 'ascent',
      narrative: 'The mountain path grows steep! Push hard up this volcanic slope - the Wyrm senses your approach!',
      heartRate: 168,
      zone: 4,
      distance: 1.4,
      powerUp: 'Dragon Slayer Blade',
    },
    {
      time: 25,
      phase: 'fire-breath',
      narrative: 'FLAMES INCOMING! The Wyrm unleashes its breath! Drop to Zone 1 and stay low to avoid the inferno!',
      heartRate: 108,
      zone: 1,
      distance: 2.9,
      warning: true,
    },
    {
      time: 35,
      phase: 'weak-spot',
      narrative: 'You see the glowing weak spot beneath its scales! Maintain steady Zone 3 as you aim your strike!',
      heartRate: 145,
      zone: 3,
      distance: 4.3,
      special: 'Weak Spot Exposed',
    },
    {
      time: 42,
      phase: 'final-strike',
      narrative: 'NOW! Strike with everything you have! MAXIMUM EFFORT to pierce the dragon&apos;s heart!',
      heartRate: 175,
      zone: 5,
      distance: 4.9,
      powerUp: 'Critical Strike Ready',
    },
  ],

  'lost-temple': [
    {
      time: 0,
      phase: 'intro',
      narrative: 'The ruins appear through the jungle mist. Ancient glyphs glow faintly on weathered stone. Begin your careful approach.',
      heartRate: 120,
      zone: 2,
      distance: 0,
    },
    {
      time: 10,
      phase: 'corridor',
      narrative: 'You enter the main corridor. Pressure plates line the floor! Quick, precise steps in Zone 3 to avoid the traps!',
      heartRate: 150,
      zone: 3,
      distance: 1.3,
      powerUp: 'Ancient Map Fragment',
    },
    {
      time: 25,
      phase: 'meditation',
      narrative: 'A sacred chamber. The spirits demand respect. Lower your energy to Zone 1 and move with reverence.',
      heartRate: 105,
      zone: 1,
      distance: 2.7,
      special: 'Spirit Blessing',
    },
    {
      time: 35,
      phase: 'puzzle',
      narrative: 'The door puzzle activates! Match your rhythm to the ancient pattern - hold steady Zone 2!',
      heartRate: 125,
      zone: 2,
      distance: 4.0,
      special: 'Puzzle Unlocking',
    },
    {
      time: 42,
      phase: 'escape',
      narrative: 'The temple is collapsing! SPRINT to the exit before the ceiling crushes you!',
      heartRate: 170,
      zone: 5,
      distance: 4.6,
      warning: true,
    },
  ],

  'dawn-undead': [
    {
      time: 0,
      phase: 'intro',
      narrative: 'Night falls over the cursed graveyard. The first undead claw their way from the earth. You must survive until dawn.',
      heartRate: 128,
      zone: 2,
      distance: 0,
    },
    {
      time: 10,
      phase: 'first-wave',
      narrative: 'The horde rushes you! Push to Zone 4 - cut through them with fury and steel!',
      heartRate: 166,
      zone: 4,
      distance: 1.3,
      powerUp: 'Blessed Silver Blade',
    },
    {
      time: 25,
      phase: 'necromancer',
      narrative: 'A necromancer chants in the darkness! His curse drains your strength... fight to stay in Zone 1!',
      heartRate: 112,
      zone: 1,
      distance: 2.9,
      warning: true,
    },
    {
      time: 35,
      phase: 'ritual',
      narrative: 'Find the ritual circle! Maintain Zone 3 while you break the seal powering the undead army!',
      heartRate: 148,
      zone: 3,
      distance: 4.2,
      special: 'Ritual Circle Found',
    },
    {
      time: 42,
      phase: 'dawn-sprint',
      narrative: 'The sun breaks the horizon! SPRINT to consecrated ground - the light will finish them!',
      heartRate: 174,
      zone: 5,
      distance: 4.8,
      powerUp: 'Dawn&apos;s Light',
    },
  ],
};

export function getAdventureNarrative(adventureId: string): QuestPhase[] {
  return adventureNarratives[adventureId] || adventureNarratives['hunt-begins'];
}
