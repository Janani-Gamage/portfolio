const CATEGORIES = [
  {
    name: 'Languages',
    items: ['C#', '.NET', 'JavaScript', 'TypeScript', 'Python', 'Java', 'ABAP'],
  },
  {
    name: 'Frontend',
    items: ['React', 'Angular', 'Flutter', 'React Native'],
  },
  {
    name: 'Backend',
    items: ['.NET', 'Node.js', 'NestJS'],
  },
  {
    name: 'Cloud & DevOps',
    items: ['Azure', 'AWS', 'Firebase'],
  },
  {
    name: 'Databases',
    items: ['SQL Server', 'MongoDB', 'CosmosDB', 'MySQL'],
  },
  {
    name: 'Other Technologies',
    items: ['Git', 'Redis', 'SAP ABAP', 'SAP Fiori', 'Dialogflow CX', 'Genesys Cloud'],
  },
]

function SkillCard({ category, delay }) {
  return (
    <div className={`reveal d${delay} glass glass-hover rounded-2xl p-6`}>
      <h3 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-electric to-violet" />
        {category.name}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => (
          <span
            key={item}
            className="font-mono text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-slate-300 hover:border-electric/50 hover:text-white hover:bg-electric/10 transition-colors"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-14 max-w-2xl">
          <p className="font-mono text-sm text-electric mb-3">Technical Skills</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-5">
            Tools I use to <span className="grad-text">build things well</span>
          </h2>
          <p className="text-slate-400 leading-relaxed">
            A broad, practical toolkit spanning enterprise languages, modern frontend and backend
            frameworks, cloud platforms, databases, and integration technologies.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat, i) => (
            <SkillCard key={cat.name} category={cat} delay={(i % 4) + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
