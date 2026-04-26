import { Link } from 'react-router-dom'
import { resumeData } from '../data/resume'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[calc(100vh-4rem)] flex items-center px-6 relative overflow-hidden">
        <div className="absolute top-[-40%] left-[-20%] w-[600px] h-[600px] rounded-full bg-radial-gradient from-accent/8 to-transparent pointer-events-none" />
        <div className="absolute bottom-[-30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-radial-gradient from-teal/6 to-transparent pointer-events-none" />

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 items-center">
          <div className="animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/10 border border-accent/25 rounded-full text-xs font-mono text-accent mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
              Open to opportunities
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-[-0.03em] mb-4">
              Kesava<br />
              <span className="text-gradient">Katammagari</span>
            </h1>

            <p className="text-lg text-text-secondary leading-relaxed max-w-xl mb-8">
              Full-Stack Developer & QA Engineer crafting{' '}
              <em className="not-italic text-teal font-medium">scalable web apps</em> and{' '}
              <em className="not-italic text-teal font-medium">reliable software</em>{' '}
              with a passion for clean code and great UX.
            </p>

            <div className="flex gap-4 flex-wrap mb-10">
              <Link to="/projects"
                className="px-6 py-3 bg-accent hover:bg-accent-light rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(108,99,255,0.4)]">
                View Projects
              </Link>
              <Link to="/resume"
                className="px-6 py-3 rounded-xl text-sm font-semibold text-text-secondary border border-border hover:border-accent hover:text-accent transition-all duration-300 hover:scale-105">
                Download Resume
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              {[
                { num: '8.2', sup: '/10', label: 'GPA' },
                { num: '4', sup: '+', label: 'Certifications' },
                { num: '3', sup: '+', label: 'Projects' },
              ].map(({ num, sup, label }) => (
                <div key={label}>
                  <div className="font-display text-3xl font-extrabold text-text-primary leading-none">
                    {num}<span className="text-base text-accent">{sup}</span>
                  </div>
                  <div className="text-xs font-mono text-text-muted mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Avatar visual */}
          <div className="hidden lg:flex items-center justify-center w-72 h-72 relative">
            <div className="absolute inset-0 rounded-full border border-border animate-spin" style={{ animationDuration: '30s' }} />
            <div className="absolute w-56 h-56 rounded-full border border-accent/20 animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
            <div className="w-44 h-44 rounded-full bg-gradient-to-br from-surface to-secondary border-2 border-accent/30 flex items-center justify-center font-display text-5xl font-extrabold text-accent">
              KK
            </div>
            <div className="absolute top-1 left-[calc(50%-5px)] w-3 h-3 rounded-full bg-teal" />
            <div className="absolute bottom-6 right-2 w-2.5 h-2.5 rounded-full bg-highlight" />
          </div>
        </div>
      </section>

      {/* Skills section */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Programming', skills: resumeData.skills.programming },
              { label: 'Technology', skills: resumeData.skills.technology },
              { label: 'Tools', skills: resumeData.skills.tools },
            ].map(({ label, skills }) => (
              <div key={label} className="bg-surface border border-border rounded-2xl p-6">
                <div className="text-xs font-mono text-accent uppercase tracking-widest mb-4">{label}</div>
                <div className="flex flex-wrap gap-2">
                  {skills.map(s => (
                    <span key={s}
                      className="px-3 py-1 bg-secondary border border-border rounded-full text-xs font-mono text-text-secondary hover:border-accent hover:text-accent transition-all duration-200 cursor-default">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
