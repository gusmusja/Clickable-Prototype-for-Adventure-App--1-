export interface Archetype {
  id: string;
  name: string;
  title: string;
  description: string;
  primaryElement: string;
  backstory: {
    title: string;
    paragraphs: string[];
    call_to_action: string;
  };
  abilities: {
    name: string;
    description: string;
  }[];
  stats: {
    power: number;
    endurance: number;
    agility: number;
  };
}

export const archetypes: Record<string, Archetype> = {
  'storm-warden': {
    id: 'storm-warden',
    name: 'Storm Warden',
    title: 'Master of Thunder and Lightning',
    description: 'Harness the raw power of storms. Your speed summons lightning, your endurance commands thunder.',
    primaryElement: 'Lightning',
    backstory: {
      title: 'The Storm Warden',
      paragraphs: [
        'For centuries, the Storm Wardens have protected the realm from the shadows, wielding the primal fury of thunderstorms. Born during the great tempest, you carry lightning in your veins and thunder in your heart.',
        'The ancient order trained you to channel weather itself—your pace controls the winds, your heart rate summons the storm. When darkness threatens, you become the tempest.',
        'Tonight, the realm needs you once more. Dark forces stir in the valleys below, and only a Storm Warden can bring the cleansing fury of the storm.'
      ],
      call_to_action: 'Will you answer the call of thunder?'
    },
    abilities: [
      {
        name: 'Lightning Strike',
        description: 'High-intensity sprints unleash devastating chain lightning'
      },
      {
        name: 'Thunder Clap',
        description: 'Zone 4 efforts create shockwaves that stun enemies'
      },
      {
        name: 'Storm Shield',
        description: 'Recovery phases rebuild your electrical barrier'
      }
    ],
    stats: {
      power: 85,
      endurance: 75,
      agility: 90
    }
  },
  
  'shadow-hunter': {
    id: 'shadow-hunter',
    name: 'Shadow Hunter',
    title: 'Silent Stalker of the Night',
    description: 'Move unseen through darkness. Your stealth is deadly, your patience infinite.',
    primaryElement: 'Shadow',
    backstory: {
      title: 'The Shadow Hunter',
      paragraphs: [
        'Trained in the forgotten arts of the Umbral Order, you move between worlds—one foot in light, one in shadow. Your enemies never see you coming, never hear your approach.',
        'You learned to read the darkness like others read books. Every shadow is a doorway, every whisper a clue. Your controlled pace keeps you invisible; your sprint is the kill.',
        'An ancient evil has taken root in the forgotten woods. Beasts that fear sunlight now hunt at dusk. Only a Shadow Hunter can track them to their lair and end this nightmare.'
      ],
      call_to_action: 'Will you hunt what hunts in the dark?'
    },
    abilities: [
      {
        name: 'Shadow Step',
        description: 'Steady pace grants invisibility and tracking bonuses'
      },
      {
        name: 'Phantom Strike',
        description: 'Burst sprints deliver critical backstab damage'
      },
      {
        name: 'Dark Embrace',
        description: 'Lower heart rates strengthen shadow connection'
      }
    ],
    stats: {
      power: 80,
      endurance: 70,
      agility: 95
    }
  },
  
  'ember-knight': {
    id: 'ember-knight',
    name: 'Ember Knight',
    title: 'Warrior of Eternal Flame',
    description: 'Channel the eternal flame. Your passion ignites, your fury burns all obstacles.',
    primaryElement: 'Fire',
    backstory: {
      title: 'The Ember Knight',
      paragraphs: [
        'Forged in the volcanic forges of Mount Igneous, you bear the eternal flame. Your armor glows with inner fire, your blade burns with righteous fury. You are both warrior and inferno.',
        'The Order of the Ember taught you that fire is life—controlled, it warms and protects; unleashed, it purifies and destroys. Your heartbeat fans the flames, your sprint becomes a wildfire.',
        'The frozen wastes to the north have begun their march south. Ice dragons and frost giants threaten to extinguish all warmth. The realm needs the Ember Knight to bring back the fire.'
      ],
      call_to_action: 'Will you rekindle the eternal flame?'
    },
    abilities: [
      {
        name: 'Inferno Charge',
        description: 'Sustained high effort creates a blazing aura'
      },
      {
        name: 'Phoenix Resurrection',
        description: 'Recovery phases restore health through flame regeneration'
      },
      {
        name: 'Volcanic Eruption',
        description: 'Maximum effort triggers devastating area damage'
      }
    ],
    stats: {
      power: 95,
      endurance: 85,
      agility: 70
    }
  },
  
  'frost-sage': {
    id: 'frost-sage',
    name: 'Frost Sage',
    title: 'Keeper of Ancient Wisdom',
    description: 'Command ice and wisdom. Your patience is absolute, your knowledge infinite.',
    primaryElement: 'Ice',
    backstory: {
      title: 'The Frost Sage',
      paragraphs: [
        'In the crystalline libraries of the Northern Peaks, you studied the ancient art of Glacial Meditation. Ice is not cold—it is patience made manifest, time itself frozen for study and contemplation.',
        'Your training taught balance: the calm of steady progress, the burst of insight. Your controlled breathing freezes time; your sprint shatters illusions like ice breaking underfoot.',
        'Corrupted magic has fractured reality, creating temporal rifts across the land. Only a Frost Sage can navigate these frozen moments and restore the flow of time before chaos consumes everything.'
      ],
      call_to_action: 'Will you restore the balance of time?'
    },
    abilities: [
      {
        name: 'Time Freeze',
        description: 'Steady pace creates zones where time moves slower'
      },
      {
        name: 'Ice Shard Barrage',
        description: 'Controlled bursts launch precise magical projectiles'
      },
      {
        name: 'Glacial Wisdom',
        description: 'Recovery phases reveal hidden paths and secrets'
      }
    ],
    stats: {
      power: 75,
      endurance: 90,
      agility: 80
    }
  }
};

export function getArchetype(id: string): Archetype {
  return archetypes[id] || archetypes['storm-warden'];
}
