import { useEffect, useRef, useState } from 'react';
import type { Article } from '../../data/fallback-news';

interface BreakingTickerProps {
  articles: Article[];
}

export function BreakingTicker({ articles }: BreakingTickerProps) {
  const [isPaused, setIsPaused] = useState(false);
  const tickerRef = useRef<HTMLDivElement>(null);

  const recentArticles = articles.slice(0, 5);
  const tickerText = recentArticles.map(a => a.titre).join(' · ');

  return (
    <div className="w-full h-[38px] bg-[#0F0F0F] border-b border-white/10 flex items-center overflow-hidden">
      <div className="flex items-center gap-3 px-4 border-r border-white/20 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-white uppercase tracking-wide"
            style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700 }}>
            EN DIRECT
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-hidden relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}>
        <div
          ref={tickerRef}
          className="whitespace-nowrap"
          style={{
            animation: isPaused ? 'none' : 'scroll-ticker 40s linear infinite',
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.85)',
            paddingLeft: '100%'
          }}>
          {tickerText} · {tickerText}
        </div>
      </div>

      <style>{`
        @keyframes scroll-ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
