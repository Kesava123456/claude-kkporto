import { Link } from 'react-router-dom'
import { resumeData } from '../data/resume'

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <div className="flex gap-6">
          <a href={resumeData.github} target="_blank" rel="noreferrer"
            className="text-sm text-text-muted hover:text-accent transition-colors">GitHub</a>
          <a href={resumeData.linkedin} target="_blank" rel="noreferrer"
            className="text-sm text-text-muted hover:text-accent transition-colors">LinkedIn</a>
          <Link to="/resume" className="text-sm text-text-muted hover:text-accent transition-colors">Resume</Link>
        </div>
        <p className="text-xs text-text-muted font-mono">
          © 2026 Kesava Katammagari · Built with React.js & Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
