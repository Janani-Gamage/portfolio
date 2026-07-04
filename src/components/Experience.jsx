const JOBS = [
  {
    role: 'Software Engineer',
    company: 'ToBeShore (Pvt) Ltd',
    period: 'Jun 2023 – Present',
    current: true,
    highlights: [
      'Developing the Marbit Tree App enterprise solution',
      'Building scalable backend services using .NET',
      'Developing Angular web applications',
      'Flutter mobile development',
      'SQL Server database development',
    ],
  },
  {
    role: 'Associate Consultant',
    company: 'Rizing Lanka (Pvt) Ltd',
    period: 'Oct 2021 – Jun 2023',
    current: false,
    highlights: [
      'SAP ABAP Development',
      'Supported the PUMA project',
      'Improved customer systems and custom applications',
      'Worked on enterprise SAP solutions',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-16 max-w-2xl">
          <p className="font-mono text-sm text-electric mb-3">Professional Experience</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-5">
            My <span className="grad-text">career path</span>
          </h2>
        </div>

        <div className="relative pl-10 sm:pl-14">
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px timeline-line" />

          <div className="flex flex-col gap-14">
            {JOBS.map((job, i) => (
              <div key={job.company} className={`reveal d${i + 1} relative`}>
                <span className="absolute -left-10 sm:-left-14 top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-electric to-violet timeline-dot" />

                <div className="glass glass-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display font-semibold text-xl text-white">{job.role}</h3>
                      <p className="text-slate-400 text-sm">{job.company}</p>
                    </div>
                    <span className="font-mono text-xs px-3 py-1.5 rounded-full glass text-slate-300">
                      {job.period}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-slate-400">
                        <svg className="w-4 h-4 mt-0.5 text-violet shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
