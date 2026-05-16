import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code2, Cpu, Database, Award } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Hardcoded projects data featuring your technical focuses
  const projects = [
    {
      title: "IMDB Top 250 Data Scraper",
      description: "A Python-based web scraping tool designed to cleanly extract, parse, and print structural data from IMDB. Captures movie titles, launch years, and ratings without structural loss.",
      tech: ["Python", "BeautifulSoup4", "Requests"],
      github: "https://github.com/sridharpalivela1-svg/personal-portfolio"
    },
    {
      title: "LeetCode Algorithmic Solvers",
      description: "A collection of highly optimized, low-level data structure and algorithm solutions implemented in pure Python, including custom pointer-based 'Two-Sum' architectures built without native helper functions.",
      tech: ["Python", "Algorithms", "Data Structures"],
      github: "https://github.com/sridharpalivela1-svg/personal-portfolio"
    },
    {
      title: "Process Scheduling Simulation Engine",
      description: "An operational visualization engine simulating fundamental operating system concepts. Tracks process scheduling states, IPC synchronization mechanics, and memory virtualization boundaries.",
      tech: ["React", "Tailwind CSS", "Operating Systems"],
      github: "https://github.com/sridharpalivela1-svg/personal-portfolio"
    }
  ];

  const skillCategories = [
    {
      name: "Programming & Frameworks",
      icon: <Code2 className="text-primary w-5 h-5" />,
      skills: ["Python", "React.js", "JavaScript (ES6+)", "HTML5 / CSS3"]
    },
    {
      name: "Data Science & Cloud",
      icon: <Database className="text-secondary w-5 h-5" />,
      skills: ["Web Scraping", "Data Analysis", "Cloud Virtualization", "IoT Integration"]
    },
    {
      name: "Core Computer Science",
      icon: <Cpu className="text-indigo-400 w-5 h-5" />,
      skills: ["Operating Systems", "Process Scheduling", "Inter-Process Communication (IPC)", "Synchronization"]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-slate-100 antialiased selection:bg-primary/30">
      
      {/* --- STICKY NAVIGATION BAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#hero" className="text-xl font-black tracking-wider text-primary">SRIDHAR.</a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-muted">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-surface border-b border-white/10 px-6 py-4 flex flex-col space-y-4 shadow-xl">
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-muted hover:text-white transition-colors">About</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)} className="text-muted hover:text-white transition-colors">Skills</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-muted hover:text-white transition-colors">Projects</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-muted hover:text-white transition-colors">Contact</a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center px-4 pt-16 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs px-3 py-1.5 rounded-full mb-6 font-semibold uppercase tracking-wider">
          <Award size={14} /> Data Science - IoT Student
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Hi, I am <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Sridhar</span>
        </h1>
        <p className="text-lg md:text-2xl text-muted max-w-2xl mb-10 leading-relaxed">
          Crafting clean architectural structures, parsing intelligent web data, and exploring modern operating mechanics from the ground up.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#projects" className="bg-primary hover:bg-primary/90 text-white px-8 py-3.5 rounded-lg font-medium transition-all shadow-lg shadow-primary/20 text-center">
            View My Work
          </a>
          <a href="#contact" className="border border-white/20 hover:border-white/40 hover:bg-white/5 text-white px-8 py-3.5 rounded-lg font-medium transition-all text-center">
            Get In Touch
          </a>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 px-6 bg-surface/30 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="text-primary">01.</span> About Me
          </h2>
          <div className="grid md:grid-cols-3 gap-10 items-start">
            <div className="md:col-span-2 space-y-6 text-muted text-base md:text-lg leading-relaxed">
              <p>
                Welcome! I am a dedicated technologist currently pursuing my academic track within the 
                <strong> Department of Data Science - IoT at Aditya College of Engineering & Technology (ACET)</strong>.
                My foundational focus centers on mastering system-level mechanics, programmatic engineering patterns, and real-time computing parameters.
              </p>
              <p>
                Currently, I am diving deep into the core mechanics of <strong>Operating Systems</strong>—focusing tightly on process scheduling algorithms, inter-process communication pipelines, and explicit system synchronization protocols. 
              </p>
              <p>
                Beyond backend systems and architectural problem-solving, I love engineering clean, highly performant web interfaces using responsive utility configurations to build applications that translate data beautifully.
              </p>
            </div>
            <div className="relative group mx-auto md:mx-0 max-w-[240px] w-full aspect-square bg-gradient-to-br from-primary to-secondary rounded-2xl p-0.5 shadow-xl">
              <div className="w-full h-full bg-surface rounded-[14px] flex flex-col items-center justify-center text-center p-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl mb-3 border border-primary/20">
                  DS-C
                </div>
                <h4 className="font-semibold text-white text-sm">Sridhar Palivela</h4>
                <p className="text-xs text-muted mt-1">Section DS-C • ACET</p>
                <p className="text-[10px] text-secondary font-mono mt-3 uppercase tracking-widest bg-secondary/10 px-2 py-0.5 rounded">Surampalem</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <span className="text-secondary">02.</span> Technical Domain
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-surface border border-white/5 p-6 rounded-xl hover:border-white/10 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                {category.icon}
                <h3 className="font-bold text-white text-md tracking-wide">{category.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="bg-background border border-white/10 text-slate-300 text-xs px-3 py-1.5 rounded-md font-mono">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="py-24 px-6 bg-surface/20 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="text-primary">03.</span> Featured Implementations
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-surface border border-white/5 p-6 rounded-xl flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-primary font-mono text-xs font-bold tracking-widest">PROJECT_0{index + 1}</div>
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors">
                      <Github size={20} />
                    </a>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-6">{project.description}</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="text-[11px] font-mono text-secondary bg-secondary/5 px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-32 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-sm font-mono text-primary font-bold uppercase tracking-widest mb-3">04. What is Next?</h2>
        <h3 className="text-4xl font-extrabold mb-6 text-white">Let's Connect</h3>
        <p className="text-muted text-lg mb-10 leading-relaxed max-w-xl mx-auto">
          I am currently looking for collaborative development environments, open-source architectures, and advanced engineering initiatives. Drop a line if you want to chat!
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {/* Active personal connections */}
          <a href="mailto:sridharpalivela1@gmail.com" className="inline-flex items-center gap-2 bg-surface hover:bg-white/5 border border-white/10 px-5 py-3 rounded-lg text-sm transition-colors font-medium">
            <Mail size={16} className="text-primary" /> sridharpalivela1@gmail.com
          </a>
          <a href="https://github.com/sridharpalivela1-svg" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-surface hover:bg-white/5 border border-white/10 px-5 py-3 rounded-lg text-sm transition-colors font-medium">
            <Github size={16} className="text-secondary" /> GitHub Profile
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-surface hover:bg-white/5 border border-white/10 px-5 py-3 rounded-lg text-sm transition-colors font-medium">
            <Linkedin size={16} className="text-indigo-400" /> LinkedIn Network
          </a>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-8 text-center text-xs font-mono text-muted border-t border-white/5">
        <p>© 2026 Sridhar Palivela. Built with React & Tailwind v4.</p>
      </footer>
    </div>
  );
}

export default App;
