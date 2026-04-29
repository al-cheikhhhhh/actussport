import { useState, useEffect } from 'react';
import { Navbar } from '../components/navbar';
import { Footer } from '../components/footer';
import { AfricanPattern } from '../components/african-pattern';
import { GlassCard } from '../components/glass-card';
import { Radio, TrendingUp, Calendar } from 'lucide-react';

interface Match {
  id: string;
  sport: string;
  team1: { name: string; flag: string; score: number };
  team2: { name: string; flag: string; score: number };
  quarter: string;
  isLive: boolean;
  startTime?: string;
}

export function LiveMatchesPage() {
  const [matches, setMatches] = useState<Match[]>([
    {
      id: 'm1',
      sport: 'Basketball',
      team1: { name: 'SEN', flag: '🇸🇳', score: 78 },
      team2: { name: 'NGA', flag: '🇳🇬', score: 65 },
      quarter: 'Q4 - 08:45',
      isLive: true
    },
    {
      id: 'm2',
      sport: 'Football',
      team1: { name: 'CIV', flag: '🇨🇮', score: 2 },
      team2: { name: 'GHA', flag: '🇬🇭', score: 1 },
      quarter: '75\'',
      isLive: true
    },
    {
      id: 'm3',
      sport: 'Volleyball',
      team1: { name: 'EGY', flag: '🇪🇬', score: 2 },
      team2: { name: 'KEN', flag: '🇰🇪', score: 1 },
      quarter: 'SET 4',
      isLive: true
    },
    {
      id: 'm4',
      sport: 'Handball',
      team1: { name: 'TUN', flag: '🇹🇳', score: 24 },
      team2: { name: 'MAR', flag: '🇲🇦', score: 22 },
      quarter: '2ème MT - 12:30',
      isLive: true
    },
    {
      id: 'm5',
      sport: 'Athlétisme',
      team1: { name: 'SEN', flag: '🇸🇳', score: 0 },
      team2: { name: 'KEN', flag: '🇰🇪', score: 0 },
      quarter: '100m Finale',
      isLive: true
    },
    {
      id: 'm6',
      sport: 'Basketball',
      team1: { name: 'CMR', flag: '🇨🇲', score: 0 },
      team2: { name: 'CIV', flag: '🇨🇮', score: 0 },
      quarter: 'Aujourd\'hui - 16:00',
      isLive: false,
      startTime: '16:00'
    }
  ]);

  // Simulation de mise à jour des scores en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches(prevMatches =>
        prevMatches.map(match => {
          if (!match.isLive) return match;

          // Simulation aléatoire de changement de score (15% de chance)
          const shouldUpdate = Math.random() < 0.15;
          if (!shouldUpdate) return match;

          const updateTeam1 = Math.random() < 0.5;

          return {
            ...match,
            team1: {
              ...match.team1,
              score: updateTeam1 ? match.team1.score + 1 : match.team1.score
            },
            team2: {
              ...match.team2,
              score: !updateTeam1 ? match.team2.score + 1 : match.team2.score
            }
          };
        })
      );
    }, 3000); // Mise à jour toutes les 3 secondes

    return () => clearInterval(interval);
  }, []);

  const liveMatches = matches.filter(m => m.isLive);
  const upcomingMatches = matches.filter(m => !m.isLive);

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden"
      style={{
        background: '#000000',
        fontFamily: 'var(--font-body)'
      }}>
      <AfricanPattern />

      <Navbar />

      <main className="pt-[88px] pb-20 relative z-10">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <h1 className="uppercase tracking-tight"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(36px, 6vw, 56px)',
                  color: '#ffffff',
                  letterSpacing: '1px'
                }}>
                MATCHS <span style={{ color: '#39FF14' }}>EN DIRECT</span>
              </h1>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(220, 38, 38, 0.9)' }}>
                <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                <span className="text-white text-xs font-semibold" style={{ fontFamily: 'var(--font-body)' }}>
                  LIVE
                </span>
              </div>
            </div>

            <p className="text-white/70 max-w-2xl mx-auto"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                lineHeight: '1.7'
              }}>
              Suivez tous les matchs en direct des Jeux Olympiques de la Jeunesse Dakar 2026
            </p>
          </div>

          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Radio className="text-[#39FF14]" size={24} />
              <h2 className="uppercase tracking-wide"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '24px',
                  color: '#ffffff',
                  letterSpacing: '1px'
                }}>
                EN COURS
              </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent"></div>
              <span className="text-white/50 text-sm"
                style={{ fontFamily: 'var(--font-body)' }}>
                {liveMatches.length} match{liveMatches.length > 1 ? 's' : ''}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveMatches.map((match) => (
                <GlassCard key={match.id} className="relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5"
                    style={{
                      background: 'radial-gradient(circle, #39FF14 0%, transparent 70%)',
                      filter: 'blur(40px)'
                    }}></div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 rounded-full text-xs uppercase tracking-wide"
                        style={{
                          background: 'rgba(67, 35, 115, 0.6)',
                          color: '#ffffff',
                          fontFamily: 'var(--font-body)',
                          fontWeight: 700
                        }}>
                        {match.sport}
                      </span>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full animate-pulse"
                        style={{ background: 'rgba(220, 38, 38, 0.8)' }}>
                        <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                        <span className="text-white text-xs font-semibold" style={{ fontFamily: 'var(--font-body)' }}>
                          {match.quarter}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{match.team1.flag}</span>
                          <span className="uppercase tracking-wide"
                            style={{
                              fontFamily: 'var(--font-heading)',
                              fontSize: '24px',
                              color: '#ffffff',
                              letterSpacing: '1px'
                            }}>
                            {match.team1.name}
                          </span>
                        </div>
                        <div className="px-4 py-2 rounded-lg transition-all"
                          style={{
                            background: match.team1.score > match.team2.score ? 'rgba(57, 255, 20, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                            border: match.team1.score > match.team2.score ? '2px solid rgba(57, 255, 20, 0.3)' : '2px solid rgba(255, 255, 255, 0.1)'
                          }}>
                          <span style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '32px',
                            color: match.team1.score > match.team2.score ? '#39FF14' : '#ffffff',
                            lineHeight: '1'
                          }}>
                            {match.team1.score}
                          </span>
                        </div>
                      </div>

                      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{match.team2.flag}</span>
                          <span className="uppercase tracking-wide"
                            style={{
                              fontFamily: 'var(--font-heading)',
                              fontSize: '24px',
                              color: '#ffffff',
                              letterSpacing: '1px'
                            }}>
                            {match.team2.name}
                          </span>
                        </div>
                        <div className="px-4 py-2 rounded-lg transition-all"
                          style={{
                            background: match.team2.score > match.team1.score ? 'rgba(57, 255, 20, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                            border: match.team2.score > match.team1.score ? '2px solid rgba(57, 255, 20, 0.3)' : '2px solid rgba(255, 255, 255, 0.1)'
                          }}>
                          <span style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '32px',
                            color: match.team2.score > match.team1.score ? '#39FF14' : '#ffffff',
                            lineHeight: '1'
                          }}>
                            {match.team2.score}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-xs"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: 'rgba(255, 255, 255, 0.5)'
                      }}>
                      <TrendingUp size={14} className="text-[#39FF14]" />
                      Scores mis à jour en temps réel
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {upcomingMatches.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="text-white/70" size={24} />
                <h2 className="uppercase tracking-wide"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '24px',
                    color: '#ffffff',
                    letterSpacing: '1px'
                  }}>
                  À VENIR
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingMatches.map((match) => (
                  <GlassCard key={match.id}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full text-xs uppercase tracking-wide"
                        style={{
                          background: 'rgba(67, 35, 115, 0.6)',
                          color: '#ffffff',
                          fontFamily: 'var(--font-body)',
                          fontWeight: 700
                        }}>
                        {match.sport}
                      </span>
                      <span className="text-white/50 text-xs"
                        style={{ fontFamily: 'var(--font-body)' }}>
                        {match.quarter}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{match.team1.flag}</span>
                        <span className="uppercase tracking-wide"
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '20px',
                            color: '#ffffff'
                          }}>
                          {match.team1.name}
                        </span>
                      </div>
                    </div>

                    <div className="text-center py-2">
                      <span className="text-white/40 text-sm"
                        style={{ fontFamily: 'var(--font-body)' }}>
                        VS
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{match.team2.flag}</span>
                        <span className="uppercase tracking-wide"
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '20px',
                            color: '#ffffff'
                          }}>
                          {match.team2.name}
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
