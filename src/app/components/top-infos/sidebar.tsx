import { useState } from 'react';
import type { Tendance } from '../../data/fallback-news';
import { ExternalLink } from 'lucide-react';

interface SidebarProps {
  tendances: Tendance[];
}

export function Sidebar({ tendances }: SidebarProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const sources = [
    { name: 'Olympics.com', url: 'https://olympics.com' },
    { name: 'FIFA.com', url: 'https://fifa.com' },
    { name: 'World Athletics', url: 'https://worldathletics.org' },
    { name: 'L\'Équipe', url: 'https://lequipe.fr' },
    { name: 'BBC Sport', url: 'https://bbc.com/sport' },
    { name: 'RFI Sport', url: 'https://rfi.fr/sport' },
    { name: 'Seneweb', url: 'https://seneweb.com' },
    { name: '24heures.sn', url: 'https://24heures.sn' }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <aside className="sticky top-[140px] space-y-6">
      <div className="rounded-[16px] p-5 overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
        <div className="flex items-center gap-3 mb-4">
          <h3 className="uppercase tracking-wide"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '14px',
              color: '#39FF14',
              letterSpacing: '1px'
            }}>
            EN TENDANCE
          </h3>
          <div className="flex-1 h-px bg-gradient-to-r from-[#39FF14] to-transparent"></div>
        </div>

        <div className="space-y-0">
          {tendances.map((trend, idx) => (
            <div
              key={idx}
              className="flex gap-3 py-3 border-b border-white/6 last:border-0 cursor-pointer transition-all hover:border-l-2 hover:border-l-[#39FF14] hover:pl-2">
              <div className="shrink-0 min-w-[28px]"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '32px',
                  color: '#432373',
                  lineHeight: '1'
                }}>
                {trend.rang}
              </div>

              <div className="flex-1">
                <p className="mb-1"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#ffffff',
                    lineHeight: '1.4',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                  {trend.sujet}
                </p>

                <div className="flex items-center gap-2 text-xs"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(255, 255, 255, 0.4)'
                  }}>
                  <span className="text-[11px]">{trend.categorie}</span>
                  <span>·</span>
                  <span className="text-[11px]">{trend.vues} vues</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[16px] p-5"
        style={{
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
        <div className="flex items-center gap-3 mb-4">
          <h3 className="uppercase tracking-wide"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '14px',
              color: '#ffffff',
              letterSpacing: '1px'
            }}>
            NOS SOURCES
          </h3>
          <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent"></div>
        </div>

        <div className="space-y-2">
          {sources.map((source, idx) => (
            <a
              key={idx}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded-lg transition-all hover:bg-white/5 group">
              <span className="text-sm group-hover:text-[#39FF14] transition-colors"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'rgba(255, 255, 255, 0.7)'
                }}>
                {source.name}
              </span>
              <ExternalLink
                size={14}
                className="text-white/30 group-hover:text-[#39FF14] transition-colors"
              />
            </a>
          ))}
        </div>
      </div>

      <div className="rounded-[16px] p-5"
        style={{
          background: 'rgba(67, 35, 115, 0.15)',
          border: '1px solid rgba(67, 35, 115, 0.3)',
          backdropFilter: 'blur(10px)'
        }}>
        <h3 className="mb-2"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '18px',
            color: '#ffffff',
            letterSpacing: '0.5px'
          }}>
          NE MANQUEZ RIEN
        </h3>

        <p className="mb-4 text-sm"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(255, 255, 255, 0.7)',
            lineHeight: '1.6'
          }}>
          Recevez les dernières actualités sportives directement dans votre boîte mail.
        </p>

        <form onSubmit={handleSubscribe} className="space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            required
            className="w-full px-4 py-2.5 rounded-lg outline-none transition-all"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              fontFamily: 'var(--font-body)',
              fontSize: '14px'
            }}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg uppercase tracking-wide transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={subscribed}
            style={{
              background: subscribed ? '#39FF14' : '#39FF14',
              color: '#000000',
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              fontWeight: 700,
              boxShadow: '0 4px 20px rgba(57, 255, 20, 0.3)'
            }}>
            {subscribed ? '✓ Inscrit !' : 'S\'abonner'}
          </button>
        </form>

        <p className="mt-3 text-xs text-center"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(255, 255, 255, 0.5)'
          }}>
          Désabonnement à tout moment
        </p>
      </div>
    </aside>
  );
}
