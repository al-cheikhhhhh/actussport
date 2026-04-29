import { Navbar } from '../components/navbar';
import { Footer } from '../components/footer';
import { AfricanPattern } from '../components/african-pattern';
import { GlassCard } from '../components/glass-card';
import { Calendar, MapPin, Clock } from 'lucide-react';

export function EvenementsPage() {
  const events = [
    {
      date: '31 Octobre 2026',
      title: 'Cérémonie d\'Ouverture',
      location: 'Stade Abdoulaye Wade, Diamniadio',
      time: '20:00',
      description: 'La grande cérémonie d\'ouverture marquera le début des Jeux Olympiques de la Jeunesse Dakar 2026.'
    },
    {
      date: '1-5 Novembre 2026',
      title: 'Épreuves d\'Athlétisme',
      location: 'Stade Olympique de Dakar',
      time: '09:00 - 18:00',
      description: 'Compétitions de sprint, saut, lancer et courses de fond.'
    },
    {
      date: '2-6 Novembre 2026',
      title: 'Tournoi de Basketball',
      location: 'Arena Marius Ndiaye',
      time: '14:00 - 22:00',
      description: 'Phase de groupes et éliminatoires du tournoi de basketball.'
    },
    {
      date: '3-8 Novembre 2026',
      title: 'Compétitions de Natation',
      location: 'Centre Aquatique Olympique',
      time: '10:00 - 16:00',
      description: 'Épreuves de nage libre, dos, brasse et papillon.'
    },
    {
      date: '13 Novembre 2026',
      title: 'Cérémonie de Clôture',
      location: 'Stade Abdoulaye Wade, Diamniadio',
      time: '21:00',
      description: 'Célébration finale avec remise des dernières médailles et spectacle culturel.'
    }
  ];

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
              CALENDRIER DES <span style={{ color: '#39FF14' }}>ÉVÉNEMENTS</span>
            </h1>

            <p className="text-white/70 max-w-2xl mx-auto"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                lineHeight: '1.7'
              }}>
              Découvrez le programme complet des Jeux Olympiques de la Jeunesse Dakar 2026
            </p>
          </div>

          <div className="space-y-6">
            {events.map((event, idx) => (
              <GlassCard key={idx} hover={true}>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-48 shrink-0">
                    <div className="p-4 rounded-xl text-center"
                      style={{
                        background: 'rgba(57, 255, 20, 0.1)',
                        border: '1px solid rgba(57, 255, 20, 0.3)'
                      }}>
                      <Calendar size={32} className="mx-auto mb-2" style={{ color: '#39FF14' }} />
                      <div className="text-white"
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '18px'
                        }}>
                        {event.date}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="mb-3"
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '24px',
                        color: '#ffffff',
                        letterSpacing: '0.5px'
                      }}>
                      {event.title}
                    </h3>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-white/70"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '14px' }}>
                        <MapPin size={16} className="text-[#39FF14]" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-2 text-white/70"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '14px' }}>
                        <Clock size={16} className="text-[#39FF14]" />
                        {event.time}
                      </div>
                    </div>

                    <p className="text-white/60"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '15px',
                        lineHeight: '1.6'
                      }}>
                      {event.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
