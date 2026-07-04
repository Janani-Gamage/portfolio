const CHANNELS = [
  {
    label: 'Janani.gamage18@gmail.com',
    href: 'mailto:Janani.gamage18@gmail.com',
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    label: 'linkedin.com/in/janani-gamage',
    href: 'https://www.linkedin.com/in/janani-gamage-26b09a212/',
    icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
    fill: true,
  },
  {
    label: 'github.com/janani-gamage',
    href: 'https://github.com/janani-gamage',
    icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
    fill: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal glass rounded-[2rem] p-10 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute -inset-x-20 -top-20 h-40 bg-gradient-to-r from-electric to-violet opacity-20 blur-3xl" />
          <p className="font-mono text-sm text-electric mb-3 relative">Contact</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-5 relative">
            Let's build something <span className="grad-text">great together</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-10 relative leading-relaxed">
            Open to new opportunities, collaborations, and interesting engineering problems.
            Reach out — I'd love to hear from you.
          </p>

          <div className="flex flex-wrap justify-center gap-4 relative">
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="glass glass-hover flex items-center gap-3 px-5 py-3 rounded-xl text-sm text-slate-300 hover:text-white"
              >
                <svg
                  className="w-4 h-4 text-electric"
                  fill={c.fill ? 'currentColor' : 'none'}
                  viewBox="0 0 24 24"
                  stroke={c.fill ? undefined : 'currentColor'}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={c.icon} />
                </svg>
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
