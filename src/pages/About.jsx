import { resumeData } from '../data/resume'

const values = [
  { icon: '🎯', title: 'Accountability', desc: 'I own my work end-to-end and take responsibility for outcomes.', bg: 'rgba(124,110,255,0.12)' },
  { icon: '💬', title: 'Communication', desc: 'Clear, concise collaboration across teams and stakeholders.', bg: 'rgba(92,230,200,0.12)' },
  { icon: '🧩', title: 'Problem Solving', desc: 'I break down complex issues into actionable solutions.', bg: 'rgba(255,107,138,0.12)' },
  { icon: '🚀', title: 'Leadership', desc: 'Led full-stack project development in both intern and team settings.', bg: 'rgba(245,158,11,0.12)' },
]

const achievements = [
  { icon: '🏅', title: 'AI Excellence Award', sub: 'Ramco Systems · 2026' },
  { icon: '🎓', title: 'Top 10 — 6th Semester', sub: 'AP IIIT RGUKT RK Valley' },
  { icon: '🤝', title: 'NSS Volunteer', sub: 'National Service Scheme' },
  { icon: '🏆', title: 'Hackathon Certificate', sub: 'University Hackathon' },
]

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3">/ who I am</span>
        <h1 className="font-display text-5xl font-extrabold tracking-tight text-text-primary mb-3">About Me</h1>
        <p className="text-text-secondary leading-relaxed max-w-xl">
          A computer science graduate with a hunger for building things that work — beautifully and reliably.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="space-y-4 text-[1.05rem] text-text-secondary leading-[1.85]">
          <p>Hi, I'm <strong className="text-text-primary font-medium">Kesava Katammagari</strong>, a full-stack developer and QA engineer based in <strong className="text-text-primary font-medium">Chennai, India</strong>. I graduated from <strong className="text-text-primary font-medium">AP IIIT RGUKT RK Valley</strong> with a B.Tech in Computer Science.</p>
          <p>At <strong className="text-text-primary font-medium">Ramco Systems</strong>, I work on <strong className="text-text-primary font-medium">Payce</strong>, a payroll management product, ensuring compliance and reliability through rigorous test engineering. I enjoy bridging the gap between development and quality assurance.</p>
          <p>When I'm not writing test cases or React components, I'm exploring <strong className="text-text-primary font-medium">AI integrations</strong>, building side projects, and participating in hackathons. I earned the <strong className="text-text-primary font-medium">AI Excellence Award</strong> at Ramco in 2026.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {values.map(({ icon, title, desc, bg }) => (
            <div key={title} className="bg-surface border border-border rounded-xl p-5 hover:border-border/60 transition-all">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg mb-3" style={{ background: bg }}>{icon}</div>
              <div className="text-sm font-semibold text-text-primary mb-1">{title}</div>
              <div className="text-xs text-text-muted leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border pt-12">
        <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3">/ extracurriculars</span>
        <h2 className="font-display text-2xl font-bold text-text-primary mb-6">Societies & Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map(({ icon, title, sub }) => (
            <div key={title} className="bg-surface border border-border rounded-xl p-5 hover:border-accent/30 transition-all">
              <div className="text-2xl mb-3">{icon}</div>
              <div className="text-sm font-semibold text-text-primary mb-1">{title}</div>
              <div className="text-xs font-mono text-text-muted">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
