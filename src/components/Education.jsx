const EDUCATION = [
  {
    degree: 'MSc in Advanced Software Engineering',
    school: 'University of Westminster',
    note: 'Completed',
  },
  {
    degree: 'BSc in Computer Science',
    school: 'University of Colombo School of Computing',
    note: 'Second Upper Division · GPA 3.36',
  },
]

export default function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-14 max-w-2xl">
          <p className="font-mono text-sm text-electric mb-3">Education</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">
            Academic <span className="grad-text">background</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {EDUCATION.map((e, i) => (
            <div key={e.degree} className={`reveal d${i + 1} glass glass-hover rounded-2xl p-7`}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-electric/20 to-violet/20 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.42A12.02 12.02 0 0121 12.5V17M4 12v5c0 1 3.5 3 8 3s8-2 8-3v-5" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-lg text-white mb-1.5">{e.degree}</h3>
              <p className="text-slate-400 text-sm mb-3">{e.school}</p>
              <span className="font-mono text-xs px-3 py-1 rounded-full glass text-slate-300">
                {e.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
