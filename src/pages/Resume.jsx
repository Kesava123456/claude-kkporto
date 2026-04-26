import { resumeData } from '../data/resume'

export default function Resume() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center border-b border-border pb-12 mb-12">
        <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3">/ my resume</span>
        <h1 className="font-display text-5xl font-extrabold tracking-tight text-text-primary mb-2">{resumeData.name}</h1>
        <p className="text-text-secondary mb-6">{resumeData.title} · {resumeData.location}</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href={resumeData.github} target="_blank" rel="noreferrer"
            className="px-6 py-2.5 bg-accent text-white rounded-xl text-sm font-semibold hover:scale-105 hover:shadow-[0_8px_30px_rgba(108,99,255,0.4)] transition-all duration-300">
            GitHub ↗
          </a>
          <a href={resumeData.linkedin} target="_blank" rel="noreferrer"
            className="px-6 py-2.5 bg-surface border border-border text-text-primary rounded-xl text-sm font-semibold hover:border-accent hover:text-accent transition-all duration-300">
            LinkedIn ↗
          </a>
        </div>
      </div>

      {/* Two-column content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left */}
        <div>
          {/* Experience */}
          <div className="mb-10">
            <h2 className="font-display text-lg font-bold text-text-primary pb-2 border-b border-border mb-5 flex items-center gap-2">
              <span className="text-accent font-mono text-sm">01</span> Experience
            </h2>
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="mb-5">
                <div className="text-sm font-semibold text-text-primary">{exp.role} — {exp.company}</div>
                <div className="text-xs text-text-secondary mt-0.5">{exp.bullets[0].substring(0, 70)}...</div>
                <div className="text-xs font-mono text-text-muted mt-1">{exp.period} · {exp.location}</div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div>
            <h2 className="font-display text-lg font-bold text-text-primary pb-2 border-b border-border mb-5 flex items-center gap-2">
              <span className="text-accent font-mono text-sm">02</span> Education
            </h2>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="mb-5">
                <div className="text-sm font-semibold text-text-primary">{edu.degree}</div>
                <div className="text-xs text-text-secondary mt-0.5">{edu.school} · GPA {edu.gpa}</div>
                <div className="text-xs font-mono text-text-muted mt-1">{edu.period}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div>
          {/* Skills */}
          <div className="mb-10">
            <h2 className="font-display text-lg font-bold text-text-primary pb-2 border-b border-border mb-5 flex items-center gap-2">
              <span className="text-accent font-mono text-sm">03</span> Skills
            </h2>
            {[
              { label: 'Programming', items: resumeData.skills.programming },
              { label: 'Technology', items: resumeData.skills.technology },
              { label: 'Tools', items: resumeData.skills.tools },
            ].map(({ label, items }) => (
              <div key={label} className="mb-4">
                <div className="text-xs font-mono text-text-muted uppercase tracking-widest mb-2">{label}</div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map(s => (
                    <span key={s} className="px-2.5 py-1 bg-secondary border border-border rounded-full text-xs font-mono text-text-secondary">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h2 className="font-display text-lg font-bold text-text-primary pb-2 border-b border-border mb-5 flex items-center gap-2">
              <span className="text-accent font-mono text-sm">04</span> Certifications
            </h2>
            {resumeData.certifications.map((cert) => (
              <div key={cert.name} className="mb-3">
                <div className="text-sm font-medium text-text-primary">{cert.name}</div>
                <div className="text-xs font-mono text-text-muted mt-0.5">{cert.org} · {cert.year}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
