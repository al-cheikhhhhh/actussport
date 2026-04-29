export type Category = 'football' | 'lutte' | 'athletisme' | 'jo2026' | 'international' | 'live';

export function getCategoryBadgeStyle(categorie: Category) {
  const styles: Record<Category, { background: string; color: string; emoji: string }> = {
    football: {
      background: 'rgba(57, 255, 20, 0.15)',
      color: '#39FF14',
      emoji: '⚽'
    },
    lutte: {
      background: 'rgba(255, 165, 0, 0.15)',
      color: '#FFA500',
      emoji: '🤼'
    },
    athletisme: {
      background: 'rgba(30, 144, 255, 0.15)',
      color: '#1E90FF',
      emoji: '🏃'
    },
    jo2026: {
      background: 'rgba(255, 215, 0, 0.15)',
      color: '#FFD700',
      emoji: '🏅'
    },
    international: {
      background: 'rgba(255, 100, 100, 0.15)',
      color: '#FF6464',
      emoji: '🌍'
    },
    live: {
      background: 'rgba(255, 51, 51, 0.2)',
      color: '#FF3333',
      emoji: '🔴'
    }
  };

  return styles[categorie] || styles.international;
}

export function getCategoryGradient(categorie: Category): string {
  const gradients: Record<Category, string> = {
    football: 'linear-gradient(135deg, #1a3a1a, #432373)',
    lutte: 'linear-gradient(135deg, #3a2a00, #432373)',
    athletisme: 'linear-gradient(135deg, #00163a, #432373)',
    jo2026: 'linear-gradient(135deg, #2a2000, #432373)',
    international: 'linear-gradient(135deg, #3a0000, #432373)',
    live: 'linear-gradient(135deg, #3a0000, #432373)'
  };

  return gradients[categorie] || gradients.international;
}
