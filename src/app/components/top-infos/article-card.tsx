import { ExternalLink, Share2, Clock } from 'lucide-react';
import { useState } from 'react';
import type { Article } from '../../data/fallback-news';
import { getCategoryBadgeStyle, getCategoryGradient } from './category-utils';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleCardProps {
  article: Article;
  isLarge?: boolean;
  delay?: number;
}

export function ArticleCard({ article, isLarge = false, delay = 0 }: ArticleCardProps) {
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const badgeStyle = getCategoryBadgeStyle(article.categorie);
  const gradient = getCategoryGradient(article.categorie);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(article.source_url);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setShowShare(false);
    }, 2000);
  };

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(article.source_url);
    const text = encodeURIComponent(article.titre);

    const shareUrls: Record<string, string> = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'noopener,noreferrer');
    }
  };

  if (isLarge) {
    return (
      <article
        className="article-card-large col-span-full md:col-span-2 flex flex-col md:flex-row overflow-hidden rounded-[16px] cursor-pointer transition-all duration-300"
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          animationDelay: `${delay}s`
        }}>
        <div className="relative w-full md:w-[45%] h-[200px] md:h-auto shrink-0"
          style={{
            background: gradient
          }}>
          {article.imageUrl && (
            <ImageWithFallback
              src={article.imageUrl}
              alt={article.titre}
              className="w-full h-full object-cover"
            />
          )}

          <div className="absolute top-3 left-3">
            <span className="inline-block px-3 py-1.5 rounded-full text-xs uppercase tracking-wide"
              style={{
                ...badgeStyle,
                fontFamily: 'var(--font-body)',
                fontWeight: 700
              }}>
              {badgeStyle.emoji} {article.categorie}
            </span>
          </div>

          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs"
            style={{
              background: 'rgba(0, 0, 0, 0.6)',
              color: '#ffffff',
              fontFamily: 'var(--font-body)',
              fontWeight: 600
            }}>
            <Clock size={12} className="inline mr-1" />
            {article.temps_lecture}
          </div>
        </div>

        <div className="flex-1 p-6 flex flex-col">
          <div className="flex flex-wrap gap-2 mb-3">
            {article.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="px-2 py-1 rounded text-xs"
                style={{
                  background: `${badgeStyle.color}20`,
                  color: badgeStyle.color,
                  fontFamily: 'var(--font-body)',
                  fontSize: '9px',
                  fontWeight: 600
                }}>
                {tag}
              </span>
            ))}
          </div>

          <h3 className="mb-3"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '18px',
              fontWeight: 600,
              color: '#ffffff',
              lineHeight: '1.4'
            }}>
            {article.titre}
          </h3>

          <p className="mb-4 flex-1"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              color: 'rgba(255, 255, 255, 0.62)',
              lineHeight: '1.6',
              display: '-webkit-box',
              WebkitLineClamp: 4,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
            {article.resume}
          </p>

          <div className="flex items-center justify-between pt-3 border-t border-white/6">
            <div className="flex items-center gap-2 text-xs"
              style={{ fontFamily: 'var(--font-body)', color: 'rgba(255, 255, 255, 0.5)' }}>
              <span>{article.source_nom}</span>
              <span>·</span>
              <span className="text-white/35">{article.date_relative}</span>
            </div>

            <a
              href={article.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full transition-all hover:scale-105"
              style={{
                background: 'transparent',
                border: '1px solid rgba(57, 255, 20, 0.35)',
                color: '#39FF14',
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                fontWeight: 600
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(57, 255, 20, 0.1)';
                e.currentTarget.style.boxShadow = '0 0 12px rgba(57, 255, 20, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.boxShadow = 'none';
              }}>
              Lire <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="article-card rounded-[16px] overflow-hidden cursor-pointer transition-all duration-300"
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
        animationDelay: `${delay}s`
      }}>
      <div className="relative h-[180px]"
        style={{
          background: gradient
        }}>
        {article.imageUrl && (
          <ImageWithFallback
            src={article.imageUrl}
            alt={article.titre}
            className="w-full h-full object-cover"
          />
        )}

        <div className="absolute top-3 left-3">
          <span className="inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wide"
            style={{
              ...badgeStyle,
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '10px'
            }}>
            {badgeStyle.emoji} {article.categorie}
          </span>
        </div>

        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs"
          style={{
            background: 'rgba(0, 0, 0, 0.6)',
            color: '#ffffff',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '11px'
          }}>
          {article.temps_lecture}
        </div>

        <div className="absolute bottom-3 right-3 relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowShare(!showShare);
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
            <Share2 size={14} className="text-white" />
          </button>

          {showShare && (
            <div className="absolute bottom-full right-0 mb-2 p-2 rounded-lg flex flex-col gap-1 animate-scale-in"
              style={{
                background: 'rgba(0, 0, 0, 0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                transformOrigin: 'bottom right',
                minWidth: '140px'
              }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare('whatsapp');
                }}
                className="px-3 py-1.5 text-left text-xs text-white hover:bg-white/10 rounded transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}>
                WhatsApp
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare('facebook');
                }}
                className="px-3 py-1.5 text-left text-xs text-white hover:bg-white/10 rounded transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}>
                Facebook
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopyLink();
                }}
                className="px-3 py-1.5 text-left text-xs hover:bg-white/10 rounded transition-colors"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: copied ? '#39FF14' : '#ffffff'
                }}>
                {copied ? '✓ Copié !' : 'Copier lien'}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="p-[18px]">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {article.tags.slice(0, 2).map((tag, idx) => (
            <span key={idx} className="px-2 py-0.5 rounded text-xs"
              style={{
                background: `${badgeStyle.color}20`,
                color: badgeStyle.color,
                fontFamily: 'var(--font-body)',
                fontSize: '9px',
                fontWeight: 600
              }}>
              {tag}
            </span>
          ))}
        </div>

        <h3 className="mb-2"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '15px',
            fontWeight: 600,
            color: '#ffffff',
            lineHeight: '1.4',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            margin: '8px 0'
          }}>
          {article.titre}
        </h3>

        <p className="mb-3"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.62)',
            lineHeight: '1.6',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
          {article.resume}
        </p>
      </div>

      <div className="px-[18px] py-3 border-t border-white/6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs"
          style={{ fontFamily: 'var(--font-body)', color: 'rgba(255, 255, 255, 0.5)' }}>
          <span className="text-xs">{article.source_nom}</span>
          <span>·</span>
          <span className="text-white/35 text-xs">{article.date_relative}</span>
        </div>

        <a
          href={article.source_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Lire l'article complet sur ${article.source_nom}`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full transition-all hover:scale-105"
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'transparent',
            border: '1px solid rgba(57, 255, 20, 0.35)',
            color: '#39FF14',
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            fontWeight: 600
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(57, 255, 20, 0.1)';
            e.currentTarget.style.boxShadow = '0 0 12px rgba(57, 255, 20, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.boxShadow = 'none';
          }}>
          Lire <ExternalLink size={10} />
        </a>
      </div>

      <style>{`
        .article-card:hover {
          transform: translateY(-4px);
          border-color: rgba(57, 255, 20, 0.25);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
          border-top: 2px solid #39FF14;
        }

        .article-card-large:hover {
          transform: translateY(-4px);
          border-color: rgba(57, 255, 20, 0.25);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        }

        @keyframes scale-in {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-scale-in {
          animation: scale-in 0.15s ease-out forwards;
        }
      `}</style>
    </article>
  );
}
