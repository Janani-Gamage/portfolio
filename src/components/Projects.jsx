const PROJECTS = [
  {
    title: 'Marbit Tree App',
    desc: 'Enterprise tree management solution built to track, manage, and analyze tree data at scale.',
    tech: ['.NET', 'Angular', 'Flutter', 'SQL Server'],
  },
  {
    title: 'Absence Management System',
    desc: 'A complete leave management platform covering requests, approvals, and reporting workflows.',
    tech: ['React', 'NestJS', 'MongoDB', 'CosmosDB'],
  },
  {
    title: 'Releasy SL Bot',
    desc: 'AI-powered conversational chatbot for automated customer interactions and support.',
    tech: ['Dialogflow CX', 'Node.js'],
  },
  {
    title: 'IKKANO Bank',
    desc: 'Financial enterprise solution integrating contact-center workflows with core banking systems.',
    tech: ['C#', 'Genesys Cloud'],
  },
  {
    title: 'Multi-label Chest X-ray Classification using Explainable AI',
    desc: "Master's research project applying deep learning and explainable AI techniques to multi-label medical image classification.",
    tech: ['Deep Learning', 'Explainable AI', 'Python'],
    featured: true,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-14 max-w-2xl">
          <p className="font-mono text-sm text-electric mb-3">Featured Projects</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-5">
            Things I've <span className="grad-text">built</span>
          </h2>
          <p className="text-slate-400 leading-relaxed">
            A selection of enterprise, mobile, and AI-driven projects spanning my professional work
            and research.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className={`reveal d${(i % 4) + 1} glass glass-hover rounded-2xl p-7 flex flex-col ${
                p.featured ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-display font-semibold text-lg text-white">{p.title}</h3>
                {p.featured && (
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-gradient-to-r from-electric/20 to-violet/20 text-violet border border-violet/30">
                    Research
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-3 py-1 rounded-full border border-white/10 text-slate-300 bg-white/[0.03]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
