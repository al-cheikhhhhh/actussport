import { Search } from 'lucide-react';

interface FilterBarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  articleCount: number;
}

export function FilterBar({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  articleCount
}: FilterBarProps) {
  const categories = [
    { id: 'tous', label: 'Tous', emoji: '' },
    { id: 'football', label: 'Football', emoji: '⚽' },
    { id: 'lutte', label: 'Lutte', emoji: '🤼' },
    { id: 'athletisme', label: 'Athlétisme', emoji: '🏃' },
    { id: 'jo2026', label: 'JO Dakar 2026', emoji: '🏅' },
    { id: 'international', label: 'International', emoji: '🌍' },
    { id: 'live', label: 'Live', emoji: '🔴' }
  ];

  return (
    <div className="sticky top-[68px] z-[900] border-b border-white/8"
      style={{
        background: 'rgba(10, 10, 10, 0.95)',
        backdropFilter: 'blur(12px)'
      }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-3">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className="shrink-0 px-4 py-1.5 rounded-full transition-all duration-200"
                style={{
                  background: activeCategory === cat.id ? '#39FF14' : 'rgba(255, 255, 255, 0.07)',
                  border: activeCategory === cat.id ? 'none' : '1px solid rgba(255, 255, 255, 0.15)',
                  color: activeCategory === cat.id ? '#000000' : 'rgba(255, 255, 255, 0.75)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  fontWeight: activeCategory === cat.id ? 700 : 500
                }}>
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[220px] max-w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
              <input
                type="text"
                placeholder="🔍 Rechercher..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full outline-none transition-all"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#ffffff',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px'
                }}
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="px-4 py-2 rounded-full outline-none cursor-pointer"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                fontFamily: 'var(--font-body)',
                fontSize: '13px'
              }}>
              <option value="date">Date récente</option>
              <option value="pertinence">Pertinence</option>
              <option value="categorie">Catégorie</option>
            </select>

            <span className="text-white/50 text-xs ml-auto"
              style={{ fontFamily: 'var(--font-body)' }}>
              {articleCount} article{articleCount > 1 ? 's' : ''} trouvé{articleCount > 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
