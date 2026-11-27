import React, { useState, useEffect } from "react";
import { personalData, skills, projects, experience, certificates } from "./data";
import "./styles/animations.css";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Terminal,
  Download,
  ChevronRight,
  Sparkles,
  FolderGit2,
  Award,
  Menu,
  X,
} from "lucide-react";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/95 backdrop-blur-md" : "bg-black/80 backdrop-blur-md"
      } border-b border-gray-800`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Terminal className="text-blue-400" size={20} />
            <span className="font-mono text-lg font-bold">Portfolio</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6 items-center">
            <a href="#skills" className="hover:text-blue-400 transition">
              Skills
            </a>
            <a href="#experience" className="hover:text-blue-400 transition">
              Experience
            </a>
            <a href="#projects" className="hover:text-blue-400 transition">
              Projects
            </a>
            <a href="#certificates" className="hover:text-blue-400 transition">
              Certificates
            </a>
            <a
              href={personalData.links.email}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-blue-400 transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800 animate-fade-in">
            <div className="flex flex-col px-4 py-6 space-y-4">
              <a
                href="#skills"
                className="hover:text-blue-400 transition py-2"
                onClick={closeMenu}
              >
                Skills
              </a>
              <a
                href="#experience"
                className="hover:text-blue-400 transition py-2"
                onClick={closeMenu}
              >
                Experience
              </a>
              <a
                href="#projects"
                className="hover:text-blue-400 transition py-2"
                onClick={closeMenu}
              >
                Projects
              </a>
              <a
                href="#certificates"
                className="hover:text-blue-400 transition py-2"
                onClick={closeMenu}
              >
                Certificates
              </a>
              <a
                href={personalData.links.email}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg transition text-center"
                onClick={closeMenu}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
          <div className="flex-1 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 text-blue-400 bg-blue-900/20 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
              <Sparkles size={16} />
              <span className="font-mono text-xs sm:text-sm">
                Available for Internship
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
              Hi, I'm{" "}
              <span className="text-blue-400">
                {personalData.name.split(" ")[0]}
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-400 mb-4 sm:mb-6">
              {personalData.role}
            </h2>

            <p className="text-gray-300 text-base sm:text-lg mb-8 sm:mb-10 max-w-2xl">
              {personalData.bio}
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href={personalData.links.github}
                className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 px-6 py-3 rounded-lg transition"
              >
                <Github size={20} />
                GitHub
              </a>
              <a
                href={personalData.links.linkedin}
                className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 px-6 py-3 rounded-lg transition"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href={personalData.links.resume}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
              >
                <Download size={20} />
                Resume
              </a>
            </div>
          </div>

          <div className="w-full md:w-2/5">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <pre className="text-xs sm:text-sm text-gray-300 font-mono overflow-x-auto">
                {`// About Me
const developer = {
  name: "${personalData.name}",
  education: "${personalData.education}",
  location: "${personalData.location}",
  role: "${personalData.role}",
  skills: ${skills.length}+ technologies
};`}
              </pre>
            </div>
          </div>
        </div>
      </section>
      
      {/* Skills Section */}
      <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 animate-fade-in-up">
          <span className="text-blue-400">#</span> Technical Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-lg p-3 sm:p-4 flex flex-col items-center justify-center hover:border-blue-500 hover:scale-105 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-3xl sm:text-4xl mb-2">{skill.icon}</div>
              <h3 className="font-semibold text-center text-sm sm:text-base">{skill.name}</h3>
            </div>
          ))}
        </div>
      </section>
      
      {/* Experience Section */}
      <section
        id="experience"
        className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto bg-gray-900/50"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 animate-fade-in-up">
          <span className="text-blue-400">#</span> Experience
        </h2>

        <div className="space-y-6 sm:space-y-8">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6 hover:border-blue-500 hover:scale-[1.02] transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">{exp.company}</h3>
                  <p className="text-blue-400 font-mono text-sm sm:text-base">{exp.role}</p>
                </div>
                <span className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-xs sm:text-sm w-fit">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-2 mb-4 sm:mb-6">
                {exp.details.map((detail, i) => (
                  <li key={i} className="text-gray-300 flex items-start text-sm sm:text-base">
                    <span className="text-blue-400 mr-2 mt-1 flex-shrink-0">▸</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    
      {/* Projects Section */}
      <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 animate-fade-in-up">
          <span className="text-blue-400">#</span> Projects
        </h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6 hover:border-blue-500 hover:scale-[1.02] transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="text-blue-400 text-3xl">📁</div>
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition"
                      title="View on GitHub"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-400 transition"
                      title="Live Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-2 group-hover:text-blue-400 transition">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">{project.desc}</p>

              {/* Features list */}
              {project.features && (
                <ul className="mb-3 sm:mb-4 space-y-1">
                  {project.features.slice(0, 4).map((feature, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm text-gray-400 flex items-start"
                    >
                      <span className="text-blue-400 mr-2 mt-0.5 flex-shrink-0">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Live demo link button */}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
      {/* Certificates Section */}
      <section id="certificates" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 animate-fade-in-up">
          <span className="text-blue-400">#</span> Certificates
        </h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6 hover:border-blue-500 hover:scale-[1.02] transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="text-blue-400 text-3xl">
                  <Award size={32} />
                </div>
                {cert.file && (
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition"
                    title="View Certificate"
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-2 group-hover:text-blue-400 transition">
                {cert.title}
              </h3>

              <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">
                {cert.issuer}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full">
                  {cert.date}
                </span>
              </div>

              {cert.file && (
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium mt-4"
                >
                  <ExternalLink size={16} />
                  View Certificate
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
      {/* Contact Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Get In Touch</h2>
          <p className="text-gray-300 mb-8 sm:mb-10 max-w-2xl mx-auto text-sm sm:text-base px-4">
            I'm always open to discussing new opportunities, interesting
            projects, or just chatting about tech!
          </p>
          <a
            href={personalData.links.email}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition hover:scale-105"
          >
            <Mail size={20} />
            Say Hello
            <ChevronRight size={20} />
          </a>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 sm:py-8 px-4 sm:px-6 text-center text-gray-400">
        <p className="text-sm sm:text-base">© 2026 {personalData.name}. Built with ❤️ by Chirag Singh</p>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-4">
          <a
            href={personalData.links.github}
            className="hover:text-white transition"
          >
            GitHub
          </a>
          <a
            href={personalData.links.linkedin}
            className="hover:text-white transition"
          >
            LinkedIn
          </a>
          <a
            href={personalData.links.email}
            className="hover:text-white transition"
          >
            Email
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
