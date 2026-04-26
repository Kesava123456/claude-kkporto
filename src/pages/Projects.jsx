import { resumeData } from '../data/resume'

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3">/ what I've built</span>
        <h1 className="font-display text-5xl font-extrabold tracking-tight text-text-primary mb-3">Projects</h1>
        <p className="text-text-secondary leading-relaxed max-w-xl">
          Real-world applications built with modern web technologies, focused on usability and performance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resumeData.projects.map((proj) => (
          <div key={proj.title} className="group bg-surface border border-border rounded-2xl p-7 hover:border-accent/35 hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: proj.color }}>
                {proj.icon}
              </div>
              <div className="flex gap-2">
                {proj.github && (
                  <a href={proj.github} target="_blank" rel="noreferrer"
                    className="px-3 py-1.5 bg-secondary border border-border rounded-lg text-xs font-mono text-text-secondary hover:border-accent hover:text-accent transition-all">
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
            <h3 className="font-display text-lg font-bold text-text-primary mb-2">{proj.title}</h3>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">{proj.desc}</p>
            <div className="flex flex-wrap gap-2">
              {proj.tech.map(t => (
                <span key={t} className="px-2.5 py-1 bg-accent/8 border border-accent/20 rounded-md text-xs font-mono text-accent">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
