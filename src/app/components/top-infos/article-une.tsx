import { ExternalLink, Clock, Calendar } from 'lucide-react';
import type { Article } from '../../data/fallback-news';
import { getCategoryBadgeStyle, getCategoryGradient } from './category-utils';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleUneProps {
  article: Article;
  secondaryArticles: Article[];
}

export function ArticleUne({ article, secondaryArticles }: ArticleUneProps) {
  const badgeStyle = getCategoryBadgeStyle(article.categorie);
  const gradient = getCategoryGradient(article.categorie);

  return (
    <section id="une" className="my-8 max-w-[1400px] mx-auto px-4 md:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] rounded-[20px] overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
        <div className="relative min-h-[380px] overflow-hidden">
          <div className="absolute inset-0"
            style={{
              background: article.imageUrl ? `url(${article.imageUrl})` : gradient,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}>
            {article.imageUrl && (
              <ImageWithFallback
                src={article.imageUrl}
                alt={article.titre}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)'
            }}>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="uppercase tracking-[0.25em] text-xs"
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'rgba(255, 255, 255, 0.5)'
                }}>
                À LA UNE
              </span>
              <div className="h-px w-10 bg-[#39FF14]"></div>
            </div>

            <div className="mb-3">
              <span className="inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wide"
                style={{
                  ...badgeStyle,
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700
                }}>
                {badgeStyle.emoji} {article.categorie.toUpperCase()}
              </span>
            </div>

            <h1 className="mb-4 leading-tight"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(28px, 5vw, 40px)',
                color: '#ffffff',
                lineHeight: '1.2',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}>
              {article.titre}
            </h1>

            <a
              href={article.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full transition-all hover:scale-105 mb-3"
              style={{
                background: 'transparent',
                border: '1px solid rgba(57, 255, 20, 0.6)',
                color: '#39FF14',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                boxShadow: '0 0 0 rgba(57, 255, 20, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(57, 255, 20, 0.12)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(57, 255, 20, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.boxShadow = '0 0 0 rgba(57, 255, 20, 0.2)';
              }}>
              Lire l'article complet sur {article.source_nom}
              <ExternalLink size={14} />
            </a>

            <div className="flex items-center gap-3 text-xs"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'rgba(255, 255, 255, 0.55)'
              }}>
              <span>{article.source_nom}</span>
              <span>·</span>
              <span>{article.date_relative}</span>
              <span>·</span>
              <span>{article.temps_lecture}</span>
            </div>
          </div>
        </div>

        <div className="bg-[rgba(255,255,255,0.04)] border-l border-white/8">
          <div className="px-5 py-4 border-b border-white/8">
            <span className="uppercase tracking-[0.15em]"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '10px',
                color: 'rgba(255, 255, 255, 0.4)',
                fontWeight: 600
              }}>
              ARTICLES RÉCENTS
            </span>
          </div>

          <div>
            {secondaryArticles.map((secArticle, idx) => {
              const secBadgeStyle = getCategoryBadgeStyle(secArticle.categorie);
              return (
                <div
                  key={secArticle.id}
                  className="flex gap-3 p-4 border-b border-white/6 cursor-pointer transition-all hover:bg-white/[0.04]">
                  <div className="w-[72px] h-[56px] rounded-lg overflow-hidden shrink-0"
                    style={{
                      background: getCategoryGradient(secArticle.categorie)
                    }}>
                    {secArticle.imageUrl && (
                      <ImageWithFallback
                        src={secArticle.imageUrl}
                        alt={secArticle.titre}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex flex-col gap-1 flex-1">
                    <span className="px-2 py-0.5 rounded text-xs self-start"
                      style={{
                        ...secBadgeStyle,
                        fontSize: '9px',
                        fontWeight: 700
                      }}>
                      {secBadgeStyle.emoji}
                    </span>

                    <h3 className="leading-tight"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '13px',
                        fontWeight: 500,
                        color: '#ffffff',
                        lineHeight: '1.35',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                      {secArticle.titre}
                    </h3>

                    <div className="flex items-center gap-2 text-xs"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: 'rgba(255, 255, 255, 0.4)'
                      }}>
                      <span className="text-[10px]">{secArticle.source_nom}</span>
                      <span>·</span>
                      <span className="text-[10px]">{secArticle.date_relative}</span>
                      <a
                        href={secArticle.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto text-[#39FF14] hover:underline"
                        onClick={(e) => e.stopPropagation()}>
                        ↗
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => document.getElementById('toutes-actus')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full py-3 text-center transition-all hover:bg-white/[0.06]"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              fontWeight: 600,
              color: '#39FF14'
            }}>
            Voir toutes les actualités ↓
          </button>
        </div>
      </div>
    </section>
  );
}
