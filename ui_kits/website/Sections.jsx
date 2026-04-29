// ImpactSection.jsx + ManifestoSection.jsx + FooterCTA.jsx

const ImpactSection = () => {
  const stats = [
    { num: "50%+", label: "Reduction in cost-per-hire" },
    { num: "100s of hours", label: "Saved per hire cycle" },
    { num: "Zero", label: "Interviewer bias in AI screening layer" },
  ];

  return (
    <section style={{ background: '#0F0D07', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, background: 'radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)', pointerEvents: 'none' }}/>
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        <Eyebrow>What We Solve</Eyebrow>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 700, color: '#F5F0E8', letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: 64, maxWidth: 560 }}>
          What changes when you use intervieHire.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 0, marginBottom: 56 }}>
          {stats.map((s, i) => (
            <RevealCard key={i} delay={i * 0.1}>
              <div style={{ padding: '0 40px', borderRight: i < 2 ? '1px solid rgba(201,168,76,0.1)' : 'none', paddingLeft: i === 0 ? 0 : 40 }}>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 12, background: 'linear-gradient(135deg, #C9A84C, #E8C97A, #C9A84C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  {s.num}
                </div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 15, color: '#888880', lineHeight: 1.5 }}>{s.label}</div>
              </div>
            </RevealCard>
          ))}
        </div>
        <RevealCard delay={0.3}>
          <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: 16, color: '#555550', lineHeight: 1.7, maxWidth: 680, borderTop: '1px solid rgba(201,168,76,0.1)', paddingTop: 40 }}>
            Our interviewers are trained, calibrated, and use a standardized framework, removing bias and ensuring every candidate gets a fair, high-quality assessment.
          </p>
        </RevealCard>
      </div>
    </section>
  );
};

const ManifestoSection = () => {
  const words = ["We", "didn't", "build", "another", "tool.", "We", "built", "the", "hiring", "layer", "your", "team", "never", "had."];
  return (
    <section style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.08 }}>
        <GoldWaveSVG style={{ width: '100%', height: '100%' }} />
      </div>
      <RevealCard delay={0}>
        <blockquote style={{ maxWidth: 860, textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontStyle: 'italic', fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 700, color: '#C9A84C', letterSpacing: '-0.02em', lineHeight: 1.3 }}>
            "{words.join(' ')}"
          </p>
        </blockquote>
      </RevealCard>
    </section>
  );
};

const FooterCTA = () => {
  const [email, setEmail] = React.useState('');
  return (
    <footer style={{ background: '#0A0A0A', padding: '120px 48px 60px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', right: 0, top: 0, width: '45%', height: '100%', opacity: 0.5, pointerEvents: 'none' }}>
        <GoldWaveSVG style={{ width: '100%', height: '100%' }}/>
      </div>
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        {/* CTA */}
        <div style={{ maxWidth: 640, marginBottom: 80 }}>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 700, color: '#F5F0E8', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 20 }}>
            Ready to hire smarter?
          </h2>
          <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: 17, color: '#888880', lineHeight: 1.65, marginBottom: 40 }}>
            Join the companies already running interviews 24/7, without burning out their teams.
          </p>
          <div style={{ display: 'flex', gap: 10, maxWidth: 480 }}>
            <input
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                flex: 1, fontFamily: 'Outfit, sans-serif', fontSize: 14,
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(201,168,76,0.2)',
                borderRadius: 9999, padding: '12px 20px', color: '#F5F0E8', outline: 'none',
              }}
            />
            <button style={{
              fontFamily: 'Outfit, sans-serif', fontSize: 14, fontWeight: 500,
              background: 'linear-gradient(90deg,#FF6B35,#E91E8C)', color: '#fff',
              border: 'none', borderRadius: 9999, padding: '12px 24px', cursor: 'pointer', whiteSpace: 'nowrap',
            }}>Join Waitlist</button>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(201,168,76,0.1)', paddingTop: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32 }}>
            <div>
              <Logo size={20}/>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 13, color: '#555550', marginTop: 10, letterSpacing: '0.04em' }}>Autonomous Interviews. Human Results.</div>
              <div style={{ marginTop: 16, display: 'flex', gap: 16 }}>
                {['LinkedIn', 'Twitter'].map(s => (
                  <a key={s} href="#" style={{ fontFamily: 'Outfit, sans-serif', fontSize: 13, color: '#888880', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#C9A84C'}
                    onMouseLeave={e => e.currentTarget.style.color = '#888880'}
                  >{s}</a>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 13, color: '#555550', marginBottom: 6 }}>interviehire.com</div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 13, color: '#555550', marginBottom: 6 }}>interviehire@gmail.com</div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 12, color: '#444440', marginTop: 16 }}>© 2025 intervieHire. All rights reserved.</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { ImpactSection, ManifestoSection, FooterCTA });
