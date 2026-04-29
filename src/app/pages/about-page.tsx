import { Navbar } from '../components/navbar';
import { Footer } from '../components/footer';
import { AfricanPattern } from '../components/african-pattern';
import { GlassCard } from '../components/glass-card';
import { Target, Users, Award, Globe } from 'lucide-react';

export function AboutPage() {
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
            <h1 className="uppercase tracking-tight mb-4"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(36px, 6vw, 56px)',
                color: '#ffffff',
                letterSpacing: '1px'
              }}>
              À PROPOS DE <span style={{ color: '#39FF14' }}>SÉNÉGAL SPORT 360</span>
            </h1>

            <p className="text-white/70 max-w-2xl mx-auto"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                lineHeight: '1.7'
              }}>
              Votre source d'actualités sportives pour les Jeux Olympiques de la Jeunesse Dakar 2026
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <GlassCard>
              <h2 className="mb-4"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '28px',
                  color: '#39FF14',
                  letterSpacing: '0.5px'
                }}>
                NOTRE MISSION
              </h2>
              <p className="text-white/80 mb-4"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '16px',
                  lineHeight: '1.8'
                }}>
                Sénégal Sport 360 est la plateforme de référence pour suivre tous les événements sportifs des Jeux Olympiques de la Jeunesse Dakar 2026. Nous nous engageons à fournir une couverture complète, précise et en temps réel de tous les sports et compétitions.
              </p>
              <p className="text-white/80"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '16px',
                  lineHeight: '1.8'
                }}>
                Notre mission est de rapprocher les fans du sport, de célébrer les athlètes africains et de promouvoir l'esprit olympique à travers une couverture médiatique de qualité.
              </p>
            </GlassCard>

            <GlassCard>
              <h2 className="mb-4"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '28px',
                  color: '#39FF14',
                  letterSpacing: '0.5px'
                }}>
                DAKAR 2026
              </h2>
              <p className="text-white/80 mb-4"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '16px',
                  lineHeight: '1.8'
                }}>
                Les Jeux Olympiques de la Jeunesse Dakar 2026 marquent un moment historique : c'est la première fois que le continent africain accueille un événement olympique.
              </p>
              <p className="text-white/80"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '16px',
                  lineHeight: '1.8'
                }}>
                Du 31 octobre au 13 novembre 2026, plus de 3,500 athlètes de 200 pays s'affronteront dans 28 disciplines sportives, faisant de Dakar la capitale mondiale du sport jeune.
              </p>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <GlassCard className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(57, 255, 20, 0.15)',
                  border: '2px solid rgba(57, 255, 20, 0.3)'
                }}>
                <Target size={32} style={{ color: '#39FF14' }} />
              </div>
              <h3 className="mb-2"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '18px',
                  color: '#ffffff',
                  letterSpacing: '0.5px'
                }}>
                EXCELLENCE
              </h3>
              <p className="text-white/60 text-sm"
                style={{ fontFamily: 'var(--font-body)', lineHeight: '1.6' }}>
                Couverture de qualité et informations vérifiées
              </p>
            </GlassCard>

            <GlassCard className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(57, 255, 20, 0.15)',
                  border: '2px solid rgba(57, 255, 20, 0.3)'
                }}>
                <Users size={32} style={{ color: '#39FF14' }} />
              </div>
              <h3 className="mb-2"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '18px',
                  color: '#ffffff',
                  letterSpacing: '0.5px'
                }}>
                COMMUNAUTÉ
              </h3>
              <p className="text-white/60 text-sm"
                style={{ fontFamily: 'var(--font-body)', lineHeight: '1.6' }}>
                Rassembler les fans de sport africains
              </p>
            </GlassCard>

            <GlassCard className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(57, 255, 20, 0.15)',
                  border: '2px solid rgba(57, 255, 20, 0.3)'
                }}>
                <Award size={32} style={{ color: '#39FF14' }} />
              </div>
              <h3 className="mb-2"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '18px',
                  color: '#ffffff',
                  letterSpacing: '0.5px'
                }}>
                CÉLÉBRATION
              </h3>
              <p className="text-white/60 text-sm"
                style={{ fontFamily: 'var(--font-body)', lineHeight: '1.6' }}>
                Valoriser les performances sportives
              </p>
            </GlassCard>

            <GlassCard className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(57, 255, 20, 0.15)',
                  border: '2px solid rgba(57, 255, 20, 0.3)'
                }}>
                <Globe size={32} style={{ color: '#39FF14' }} />
              </div>
              <h3 className="mb-2"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '18px',
                  color: '#ffffff',
                  letterSpacing: '0.5px'
                }}>
                RAYONNEMENT
              </h3>
              <p className="text-white/60 text-sm"
                style={{ fontFamily: 'var(--font-body)', lineHeight: '1.6' }}>
                Promouvoir le sport africain dans le monde
              </p>
            </GlassCard>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
