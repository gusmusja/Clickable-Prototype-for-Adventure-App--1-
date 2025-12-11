export interface ArchetypeQuest {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  icon: string;
  gradient: string;
}

export const archetypeQuests: Record<string, ArchetypeQuest[]> = {
  'storm-warden': [
    {
      id: 'lightning-chase',
      title: 'Lightning Chase',
      subtitle: 'Storm Warden Quest',
      duration: '30-45 min',
      difficulty: 'Medium',
      description: 'Thunder calls. Chase the storm across the highlands and harness the lightning to power the realm\'s protective barriers.',
      icon: 'Zap',
      gradient: 'from-indigo-600 to-purple-600'
    },
    {
      id: 'tempest-ritual',
      title: 'The Tempest Ritual',
      subtitle: 'Storm Warden Quest',
      duration: '45-60 min',
      difficulty: 'Hard',
      description: 'The ancient storm spirits demand tribute. Sprint through thunder and rain to complete the ritual before the eye of the storm closes.',
      icon: 'CloudRain',
      gradient: 'from-violet-600 to-purple-700'
    },
    {
      id: 'thunder-trial',
      title: 'Thunder Trial',
      subtitle: 'Storm Warden Quest',
      duration: '20-30 min',
      difficulty: 'Easy',
      description: 'Prove your worth to the Storm Council. A simple trial of speed and endurance through light rainfall.',
      icon: 'Sparkles',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      id: 'monsoon-menace',
      title: 'Monsoon Menace',
      subtitle: 'Storm Warden Quest',
      duration: '40-55 min',
      difficulty: 'Hard',
      description: 'A corrupted weather elemental threatens to flood the valley. Race against time to dispel it with lightning strikes.',
      icon: 'Flame',
      gradient: 'from-purple-600 to-pink-600'
    }
  ],

  'shadow-hunter': [
    {
      id: 'midnight-stalker',
      title: 'Midnight Stalker',
      subtitle: 'Shadow Hunter Quest',
      duration: '35-50 min',
      difficulty: 'Medium',
      description: 'A creature from the void haunts the forest. Track it through the shadows and strike when it least expects.',
      icon: 'Moon',
      gradient: 'from-slate-700 to-violet-700'
    },
    {
      id: 'umbral-contract',
      title: 'The Umbral Contract',
      subtitle: 'Shadow Hunter Quest',
      duration: '50-65 min',
      difficulty: 'Hard',
      description: 'The Shadow Guild needs you to retrieve a stolen artifact. Navigate through enemy territory unseen and unleash fury when discovered.',
      icon: 'Sword',
      gradient: 'from-gray-800 to-purple-800'
    },
    {
      id: 'twilight-pursuit',
      title: 'Twilight Pursuit',
      subtitle: 'Shadow Hunter Quest',
      duration: '25-35 min',
      difficulty: 'Easy',
      description: 'Practice your stealth. Follow a target through the city streets at dusk without being detected.',
      icon: 'Eye',
      gradient: 'from-indigo-700 to-slate-700'
    },
    {
      id: 'nightmare-hunt',
      title: 'Nightmare Hunt',
      subtitle: 'Shadow Hunter Quest',
      duration: '40-55 min',
      difficulty: 'Hard',
      description: 'Dream demons plague the town. Enter the shadow realm and hunt them down before they consume innocent souls.',
      icon: 'Ghost',
      gradient: 'from-purple-800 to-black'
    }
  ],

  'ember-knight': [
    {
      id: 'inferno-march',
      title: 'Inferno March',
      subtitle: 'Ember Knight Quest',
      duration: '30-45 min',
      difficulty: 'Medium',
      description: 'Lead the fire legion through enemy lines. Your burning passion will inspire allies and incinerate foes.',
      icon: 'Flame',
      gradient: 'from-orange-600 to-red-600'
    },
    {
      id: 'volcanic-awakening',
      title: 'Volcanic Awakening',
      subtitle: 'Ember Knight Quest',
      duration: '50-65 min',
      difficulty: 'Hard',
      description: 'The ancient volcano stirs. Climb to the summit and channel its power before it erupts and destroys everything.',
      icon: 'Mountain',
      gradient: 'from-red-700 to-orange-800'
    },
    {
      id: 'flame-initiation',
      title: 'Flame Initiation',
      subtitle: 'Ember Knight Quest',
      duration: '20-30 min',
      difficulty: 'Easy',
      description: 'Prove you can control your inner fire. A basic training run to test your endurance and passion.',
      icon: 'Sparkles',
      gradient: 'from-yellow-600 to-orange-600'
    },
    {
      id: 'phoenix-resurrection',
      title: 'Phoenix Resurrection',
      subtitle: 'Ember Knight Quest',
      duration: '45-60 min',
      difficulty: 'Hard',
      description: 'The legendary phoenix has fallen. Run through the burning wastes to collect its scattered embers and bring it back to life.',
      icon: 'Bird',
      gradient: 'from-amber-600 to-red-700'
    }
  ],

  'frost-sage': [
    {
      id: 'glacier-meditation',
      title: 'Glacier Meditation',
      subtitle: 'Frost Sage Quest',
      duration: '35-50 min',
      difficulty: 'Medium',
      description: 'Journey to the eternal ice fields. Find balance between stillness and movement to unlock ancient wisdom.',
      icon: 'Snowflake',
      gradient: 'from-cyan-600 to-blue-600'
    },
    {
      id: 'temporal-rift',
      title: 'The Temporal Rift',
      subtitle: 'Frost Sage Quest',
      duration: '55-70 min',
      difficulty: 'Hard',
      description: 'Time itself fractures at the North Peak. Use your frost magic to freeze the rift and restore the timeline.',
      icon: 'Clock',
      gradient: 'from-blue-700 to-indigo-800'
    },
    {
      id: 'ice-trial',
      title: 'Ice Trial',
      subtitle: 'Frost Sage Quest',
      duration: '25-35 min',
      difficulty: 'Easy',
      description: 'Master the basics of frost magic. A gentle run to practice controlling your breathing and pace.',
      icon: 'Sparkles',
      gradient: 'from-sky-600 to-cyan-600'
    },
    {
      id: 'frozen-library',
      title: 'The Frozen Library',
      subtitle: 'Frost Sage Quest',
      duration: '40-55 min',
      difficulty: 'Hard',
      description: 'Ancient knowledge lies buried in ice. Race through blizzards and solve mystical puzzles to reach the forbidden texts.',
      icon: 'Book',
      gradient: 'from-blue-800 to-purple-700'
    }
  ]
};

export function getArchetypeQuests(archetypeId: string): ArchetypeQuest[] {
  return archetypeQuests[archetypeId] || archetypeQuests['storm-warden'];
}
