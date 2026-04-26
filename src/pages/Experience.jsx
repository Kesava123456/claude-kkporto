import { resumeData } from '../data/resume'

export default function Experience() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3">/ career timeline</span>
        <h1 className="font-display text-5xl font-extrabold tracking-tight text-text-primary mb-3">Experience</h1>
        <p className="text-text-secondary leading-relaxed max-w-xl">
          From internships to full-time roles — building, testing, and shipping software that matters.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {resumeData.experience.map((exp, i) => (
          <div key={i} className="bg-surface border border-border rounded-2xl p-7 hover:border-border/60 transition-all">
            <div className="flex items-start justify-between mb-5 gap-4 flex-wrap">
              <div>
                <h3 className="font-display text-xl font-bold text-text-primary">{exp.role}</h3>
                <p className="text-accent font-medium text-sm mt-0.5">{exp.company}</p>
                <span className={`inline-block mt-2 px-3 py-0.5 rounded-full text-xs font-mono border ${
                  exp.type === 'Full-time'
                    ? 'bg-teal/10 border-teal/25 text-teal'
                    : 'bg-accent/10 border-accent/25 text-accent'
                }`}>
                  {exp.type}
                </span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="px-3 py-1 bg-secondary border border-border rounded-full text-xs font-mono text-text-muted">{exp.period}</span>
                <span className="text-xs font-mono text-text-muted">📍 {exp.location}</span>
              </div>
            </div>
            <ul className="space-y-3">
              {exp.bullets.map((b, j) => (
                <li key={j} className="flex gap-3 text-sm text-text-secondary leading-relaxed">
                  <span className="text-accent mt-0.5 flex-shrink-0">▸</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
