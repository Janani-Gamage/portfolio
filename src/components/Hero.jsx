export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16">
      {/* animated aurora background */}
      <div className="aurora">
        <div className="aurora-blob w-[32rem] h-[32rem] bg-electric/50 top-0 left-1/4" />
        <div className="aurora-blob w-[28rem] h-[28rem] bg-violet/50 bottom-0 right-1/4" style={{ animationDelay: '-6s' }} />
        <div className="aurora-blob w-[24rem] h-[24rem] bg-blue-500/30 top-1/3 right-1/3" style={{ animationDelay: '-11s' }} />
      </div>
      <div className="absolute inset-0 grid-overlay [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-[1.2fr,0.8fr] gap-12 items-center">
        <div className="reveal">
          <p className="font-mono text-sm text-electric mb-4 tracking-wide">Hi, I'm</p>
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6">
            Janani <span className="grad-text">Gamage</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-medium mb-6">
            Software Engineer <span className="text-slate-600 mx-2">/</span> Full Stack Developer
            <span className="text-slate-600 mx-2">/</span> AI Enthusiast
          </p>
          <p className="text-slate-400 leading-relaxed max-w-xl mb-10">
            I'm a Software Engineer with over 3.5 years of experience building scalable enterprise
            applications, web and mobile solutions, and cloud-based systems. I specialize in .NET,
            React, Angular, Flutter, Node.js, and Azure while continuously expanding my expertise in
            Artificial Intelligence and modern software engineering practices.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/resume.pdf"
              download="Janani_Gamage_Resume.pdf"
              className="shimmer inline-flex items-center gap-2 bg-gradient-to-r from-electric to-violet text-white font-medium px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
              </svg>
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 glass glass-hover text-white font-medium px-6 py-3.5 rounded-xl"
            >
              Contact Me
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        <div className="reveal d2 flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-electric to-violet rounded-[2rem] blur-2xl opacity-30" />
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[2rem] glass flex items-center justify-center overflow-hidden">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-electric/20 to-violet/20">
                <span className="font-display font-bold text-7xl grad-text">JG</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-slate-500 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  )
}
