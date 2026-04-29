import { useState } from 'react';
import { Navbar } from '../components/navbar';
import { Footer } from '../components/footer';
import { AfricanPattern } from '../components/african-pattern';
import { GlassCard } from '../components/glass-card';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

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
              CONTACTEZ<span style={{ color: '#39FF14' }}> NOUS</span>
            </h1>

            <p className="text-white/70 max-w-2xl mx-auto"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                lineHeight: '1.7'
              }}>
              Une question, une suggestion ? Nous sommes à votre écoute
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <GlassCard className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(57, 255, 20, 0.15)',
                  border: '2px solid rgba(57, 255, 20, 0.3)'
                }}>
                <Mail size={28} style={{ color: '#39FF14' }} />
              </div>
              <h3 className="mb-2"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '18px',
                  color: '#ffffff'
                }}>
                EMAIL
              </h3>
              <p className="text-white/70 text-sm"
                style={{ fontFamily: 'var(--font-body)' }}>
                contact@senegal-sport360.sn
              </p>
            </GlassCard>

            <GlassCard className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(57, 255, 20, 0.15)',
                  border: '2px solid rgba(57, 255, 20, 0.3)'
                }}>
                <Phone size={28} style={{ color: '#39FF14' }} />
              </div>
              <h3 className="mb-2"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '18px',
                  color: '#ffffff'
                }}>
                TÉLÉPHONE
              </h3>
              <p className="text-white/70 text-sm"
                style={{ fontFamily: 'var(--font-body)' }}>
                +221 33 123 45 67
              </p>
            </GlassCard>

            <GlassCard className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(57, 255, 20, 0.15)',
                  border: '2px solid rgba(57, 255, 20, 0.3)'
                }}>
                <MapPin size={28} style={{ color: '#39FF14' }} />
              </div>
              <h3 className="mb-2"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '18px',
                  color: '#ffffff'
                }}>
                ADRESSE
              </h3>
              <p className="text-white/70 text-sm"
                style={{ fontFamily: 'var(--font-body)' }}>
                Diamniadio, Dakar, Sénégal
              </p>
            </GlassCard>
          </div>

          <GlassCard className="max-w-3xl mx-auto">
            <h2 className="mb-6 text-center"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '28px',
                color: '#39FF14',
                letterSpacing: '0.5px'
              }}>
              ENVOYEZ-NOUS UN MESSAGE
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-white text-sm"
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                    Nom complet
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg outline-none transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#ffffff',
                      fontFamily: 'var(--font-body)'
                    }}
                  />
                </div>

                <div>
                  <label className="block mb-2 text-white text-sm"
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg outline-none transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#ffffff',
                      fontFamily: 'var(--font-body)'
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-white text-sm"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                  Sujet
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg outline-none transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#ffffff',
                    fontFamily: 'var(--font-body)'
                  }}
                />
              </div>

              <div>
                <label className="block mb-2 text-white text-sm"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg outline-none transition-all resize-none"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#ffffff',
                    fontFamily: 'var(--font-body)'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full py-4 rounded-lg uppercase tracking-wide transition-all hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-50"
                style={{
                  background: submitted ? '#39FF14' : '#39FF14',
                  color: '#000000',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  fontWeight: 700,
                  boxShadow: '0 4px 20px rgba(57, 255, 20, 0.3)'
                }}>
                {submitted ? (
                  <>✓ Message Envoyé !</>
                ) : (
                  <>
                    <Send size={18} />
                    Envoyer le Message
                  </>
                )}
              </button>
            </form>
          </GlassCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
