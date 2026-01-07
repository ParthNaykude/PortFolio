import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Download, Code, Database, Cpu, Award, BookOpen, Briefcase, Sun, Moon, Menu, X } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState({});
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
      setIsMobileMenuOpen(false);
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Parth_Naykude_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const skills = {
    programming: ['Java', 'C++', 'JavaScript'],
    web: ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
    database: ['MongoDB', 'MySQL', 'MongoDB Atlas'],
    tools: ['VS Code', 'Git', 'GitHub', 'Eclipse', 'Dev-C++'],
    concepts: ['OOP', 'Data Structures', 'DBMS', 'Machine Learning']
  };

  const projects = [
    {
      title: 'StructAlgo',
      description: 'Interactive web application to visualize searching and sorting algorithms with live operations on data structures like Arrays, Stack, and Queue. Features animated feedback and real-time visual representation for intuitive learning.',
      tech: ['React.js', 'Tailwind CSS'],
      features: ['Algorithm Visualization', 'Array Operations', 'Stack & Queue Operations', 'Real-time Animation']
    },
    {
      title: 'QuickShow - Movie Ticket Booking',
      description: 'Full-stack MERN application enabling users to browse movies, select shows, and book seats through a secure authentication system with seat availability validation.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      features: ['User Authentication', 'Seat Booking System', 'Double Booking Prevention', 'Data Consistency']
    },
    {
      title: 'Pizza Shop Management',
      description: 'Java-based management application handling order processing, customer details, and efficient database connectivity for streamlined restaurant operations.',
      tech: ['Java', 'JDBC'],
      features: ['Order Processing', 'Customer Management', 'Database Integration']
    }
  ];

  const achievements = [
    'National Level Event Handling – Core Committee Member at DKTE (March 2024)',
    'RIT Hackathon Participant',
    'Technical Team Member in AISA Club',
    'State Level Dodgeball Player',
    'LeetCode: 200+ Problems Solved'
  ];

  const navLinks = ['home', 'about', 'skills', 'projects', 'education', 'achievements', 'contact'];

  // Theme classes
  const bgClass = isDarkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-gray-50 via-white to-gray-100';
  const textClass = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const navBgClass = isDarkMode ? 'bg-gray-900/90' : 'bg-white/90';
  const borderClass = isDarkMode ? 'border-gray-700/50' : 'border-gray-200';
  const cardBgClass = isDarkMode ? 'bg-gray-800/50' : 'bg-white/80';
  const cardBorderClass = isDarkMode ? 'border-gray-700/50' : 'border-gray-200';
  const secondaryTextClass = isDarkMode ? 'text-gray-300' : 'text-gray-700';
  const tertiaryTextClass = isDarkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className={`${bgClass} ${textClass} min-h-screen transition-colors duration-500`}>
      {/* Fixed Navigation Bar */}
      <nav className={`fixed top-0 w-full ${navBgClass} backdrop-blur-lg z-50 border-b ${borderClass} transition-colors duration-500`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer" onClick={() => scrollToSection('home')}>
              PN
            </h1>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize text-sm font-medium transition-all duration-300 relative group ${
                    activeSection === section ? 'text-cyan-400' : secondaryTextClass
                  }`}
                >
                  {section}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full ${
                    activeSection === section ? 'w-full' : ''
                  }`}></span>
                </button>
              ))}
            </div>

            {/* Theme Toggle & Mobile Menu Button */}
            <div className="flex items-center gap-4">
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'} transition-all duration-300 hover:scale-110`}
                aria-label="Toggle theme"
              >
                {isDarkMode ? (
                  <Sun className="text-yellow-400" size={20} />
                ) : (
                  <Moon className="text-gray-700" size={20} />
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className={`md:hidden py-4 ${cardBgClass} border-t ${borderClass} mt-2 rounded-lg`}>
              {navLinks.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left px-4 py-3 capitalize transition-colors ${
                    activeSection === section ? 'text-cyan-400 bg-cyan-400/10' : secondaryTextClass
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <p className="text-cyan-400 text-lg mb-4">Hi, I'm</p>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Parth Naykude
            </h1>
            <p className={`text-2xl md:text-3xl ${secondaryTextClass} mb-4`}>
              Full-Stack Developer & AI Enthusiast
            </p>
            <p className={`text-lg ${tertiaryTextClass} mb-8 max-w-2xl mx-auto`}>
              Final-year B.Tech CSE (AI) student crafting responsive web applications and scalable systems with modern technologies
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={handleDownloadResume}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-2 text-white"
              >
                <Download size={20} />
                Download Resume
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border-2 border-cyan-400 text-cyan-400 px-8 py-3 rounded-full font-semibold hover:bg-cyan-400/10 transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
            <div className="flex gap-6 justify-center mt-8">
              <a href="https://github.com/parthnaykude" target="_blank" rel="noopener noreferrer" className={`${tertiaryTextClass} hover:text-cyan-400 transition-colors`}>
                <Github size={28} />
              </a>
              <a href="https://linkedin.com/in/parthnaykude" target="_blank" rel="noopener noreferrer" className={`${tertiaryTextClass} hover:text-cyan-400 transition-colors`}>
                <Linkedin size={28} />
              </a>
              <a href="https://leetcode.com/parthnaykude" target="_blank" rel="noopener noreferrer" className={`${tertiaryTextClass} hover:text-cyan-400 transition-colors`}>
                <Code size={28} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 px-4 transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className={`${cardBgClass} backdrop-blur-sm rounded-2xl p-8 border ${cardBorderClass} transition-colors duration-500`}>
            <p className={`text-lg ${secondaryTextClass} leading-relaxed mb-6`}>
              I'm a passionate final-year B.Tech Computer Science (AI) student at D.K.T.E. Society's Textile and Engineering Institute, Ichalkaranji, with a CGPA of 8.31/10. My journey in technology is driven by a deep interest in creating innovative solutions that bridge functionality with elegant design.
            </p>
            <p className={`text-lg ${secondaryTextClass} leading-relaxed mb-6`}>
              With strong expertise in <span className="text-cyan-400">Java</span> and <span className="text-cyan-400">C++</span>, I specialize in building responsive front-end applications using modern web technologies and developing scalable back-end systems with the MERN stack. My experience spans from algorithm visualization tools to full-stack booking platforms, always focusing on clean code and optimal user experience.
            </p>
            <p className={`text-lg ${secondaryTextClass} leading-relaxed`}>
              Beyond coding, I'm actively involved in technical community leadership as a member of the AISA Club and have a competitive streak demonstrated through my state-level dodgeball achievements and 200+ LeetCode problems solved. I'm constantly exploring new technologies and challenging myself to grow as a developer.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 px-4 transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20`}>
              <div className="flex items-center gap-3 mb-4">
                <Code className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Programming</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.programming.map((skill) => (
                  <span key={skill} className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20`}>
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Web Technologies</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.web.map((skill) => (
                  <span key={skill} className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20`}>
              <div className="flex items-center gap-3 mb-4">
                <Database className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Databases</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.database.map((skill) => (
                  <span key={skill} className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20`}>
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Tools & Platforms</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <span key={skill} className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 md:col-span-2 lg:col-span-1`}>
              <div className="flex items-center gap-3 mb-4">
                <Cpu className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Core Concepts</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.concepts.map((skill) => (
                  <span key={skill} className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

{/* Projects Section */}
<section
  id="projects"
  className={`py-20 px-4 transition-all duration-1000 ${
    isVisible.projects ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
  }`}
>
  <div className="max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold mb-12 text-center">
      Featured <span className="text-cyan-400">Projects</span>
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, index) => {
        let demoUrl = "#";

        if (project.title === "StructAlgo") {
          demoUrl = "https://structalgo-visualizer.vercel.app/";
        } else if (project.title === "QuickShow - Movie Ticket Booking") {
          demoUrl =
            "https://github.com/ParthNaykude/Movie-Ticket-Booking-App";
        }

        return (
          <div
            key={index}
            className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-2`}
          >
            <h3 className="text-2xl font-semibold mb-3 text-cyan-400">
              {project.title}
            </h3>

            <p className={`${secondaryTextClass} mb-4 leading-relaxed`}>
              {project.description}
            </p>

            <div className="mb-4">
              <h4
                className={`text-sm font-semibold ${tertiaryTextClass} mb-2`}
              >
                Key Features:
              </h4>
              <ul className={`text-sm ${secondaryTextClass} space-y-1`}>
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 px-3 py-1 rounded-full text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
            >
              View Demo
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          </div>
        );
      })}
    </div>
  </div>
</section>



      {/* Education Section */}
      <section id="education" className={`py-20 px-4 transition-all duration-1000 ${isVisible.education ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="text-cyan-400">Education</span>
          </h2>
          <div className={`${cardBgClass} backdrop-blur-sm rounded-xl p-8 border ${cardBorderClass} transition-colors duration-500`}>
            <div className="flex items-start gap-4">
              <BookOpen className="text-cyan-400 mt-1" size={32} />
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2">Bachelor of Technology (B.Tech)</h3>
                <p className="text-xl text-cyan-400 mb-2">Computer Science and Engineering (Artificial Intelligence)</p>
                <p className={`${secondaryTextClass} mb-2`}>D.K.T.E. Society's Textile and Engineering Institute, Ichalkaranji</p>
                <div className="flex items-center gap-4 mt-4">
                  <div className="bg-cyan-400/10 px-4 py-2 rounded-lg">
                    <p className={`text-sm ${tertiaryTextClass}`}>CGPA</p>
                    <p className="text-2xl font-bold text-cyan-400">8.31 / 10</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className={`py-20 px-4 transition-all duration-1000 ${isVisible.achievements ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Achievements & <span className="text-cyan-400">Participation</span>
          </h2>
          <div className="grid gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 flex items-start gap-4`}
              >
                <Award className="text-cyan-400 flex-shrink-0 mt-1" size={24} />
                <p className={`${secondaryTextClass} text-lg`}>{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 px-4 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <p className={`text-xl ${secondaryTextClass} mb-12`}>
            I'm always open to discussing new projects, opportunities, or collaborations.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a
              href="mailto:parthnaykude111222@gmail.com"
              className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 flex items-center gap-4`}
            >
              <Mail className="text-cyan-400" size={32} />
              <div className="text-left">
                <p className={`text-sm ${tertiaryTextClass}`}>Email</p>
                <p className={`text-lg ${secondaryTextClass}`}>parthnaykude111222@gmail.com</p>
              </div>
            </a>
            <a
              href="tel:+917249398052"
              className={`${cardBgClass} backdrop-blur-sm rounded-xl p-6 border ${cardBorderClass} hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 flex items-center gap-4`}
            >
              <Phone className="text-cyan-400" size={32} />
              <div className="text-left">
                <p className={`text-sm ${tertiaryTextClass}`}>Phone</p>
                <p className={`text-lg ${secondaryTextClass}`}>+91 7249398052</p>
              </div>
            </a>
          </div>
          <div className="flex gap-6 justify-center">
            <a
              href="https://linkedin.com/in/parthnaykude"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            >
              <Linkedin size={28} className="text-white" />
            </a>
            <a
              href="https://github.com/parthnaykude"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            >
              <Github size={28} className="text-white" />
            </a>
            <a
              href="https://leetcode.com/parthnaykude"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            >
              <Code size={28} className="text-white" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t ${borderClass} py-8 text-center ${tertiaryTextClass} transition-colors duration-500`}>
        <p>© 2026 Parth Naykude. Crafted with passion and code.</p>
      </footer>
    </div>
  );
};

export default Portfolio;