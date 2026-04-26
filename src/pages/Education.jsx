import { resumeData } from '../data/resume'

export default function Education() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3">/ academic journey</span>
        <h1 className="font-display text-5xl font-extrabold tracking-tight text-text-primary mb-3">Education</h1>
        <p className="text-text-secondary leading-relaxed max-w-xl">Built a strong foundation in computer science with consistent academic performance.</p>
      </div>

      <div className="flex flex-col gap-6 mb-16">
        {resumeData.education.map((edu, i) => (
          <div key={i} className={`relative bg-surface border border-border rounded-2xl p-7 overflow-hidden hover:translate-x-1 transition-transform duration-300 ${edu.type === 'primary' ? 'hover:border-accent/30' : 'hover:border-teal/30'}`}>
            <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-r-sm ${edu.type === 'primary' ? 'bg-gradient-to-b from-accent to-teal' : 'bg-gradient-to-b from-teal to-highlight'}`} />
            <div className="pl-2">
              <div className="text-xs font-mono text-accent mb-2">{edu.period}</div>
              <div className="font-display text-xl font-bold text-text-primary mb-1">{edu.degree}</div>
              <div className="text-text-secondary text-sm mb-4">{edu.school}</div>
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-xs border ${
                edu.type === 'primary'
                  ? 'bg-teal/10 border-teal/25 text-teal'
                  : 'bg-highlight/10 border-highlight/25 text-highlight'
              }`}>
                ⭐ GPA: {edu.gpa}
              </div>
              {edu.highlights.length > 0 && (
                <div className="mt-4 flex gap-2 flex-wrap">
                  {edu.highlights.map(h => (
                    <span key={h} className="px-3 py-1 bg-secondary border border-border rounded-full text-xs font-mono text-text-secondary">{h}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-12">
        <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3">/ credentials</span>
        <h2 className="font-display text-2xl font-bold text-text-primary mb-6">Certifications</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumeData.certifications.map((cert) => (
            <div key={cert.name} className="bg-surface border border-border rounded-xl p-4 flex items-center gap-4 hover:border-border/60 transition-all">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 bg-secondary">
                {cert.icon}
              </div>
              <div>
                <div className="text-sm font-medium text-text-primary">{cert.name}</div>
                <div className="text-xs font-mono text-text-muted mt-0.5">{cert.org} · {cert.year}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
