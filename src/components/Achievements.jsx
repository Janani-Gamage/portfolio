const ACHIEVEMENTS = [
  { title: 'Top 10 — IEEE Duothan Hackathon', icon: 'M12 15a4 4 0 100-8 4 4 0 000 8zm0 0v6m-4 0h8M5 9a7 7 0 0114 0c0 3-3 5-3 7H8c0-2-3-4-3-7z' },
  { title: 'Co-chair — IEEE Cloud Skills Challenge', icon: 'M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-4a4 4 0 10-4-4 4 4 0 004 4zm6 0a4 4 0 10-4-4' },
  { title: 'Toastmasters Member', icon: 'M8 9h8M8 13h6m-9 7l3-3H6a2 2 0 01-2-2V6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2h-3l3 3' },
  { title: 'President — ICT Society', icon: 'M5 3l1.5 4.5L11 9l-4.5 1.5L5 15l-1.5-4.5L-1 9l4.5-1.5L5 3zm14 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM12 15l.75 2.25L15 18l-2.25.75L12 21l-.75-2.25L9 18l2.25-.75L12 15z' },
]

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-14 max-w-2xl">
          <p className="font-mono text-sm text-electric mb-3">Achievements</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">
            Recognition &amp; <span className="grad-text">leadership</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACHIEVEMENTS.map((a, i) => (
            <div key={a.title} className={`reveal d${i + 1} glass glass-hover rounded-2xl p-6 text-center`}>
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-electric/20 to-violet/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-violet" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d={a.icon} />
                </svg>
              </div>
              <p className="text-sm text-slate-300 font-medium leading-snug">{a.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
