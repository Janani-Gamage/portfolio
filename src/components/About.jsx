const POINTS = [
  {
    title: '3.5+ Years Experience',
    desc: 'Building production-grade software across enterprise, web, and mobile platforms.',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Enterprise Applications',
    desc: 'Designing and delivering robust enterprise solutions used by real businesses at scale.',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2M5 21h2m0 0h10M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h0a1 1 0 011 1v5',
  },
  {
    title: 'Full Stack Development',
    desc: '.NET, React, Angular, Flutter and Node.js — comfortable across the entire stack.',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    title: 'Cloud Technologies',
    desc: 'Architecting and deploying cloud-native systems on Azure and AWS.',
    icon: 'M3 15a4 4 0 004 4h9a5 5 0 001-9.9V9a5 5 0 00-9.55-2A4.5 4.5 0 003 15z',
  },
  {
    title: 'Learning & Innovation',
    desc: 'Continuously expanding into Artificial Intelligence and modern engineering practices.',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a4 4 0 115.657 0L14 17.657V19a2 2 0 11-4 0v-1.343l-1.121-1.414z',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-14 max-w-2xl">
          <p className="font-mono text-sm text-electric mb-3">About Me</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-5">
            Engineering software that <span className="grad-text">scales and matters</span>
          </h2>
          <p className="text-slate-400 leading-relaxed">
            I build enterprise-grade applications that balance performance, reliability, and clean
            architecture — from backend services and cloud infrastructure to responsive front-end
            experiences and mobile apps. My work spans .NET and Node.js backends, React, Angular
            and Flutter front-ends, and Azure-hosted cloud systems, with a growing focus on applying
            AI to real engineering problems.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {POINTS.map((p, i) => (
            <div
              key={p.title}
              className={`reveal d${(i % 4) + 1} glass glass-hover rounded-2xl p-6`}
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-electric/20 to-violet/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d={p.icon} />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-white mb-2">{p.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
