import { createFileRoute } from '@tanstack/react-router'
import { useState, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: IMRAConseils,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function IMRAConseils() {
  const recruitmentRef = useRef<HTMLElement>(null)
  const [fields, setFields] = useState({ name: '', contractType: '', motivation: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollToRecruitment = (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuOpen(false)
    recruitmentRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await fetch('/recruitment-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'recrutement', ...fields }),
      })
      setSubmitted(true)
    } catch {
      setError(true)
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-800" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* ── Sticky Navigation ── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: '#1a3a6b', boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          {/* Logo / Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 42, height: 42, background: '#ffffff20', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #ffffff40' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.5px' }}>IC</span>
            </div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem', lineHeight: 1.1 }}>IMRA Conseils</div>
              <div style={{ color: '#93c5fd', fontSize: '0.72rem', fontWeight: 400 }}>Hardricourt</div>
            </div>
          </div>

          {/* Desktop nav links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden-mobile">
            <a href="#services" onClick={e => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) }}
               style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
               onMouseOver={e => (e.currentTarget.style.color='#fff')} onMouseOut={e => (e.currentTarget.style.color='#cbd5e1')}>
              Nos services
            </a>
            <a href="#about" onClick={e => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) }}
               style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
               onMouseOver={e => (e.currentTarget.style.color='#fff')} onMouseOut={e => (e.currentTarget.style.color='#cbd5e1')}>
              Cabinet
            </a>
            <a href="#recrutement" onClick={scrollToRecruitment}
               style={{ background: '#f59e0b', color: '#1a1a1a', padding: '0.55rem 1.25rem', borderRadius: 6, textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem', transition: 'background 0.2s' }}
               onMouseOver={e => (e.currentTarget.style.background='#d97706')} onMouseOut={e => (e.currentTarget.style.background='#f59e0b')}>
              Rejoindre l'équipe →
            </a>
          </div>

          {/* Mobile burger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="show-mobile"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', padding: 8 }}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: '#1e3a5f', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a href="#services" onClick={e => { e.preventDefault(); setMenuOpen(false); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) }}
               style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: 500 }}>Nos services</a>
            <a href="#about" onClick={e => { e.preventDefault(); setMenuOpen(false); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) }}
               style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: 500 }}>Cabinet</a>
            <a href="#recrutement" onClick={scrollToRecruitment}
               style={{ background: '#f59e0b', color: '#1a1a1a', padding: '0.6rem 1rem', borderRadius: 6, textDecoration: 'none', fontWeight: 700, textAlign: 'center' }}>
              Rejoindre l'équipe →
            </a>
          </div>
        )}
      </nav>

      {/* ── Hero Banner ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0f2d5e 0%, #1a3a6b 50%, #1e4080 100%)',
        color: '#fff', padding: '5rem 1.5rem 4rem', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-block', background: '#ffffff15', border: '1px solid #ffffff30', borderRadius: 20, padding: '0.35rem 1rem', marginBottom: '1.5rem', fontSize: '0.82rem', color: '#93c5fd', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Cabinet de conseil – Hardricourt (78)
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', fontWeight: 800, marginBottom: '1.25rem', lineHeight: 1.15 }}>
            IMRA Conseils
          </h1>
          <p style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.3rem)', color: '#bfdbfe', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Votre partenaire de confiance en gestion sociale, fiscale et commerciale.<br />
            Nous accompagnons les entreprises à chaque étape de leur développement.
          </p>
          <a href="#recrutement" onClick={scrollToRecruitment}
             style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#f59e0b', color: '#1a1a1a', padding: '0.9rem 2rem', borderRadius: 8, fontWeight: 700, fontSize: '1.05rem', textDecoration: 'none', boxShadow: '0 4px 20px rgba(245,158,11,0.4)', transition: 'transform 0.2s, box-shadow 0.2s' }}
             onMouseOver={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 6px 24px rgba(245,158,11,0.5)' }}
             onMouseOut={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(245,158,11,0.4)' }}>
            Stages / Alternance – Postuler
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
          </a>
        </div>
      </section>

      {/* ── Key Numbers ── */}
      <section style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '2.5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
          {[
            { value: '15+', label: 'Années d\'expérience' },
            { value: '200+', label: 'Clients accompagnés' },
            { value: '3', label: 'Domaines d\'expertise' },
            { value: '100%', label: 'Engagement client' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1a3a6b' }}>{value}</div>
              <div style={{ color: '#64748b', fontSize: '0.88rem', marginTop: '0.25rem' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" style={{ padding: '5rem 1.5rem', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)', fontWeight: 800, color: '#0f2d5e', marginBottom: '0.75rem' }}>Nos domaines d'expertise</h2>
          <p style={{ color: '#64748b', maxWidth: 560, margin: '0 auto', fontSize: '1.05rem' }}>
            Trois piliers pour accompagner la croissance et la pérennité de votre entreprise.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            {
              icon: '👥',
              title: 'Conseil en Gestion Sociale',
              items: [
                'Gestion de la paie et des cotisations sociales',
                'Rédaction et gestion des contrats de travail',
                'Relations sociales et droit du travail',
                'Gestion des procédures disciplinaires et de licenciement',
                'Mise en conformité avec la réglementation sociale',
              ],
            },
            {
              icon: '📊',
              title: 'Conseil Fiscal',
              items: [
                'Optimisation de la charge fiscale de l\'entreprise',
                'Déclarations fiscales (IS, TVA, CFE, CVAE)',
                'Conseil en structuration juridique et fiscale',
                'Accompagnement lors des contrôles fiscaux',
                'Veille réglementaire et actualité fiscale',
              ],
            },
            {
              icon: '💼',
              title: 'Conseil Commercial',
              items: [
                'Diagnostic commercial et stratégie de développement',
                'Analyse des marchés et de la concurrence',
                'Structuration de l\'offre commerciale',
                'Accompagnement à la négociation contractuelle',
                'Mise en place d\'indicateurs de performance (KPI)',
              ],
            },
          ].map(({ icon, title, items }) => (
            <div key={title} style={{
              background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12,
              padding: '2rem', boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              transition: 'box-shadow 0.2s, transform 0.2s',
            }}
              onMouseOver={e => { (e.currentTarget as HTMLDivElement).style.boxShadow='0 8px 32px rgba(26,58,107,0.15)'; (e.currentTarget as HTMLDivElement).style.transform='translateY(-3px)' }}
              onMouseOut={e => { (e.currentTarget as HTMLDivElement).style.boxShadow='0 2px 12px rgba(0,0,0,0.06)'; (e.currentTarget as HTMLDivElement).style.transform='translateY(0)' }}
            >
              <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>{icon}</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f2d5e', marginBottom: '1rem' }}>{title}</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {items.map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.6rem', fontSize: '0.92rem', color: '#475569' }}>
                    <span style={{ color: '#1a3a6b', marginTop: '0.15rem', flexShrink: 0 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" style={{ background: '#f0f5ff', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: '#0f2d5e', marginBottom: '1.25rem' }}>Notre cabinet</h2>
            <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              Fondé à Hardricourt, IMRA Conseils est un cabinet indépendant spécialisé dans
              l'accompagnement des TPE, PME et entrepreneurs. Notre approche est fondée sur
              l'écoute, la proximité et une expertise pluridisciplinaire au service de vos projets.
            </p>
            <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              Nous croyons en une relation de conseil durable et transparente. Chaque mission est
              traitée avec rigueur et personnalisation, dans le strict respect de la confidentialité
              de vos données.
            </p>
            <p style={{ color: '#475569', lineHeight: 1.8 }}>
              Notre implantation en Île-de-France nous permet d'être réactifs et disponibles,
              avec une connaissance approfondie du tissu économique local.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { title: 'Indépendance', desc: 'Conseil objectif, sans conflit d\'intérêt, orienté résultat.' },
              { title: 'Confidentialité', desc: 'Vos données sont traitées avec la plus grande discrétion.' },
              { title: 'Expertise', desc: 'Consultants qualifiés, formation continue, veille permanente.' },
              { title: 'Proximité', desc: 'Un interlocuteur dédié, disponible et réactif.' },
            ].map(({ title, desc }) => (
              <div key={title} style={{ background: '#fff', borderRadius: 10, padding: '1.1rem 1.4rem', border: '1px solid #dbeafe', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ color: '#1a3a6b', fontSize: '1.1rem', marginTop: '0.1rem' }}>◆</span>
                <div>
                  <div style={{ fontWeight: 700, color: '#0f2d5e', marginBottom: '0.2rem' }}>{title}</div>
                  <div style={{ fontSize: '0.88rem', color: '#64748b' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Recruitment Section ── */}
      <section id="recrutement" ref={recruitmentRef} style={{ padding: '5rem 1.5rem', background: '#fff' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-block', background: '#fef3c7', border: '1px solid #fcd34d', borderRadius: 20, padding: '0.35rem 1rem', marginBottom: '1rem', fontSize: '0.82rem', color: '#92400e', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Stages & Alternance
            </div>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)', fontWeight: 800, color: '#0f2d5e', marginBottom: '0.75rem' }}>
              Rejoindre l'équipe IMRA Conseils
            </h2>
            <p style={{ color: '#64748b', maxWidth: 560, margin: '0 auto', fontSize: '1rem' }}>
              Vous souhaitez développer vos compétences au sein d'un cabinet à taille humaine ?<br />
              Lisez attentivement les informations ci-dessous avant de postuler.
            </p>
          </div>

          {/* Mandatory notice */}
          <div style={{ background: '#fff7ed', border: '2px solid #f97316', borderRadius: 10, padding: '1.5rem 1.75rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>⚠️</span>
              <div>
                <div style={{ fontWeight: 700, color: '#9a3412', fontSize: '1rem', marginBottom: '0.5rem' }}>
                  Procédure de candidature obligatoire
                </div>
                <p style={{ color: '#7c2d12', margin: 0, lineHeight: 1.7, fontSize: '0.94rem' }}>
                  Le respect de cette procédure est <strong>impératif et non négociable</strong>.
                  Toute candidature transmise par un autre canal — appel téléphonique, e-mail direct,
                  présentation spontanée en cabinet ou tout autre moyen — sera <strong>systématiquement
                  ignorée et refusée</strong>, sans exception et sans retour de notre part.
                  <br /><br />
                  <strong>Seul le formulaire ci-dessous constitue le canal de candidature officiel et accepté.</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          {submitted ? (
            <div style={{ background: '#f0fdf4', border: '2px solid #22c55e', borderRadius: 10, padding: '2.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
              <h3 style={{ color: '#15803d', fontWeight: 700, fontSize: '1.3rem', marginBottom: '0.75rem' }}>Candidature reçue !</h3>
              <p style={{ color: '#166534', margin: 0 }}>
                Votre dossier a été transmis avec succès. Nous étudierons votre candidature dans les
                meilleurs délais et nous vous contacterons si votre profil correspond à nos besoins.
              </p>
            </div>
          ) : (
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: '2.5rem', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              {error && (
                <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 8, padding: '1rem', marginBottom: '1.5rem', color: '#991b1b', fontSize: '0.9rem' }}>
                  Une erreur est survenue. Veuillez réessayer ou contacter directement le cabinet.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <input type="hidden" name="form-name" value="recrutement" />
                {/* Honeypot */}
                <input type="text" name="bot-field" style={{ display: 'none' }} aria-hidden="true" />

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  {/* Name */}
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, color: '#0f2d5e', marginBottom: '0.4rem', fontSize: '0.92rem' }}>
                      Nom complet <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="text" name="name" value={fields.name} onChange={handleChange} required
                      placeholder="Prénom Nom"
                      style={{ width: '100%', padding: '0.7rem 1rem', border: '1.5px solid #cbd5e1', borderRadius: 8, fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box', background: '#fff', transition: 'border-color 0.2s' }}
                      onFocus={e => (e.currentTarget.style.borderColor='#1a3a6b')}
                      onBlur={e => (e.currentTarget.style.borderColor='#cbd5e1')}
                    />
                  </div>

                  {/* Contract Type */}
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, color: '#0f2d5e', marginBottom: '0.4rem', fontSize: '0.92rem' }}>
                      Type de contrat souhaité <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <select
                      name="contractType" value={fields.contractType} onChange={handleChange} required
                      style={{ width: '100%', padding: '0.7rem 1rem', border: '1.5px solid #cbd5e1', borderRadius: 8, fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box', background: '#fff', transition: 'border-color 0.2s', appearance: 'none', cursor: 'pointer' }}
                      onFocus={e => (e.currentTarget.style.borderColor='#1a3a6b')}
                      onBlur={e => (e.currentTarget.style.borderColor='#cbd5e1')}
                    >
                      <option value="">Sélectionnez un type de contrat</option>
                      <option value="Stage">Stage</option>
                      <option value="Alternance – Apprentissage">Alternance – Apprentissage</option>
                      <option value="Alternance – Professionnalisation">Alternance – Professionnalisation</option>
                    </select>
                  </div>

                  {/* Motivation */}
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, color: '#0f2d5e', marginBottom: '0.4rem', fontSize: '0.92rem' }}>
                      Lettre de motivation <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <textarea
                      name="motivation" value={fields.motivation} onChange={handleChange} required
                      rows={7}
                      placeholder="Présentez-vous, décrivez votre parcours et expliquez pourquoi vous souhaitez rejoindre IMRA Conseils. Précisez la durée souhaitée et les dates envisagées..."
                      style={{ width: '100%', padding: '0.7rem 1rem', border: '1.5px solid #cbd5e1', borderRadius: 8, fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box', resize: 'vertical', background: '#fff', transition: 'border-color 0.2s', lineHeight: 1.6 }}
                      onFocus={e => (e.currentTarget.style.borderColor='#1a3a6b')}
                      onBlur={e => (e.currentTarget.style.borderColor='#cbd5e1')}
                    />
                  </div>

                  <button type="submit"
                    style={{ background: '#1a3a6b', color: '#fff', padding: '0.9rem 2rem', borderRadius: 8, border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'background 0.2s, transform 0.2s', width: '100%' }}
                    onMouseOver={e => { e.currentTarget.style.background='#0f2d5e'; e.currentTarget.style.transform='translateY(-1px)' }}
                    onMouseOut={e => { e.currentTarget.style.background='#1a3a6b'; e.currentTarget.style.transform='translateY(0)' }}
                  >
                    Soumettre ma candidature
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: '#0f2d5e', color: '#94a3b8', padding: '2.5rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>IMRA Conseils</div>
          <div style={{ fontSize: '0.88rem', marginBottom: '0.75rem' }}>Conseil en gestion sociale, fiscale et commerciale · Hardricourt (78)</div>
          <div style={{ fontSize: '0.82rem', borderTop: '1px solid #1e3a5f', paddingTop: '1rem', marginTop: '1rem' }}>
            © {new Date().getFullYear()} IMRA Conseils – Tous droits réservés
          </div>
        </div>
      </footer>

      {/* Responsive helpers */}
      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
        }
        @media (min-width: 641px) {
          .show-mobile { display: none !important; }
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  )
}
