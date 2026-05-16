import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const parallaxTextY = useTransform(scrollY, [0, 500], [0, 150]);
  const parallaxCircleY = useTransform(scrollY, [0, 1000], [0, -200]);

  const sectionFadeVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  const staggerContainerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardRevealVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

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
      skills: ["Python", "React.js", "JavaScript (ES6+)", "HTML5 / CSS3"]
    },
    {
      name: "Data Science & Cloud",
      skills: ["Web Scraping", "Data Analysis", "Cloud Virtualization", "IoT Integration"]
    },
    {
      name: "Core Computer Science",
      skills: ["Operating Systems", "Process Scheduling", "Inter-Process Communication (IPC)", "Synchronization"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a16] text-slate-100 antialiased relative overflow-hidden">
      
      {/* PARALLAX LAYER */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div style={{ y: parallaxTextY }} className="absolute top-[15vh] right-[-5%] text-[15vw] font-black text-white/[0.02] select-none uppercase tracking-widest hidden md:block">
          DATA•SCI
        </motion.div>
        <motion.div style={{ y: parallaxCircleY }} className="absolute top-[60vh] left-[5%] w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a16]/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#hero" className="text-xl font-black tracking-wider text-indigo-500">SRIDHAR.</a>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? '[X]' : '[Menu]'}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center px-4 pt-16 text-center max-w-5xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs px-3 py-1.5 rounded-full mb-6 font-semibold uppercase tracking-wider">
          ★ Data Science - IoT Student
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Hi, I am <span className="text-indigo-400">Sridhar</span>
        </h1>
        <p className="text-lg md:text-2xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Crafting clean architectural structures, parsing intelligent web data, and exploring modern operating mechanics from the ground up.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#projects" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-lg font-medium transition-all text-center">
            View My Work
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <motion.section id="about" variants={sectionFadeVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="py-24 px-6 bg-slate-900/30 border-y border-white/5 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">01. About Me</h2>
          <div className="grid md:grid-cols-3 gap-10 items-start">
            <div className="md:col-span-2 space-y-6 text-slate-400 text-base md:text-lg leading-relaxed">
              <p>Welcome! I am a student within the <strong>Department of Data Science - IoT at Aditya College of Engineering & Technology (ACET)</strong>.</p>
              <p>Currently, I am diving deep into the core mechanics of <strong>Operating Systems</strong>—focusing on process scheduling and synchronization protocols.</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-white/10 text-center">
              <div className="w-16 h-16 rounded-full bg-indigo-500/10 mx-auto flex items-center justify-center text-indigo-400 font-bold text-xl mb-3">DS-C</div>
              <h4 className="font-semibold text-white">Sridhar Palivela</h4>
              <p className="text-xs text-slate-400">Section DS-C • ACET</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <h2 className="text-3xl font-bold mb-12">02. Technical Domain</h2>
        <motion.div variants={staggerContainerVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={cardRevealVariant} className="bg-slate-900 border border-white/5 p-6 rounded-xl">
              <h3 className="font-bold text-white mb-4">{category.name}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="bg-[#0a0a16] border border-white/10 text-slate-300 text-xs px-3 py-1.5 rounded-md font-mono">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-slate-900/20 border-t border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">03. Featured Implementations</h2>
          <motion.div variants={staggerContainerVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div key={index} variants={cardRevealVariant} whileHover={{ y: -6 }} className="bg-slate-900 border border-white/5 p-6 rounded-xl flex flex-col justify-between group">
                <div>
                  <div className="text-indigo-400 font-mono text-xs font-bold tracking-widest mb-4">PROJECT_0{index + 1}</div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="text-[11px] font-mono text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <motion.section id="contact" variants={sectionFadeVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="py-32 px-6 text-center max-w-3xl mx-auto relative z-10">
        <h3 className="text-4xl font-extrabold mb-6 text-white">Let's Connect</h3>
        <p className="text-slate-400 text-lg mb-10 mx-auto max-w-xl">I am currently looking for collaborative development environments. Drop a line if you want to chat!</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
          <a href="mailto:sridharpalivela1@gmail.com" className="bg-slate-900 border border-white/10 px-5 py-3 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">sridharpalivela1@gmail.com</a>
        </div>
      </motion.section>
    </div>
  );
}

export default App;

