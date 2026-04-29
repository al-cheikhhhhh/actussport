import { useState, useEffect } from 'react';
import { Navbar } from '../components/navbar';
import { Footer } from '../components/footer';
import { AfricanPattern } from '../components/african-pattern';
import { BreakingTicker } from '../components/top-infos/breaking-ticker';
import { FilterBar } from '../components/top-infos/filter-bar';
import { ArticleUne } from '../components/top-infos/article-une';
import { ArticleCard } from '../components/top-infos/article-card';
import { Sidebar } from '../components/top-infos/sidebar';
import { SkeletonLoader } from '../components/top-infos/skeleton-loader';
import { getFallbackData } from '../data/fallback-news';
import type { Article, NewsData } from '../data/fallback-news';
import { Loader2 } from 'lucide-react';

export function TopInfosPage() {
  const [newsData, setNewsData] = useState<NewsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    loadNews(activeCategory);
  }, [activeCategory]);

  const loadNews = async (categorie: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const data = getFallbackData(categorie);
    setNewsData(data);
    setIsLoading(false);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setSearchQuery('');
  };

  const handleLoadMore = async () => {
    setLoadingMore(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoadingMore(false);
  };

  const getFilteredArticles = () => {
    if (!newsData) return [];

    let filtered = [...newsData.articles];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(article =>
        article.titre.toLowerCase().includes(query) ||
        article.resume.toLowerCase().includes(query) ||
        article.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    if (sortBy === 'categorie') {
      filtered.sort((a, b) => a.categorie.localeCompare(b.categorie));
    } else if (sortBy === 'pertinence') {
      filtered.sort((a, b) => {
        const importanceOrder = { 'une': 0, 'secondary': 1, 'tertiary': 2 };
        return importanceOrder[a.importance] - importanceOrder[b.importance];
      });
    }

    return filtered;
  };

  const filteredArticles = getFilteredArticles();
  const articleUne = filteredArticles.find(a => a.importance === 'une');
  const secondaryArticles = filteredArticles.filter(a => a.importance === 'secondary').slice(0, 3);
  const tertiaryArticles = filteredArticles.filter(a => a.importance === 'tertiary');

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden"
      style={{
        background: '#000000',
        fontFamily: 'var(--font-body)'
      }}>
      <AfricanPattern />

      <Navbar />

      <div className="h-px bg-gradient-to-r from-transparent via-[#39FF14] to-transparent opacity-30"></div>

      {newsData && <BreakingTicker articles={newsData.articles} />}

      <FilterBar
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        articleCount={filteredArticles.length}
      />

      <main className="pt-0 relative z-10" role="main">
        <h1 className="sr-only">Top Infos — Actualités sportives Sénégal Sport 360</h1>

        {isLoading ? (
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
            <SkeletonLoader />
          </div>
        ) : (
          <>
            {articleUne && secondaryArticles.length > 0 && (
              <ArticleUne article={articleUne} secondaryArticles={secondaryArticles} />
            )}

            <section id="toutes-actus" className="max-w-[1400px] mx-auto px-4 md:px-6 py-12">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="uppercase tracking-wide"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '18px',
                    color: '#39FF14',
                    letterSpacing: '1px'
                  }}>
                  TOUTES LES ACTUALITÉS
                </h2>
                <div className="flex-1 h-px bg-white/15"></div>
                <span className="text-xs"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(255, 255, 255, 0.4)'
                  }}>
                  {tertiaryArticles.length} articles
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-8">
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8"
                    style={{
                      gridAutoFlow: 'dense'
                    }}>
                    {tertiaryArticles.map((article, idx) => (
                      <ArticleCard
                        key={article.id}
                        article={article}
                        isLarge={idx === 0}
                        delay={idx * 0.08}
                      />
                    ))}
                  </div>

                  {tertiaryArticles.length >= 6 && (
                    <button
                      onClick={handleLoadMore}
                      disabled={loadingMore}
                      className="w-full py-4 rounded-xl uppercase tracking-wide transition-all hover:scale-[1.01] disabled:opacity-50"
                      style={{
                        background: 'rgba(67, 35, 115, 0.3)',
                        border: '1px solid #432373',
                        color: '#39FF14',
                        fontFamily: 'var(--font-heading)',
                        fontSize: '16px'
                      }}>
                      {loadingMore ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 size={20} className="animate-spin" />
                          Chargement...
                        </span>
                      ) : (
                        'CHARGER PLUS'
                      )}
                    </button>
                  )}
                </div>

                <div className="lg:block hidden">
                  {newsData && <Sidebar tendances={newsData.tendances} />}
                </div>
              </div>

              <div className="lg:hidden mt-12">
                {newsData && <Sidebar tendances={newsData.tendances} />}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .article-card,
        .article-card-large {
          animation: fadeInUp 0.5s ease forwards;
          animation-delay: inherit;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
