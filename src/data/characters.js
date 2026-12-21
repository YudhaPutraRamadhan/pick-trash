export const CHARACTERS = {
  player: {
    id: 'player',
    displayName: 'Player (Aku)',
    expressions: {
      awkward: './assets/characters/player/player-awkward.png',
      neutral: './assets/characters/player/player-neutral.png',
      sigh: './assets/characters/player/player-sigh.png',
      smile: './assets/characters/player/player-smile.png',
      surprise: './assets/characters/player/player-surprise.png',
      thinking: './assets/characters/player/player-thinking.png',
    },
  },
  raka: {
    id: 'raka',
    displayName: 'Raka',
    expressions: {
      neutral: './assets/characters/raka/raka-neutral.png',
      'normal-smile': './assets/characters/raka/raka-normal-smile.png',
      'smug-smile': './assets/characters/raka/raka-smug-smile.png',
      serious: './assets/characters/raka/raka-serious.png',
      angry: './assets/characters/raka/raka-angry.png',
      hurried: './assets/characters/raka/raka-hurried.png',
    },
  },
  petugas: {
    id: 'petugas',
    displayName: 'Petugas Kebersihan',
    expressions: {
      greeting: './assets/characters/petugas/petugas-greeting.png',
      serious: './assets/characters/petugas/petugas-serious.png',
    },
  },
};

export function getCharacterSprite(characterId, expression) {
  const char = CHARACTERS[characterId];
  if (!char) return null;
  if (expression && char.expressions[expression]) {
    return char.expressions[expression];
  }
  const firstKey = Object.keys(char.expressions)[0];
  return char.expressions[firstKey] || null;
}
