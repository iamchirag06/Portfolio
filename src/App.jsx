import React, { useEffect, useRef, useState } from "react";
import {
  personalData,
  skillCategories,
  projects,
  experience,
  certificates,
  achievements,
} from "./data";
import { ArrowUpRight, Download, Menu, Minus, Moon, Plus, Sun, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Stack" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

function App() {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const progressRef = useRef(null);
  const [isWide, setIsWide] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState(() => new Set([0, 1]));
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  // Apply theme to <html> on mount and whenever theme changes
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // Sync system color-scheme changes when no manual override is saved
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event) => {
      const saved = window.localStorage.getItem("theme");
      if (saved !== "light" && saved !== "dark") {
        setTheme(event.matches ? "dark" : "light");
      }
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("theme", next);
    setTheme(next);
  };

  // Measure header row width to switch between inline nav and popover menu
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastWidth = header.clientWidth;
    let frameId = 0;

    const measure = () => {
      const wasOpen = !isWide && menu.matches?.(":popover-open");
      header.classList.add("is-measuring", "is-wide");
      const fits = inner.scrollWidth <= inner.clientWidth;
      header.classList.toggle("is-wide", fits);
      setIsWide(fits);

      if (fits) {
        menu.removeAttribute("popover");
        setMenuOpen(false);
      } else {
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          menu.showPopover();
        }
      }

      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    measure();

    const observer = new ResizeObserver(() => {
      const currentWidth = header.clientWidth;
      const currentlyWide = header.classList.contains("is-wide");
      if (currentlyWide || currentWidth > lastWidth) {
        measure();
      }
      lastWidth = currentWidth;
    });

    observer.observe(header);
    observer.observe(menu);

    const handleToggle = (event) => {
      setMenuOpen(event.newState === "open");
    };
    menu.addEventListener("toggle", handleToggle);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      menu.removeEventListener("toggle", handleToggle);
    };
  }, [isWide]);

  // Scrollspy aria-current sync (native scroll-target-group with IntersectionObserver fallback)
  useEffect(() => {
    const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!navLinks.length || !sections.length) return;

    if (CSS.supports("scroll-target-group", "auto")) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector(".site-nav a:target-current");
        navLinks.forEach((link) => {
          link.setAttribute("aria-current", link === currentLink ? "true" : "false");
        });
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
      return () => document.removeEventListener("scrollend", syncAriaCurrent);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const isActive = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("target-current", isActive);
              link.setAttribute("aria-current", String(isActive));
            });
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Scroll progress & section reveal fallbacks when CSS scroll-driven animations are unsupported
  useEffect(() => {
    const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!prefersMotion) return;

    const cleanups = [];

    if (!CSS.supports("animation-timeline", "scroll()") && progressRef.current) {
      const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${ratio})`;
        }
      };
      updateProgress();
      window.addEventListener("scroll", updateProgress, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", updateProgress));
    }

    document.documentElement.classList.add("js-reveal-ready", "stagger-ready");
    const targets = Array.from(document.querySelectorAll(".section-reveal, .rule-reveal"));
    const staggerItems = Array.from(document.querySelectorAll(".stagger-item"));

    const markVisibleIfInView = (el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        el.classList.add("is-visible");
        return true;
      }
      return false;
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0 }
    );
    targets.forEach((el) => {
      if (!markVisibleIfInView(el)) {
        revealObserver.observe(el);
      }
    });

    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            staggerObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0 }
    );
    staggerItems.forEach((el) => {
      if (!markVisibleIfInView(el)) {
        staggerObserver.observe(el);
      }
    });

    cleanups.push(() => {
      revealObserver.disconnect();
      staggerObserver.disconnect();
      document.documentElement.classList.remove("js-reveal-ready", "stagger-ready");
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  const closeMenu = () => {
    const menu = menuRef.current;
    if (menu && typeof menu.hidePopover === "function" && menu.matches?.(":popover-open")) {
      menu.hidePopover();
    }
    setMenuOpen(false);
  };

  const toggleProject = (index) => {
    setExpandedProjects((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const emailAddress = personalData.links.email.replace("mailto:", "");

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Hairline Scroll Progress */}
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      {/* Sticky Minimal Header */}
      <header
        ref={headerRef}
        className={`site-header ${isWide ? "is-wide" : ""} sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]/90 backdrop-blur-md`}
      >
        <div
          ref={innerRef}
          className="header-inner mx-auto flex max-w-5xl items-center justify-between gap-6 px-5 py-4 sm:px-8"
        >
          <a
            href="#top"
            className="flex items-baseline gap-3 text-base font-semibold tracking-tight text-[var(--ink)]"
          >
            <span>{personalData.name}</span>
            <span className="font-mono-label hidden text-xs font-normal text-[var(--ink-subtle)] sm:inline">
              {personalData.location}
            </span>
          </a>

          <div className="flex items-center gap-3 sm:gap-5">
            <nav className="site-nav" aria-label="Primary">
              <button
                type="button"
                className="menu-button inline-flex items-center gap-2 rounded border border-[var(--rule)] bg-[var(--surface-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink-muted)]"
                popoverTarget="site-menu"
                popoverTargetAction="toggle"
                aria-controls="site-menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? (
                  <X size={16} aria-hidden="true" />
                ) : (
                  <Menu size={16} aria-hidden="true" />
                )}
                <span>Menu</span>
              </button>

              <ul id="site-menu" ref={menuRef} className="site-menu">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="block rounded px-2.5 py-1.5 text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] md:px-0 md:py-0"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              {theme === "dark" ? (
                <Sun size={15} aria-hidden="true" />
              ) : (
                <Moon size={15} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Editorial Hero */}
        <section className="border-b border-[var(--rule)] pb-14 pt-14 sm:pb-20 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="hero-stagger-1 mb-8 flex items-center gap-2.5">
                <span
                  className="status-dot-pulse inline-block h-2 w-2 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="font-mono-label text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  {personalData.education} · Available for internships
                </span>
              </div>

              <h1 className="hero-stagger-2 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
                Backend architecture,{" "}
                <span className="font-serif-display font-normal italic text-[var(--accent)]">
                  distributed systems
                </span>
                , and full-stack software.
              </h1>
            </div>

            {/* Minimal Architectural Schematic */}
            <div className="hero-stagger-3 hidden md:col-span-4 md:flex md:justify-end" aria-hidden="true">
              <svg
                viewBox="0 0 260 200"
                className="w-full max-w-[260px] overflow-visible text-[var(--rule)]"
                fill="none"
              >
                {/* Subtle drafting grid */}
                <line x1="20" y1="40" x2="240" y2="40" stroke="currentColor" strokeDasharray="2 4" />
                <line x1="20" y1="100" x2="240" y2="100" stroke="currentColor" strokeDasharray="2 4" />
                <line x1="20" y1="160" x2="240" y2="160" stroke="currentColor" strokeDasharray="2 4" />

                {/* Static bus paths */}
                <path
                  d="M 40 40 L 130 40 L 130 100 L 220 100"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <path
                  d="M 40 160 L 130 160 L 130 100"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <path
                  d="M 130 100 L 130 160 L 220 160"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />

                {/* Animated signal pulses */}
                <path
                  d="M 40 40 L 130 40 L 130 100 L 220 100"
                  stroke="var(--accent)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  className="schematic-pulse-path"
                />
                <path
                  d="M 40 160 L 130 160 L 130 100 L 220 100"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="schematic-pulse-path-delayed"
                />

                {/* Nodes */}
                <rect x="28" y="28" width="24" height="24" rx="4" fill="var(--surface-elevated)" stroke="currentColor" strokeWidth="1.25" />
                <circle cx="40" cy="40" r="3" fill="var(--ink-subtle)" />

                <rect x="28" y="148" width="24" height="24" rx="4" fill="var(--surface-elevated)" stroke="currentColor" strokeWidth="1.25" />
                <circle cx="40" cy="160" r="3" fill="var(--ink-subtle)" />

                <rect x="116" y="86" width="28" height="28" rx="4" fill="var(--surface-elevated)" stroke="var(--ink-muted)" strokeWidth="1.25" />
                <circle cx="130" cy="100" r="3.5" fill="var(--accent)" className="schematic-node-active" />

                <rect x="208" y="88" width="24" height="24" rx="4" fill="var(--surface-elevated)" stroke="currentColor" strokeWidth="1.25" />
                <circle cx="220" cy="100" r="3" fill="var(--ink-subtle)" />

                <rect x="208" y="148" width="24" height="24" rx="4" fill="var(--surface-elevated)" stroke="currentColor" strokeWidth="1.25" />
                <circle cx="220" cy="160" r="3" fill="var(--ink-subtle)" />

                {/* Micro monospace labels */}
                <text x="40" y="19" textAnchor="middle" fill="var(--ink-subtle)" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  CLIENT
                </text>
                <text x="130" y="77" textAnchor="middle" fill="var(--ink-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  CORE API
                </text>
                <text x="220" y="79" textAnchor="middle" fill="var(--ink-subtle)" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  STORE
                </text>
                <text x="40" y="186" textAnchor="middle" fill="var(--ink-subtle)" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  WORKER
                </text>
                <text x="220" y="186" textAnchor="middle" fill="var(--ink-subtle)" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  QUEUE
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-10 grid gap-8 border-t border-[var(--rule)] pt-8 md:grid-cols-12 md:gap-10">
            <div className="hero-stagger-3 md:col-span-7">
              <p className="max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                I&apos;m {personalData.name}, a{" "}
                <span className="font-medium text-[var(--ink)]">
                  {personalData.role.trim()}
                </span>{" "}
                based in {personalData.location}. {personalData.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={personalData.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button inline-flex items-center gap-2 rounded px-4 py-2.5 text-sm font-medium"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Resume (PDF)</span>
                </a>
                <a
                  href={personalData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} className="link-arrow" aria-hidden="true" />
                </a>
                <a
                  href={personalData.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} className="link-arrow" aria-hidden="true" />
                </a>
                <a
                  href={personalData.links.email}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
                >
                  <span>{emailAddress}</span>
                </a>
              </div>
            </div>

            <dl className="hero-stagger-4 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--rule)] pt-6 text-sm md:col-span-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div className="col-span-2">
                <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  Education
                </dt>
                <dd className="mt-1 font-medium text-[var(--ink)]">
                  {personalData.university}
                </dd>
                <dd className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  {personalData.education} · CGPA {personalData.cgpa}
                </dd>
              </div>
              <div>
                <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  Primary Focus
                </dt>
                <dd className="mt-1 font-medium text-[var(--ink)]">
                  Java, Spring Boot, APIs
                </dd>
              </div>
              <div>
                <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  Community
                </dt>
                <dd className="mt-1 font-medium text-[var(--ink)]">
                  Co-Lead, SDIET TECHIES
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  Relevant Coursework
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {personalData.coursework.join(" · ")}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Selected Projects */}
        <section
          id="projects"
          tabIndex={-1}
          className="section-reveal border-b border-[var(--rule)] py-16 sm:py-20 focus:outline-none"
        >
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs uppercase tracking-wider text-[var(--accent)]">
                01 / Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Projects &amp; Systems
              </h2>
            </div>
            <p className="text-sm text-[var(--ink-muted)]">
              {projects.length} shipped projects — click any row to inspect architecture notes.
            </p>
          </div>

          <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {projects.map((project, index) => {
              const isExpanded = expandedProjects.has(index);
              const num = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={project.title}
                  className="editorial-row stagger-item py-7 sm:py-9"
                  style={{ "--stagger": index }}
                >
                  <div className="grid gap-4 md:grid-cols-12 md:gap-8">
                    <div className="flex flex-col gap-1 md:col-span-4 md:block">
                      <span className="font-mono-label text-xs text-[var(--ink-subtle)]">
                        {num}
                      </span>
                      <h3 className="row-title mt-1 text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                        {project.title}
                      </h3>
                      <div className="mt-3 hidden flex-wrap gap-3 md:flex">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 hover:decoration-[var(--accent)]"
                          >
                            <span>Source</span>
                            <ArrowUpRight size={13} className="link-arrow" aria-hidden="true" />
                          </a>
                        )}
                        {project.live && project.live !== project.github && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight size={13} className="link-arrow" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="md:col-span-8">
                      <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                        {project.desc}
                      </p>

                      {/* Tech stack */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="tech-pill font-mono-label rounded border border-[var(--rule)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                        {project.features && project.features.length > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleProject(index)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                          >
                            {isExpanded ? (
                              <Minus size={14} aria-hidden="true" />
                            ) : (
                              <Plus size={14} aria-hidden="true" />
                            )}
                            <span>
                              {isExpanded ? "Hide architecture notes" : "Architecture notes"}
                            </span>
                          </button>
                        )}

                        <div className="flex gap-4 md:hidden">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4"
                            >
                              <span>Source</span>
                              <ArrowUpRight size={13} className="link-arrow" aria-hidden="true" />
                            </a>
                          )}
                          {project.live && project.live !== project.github && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight size={13} className="link-arrow" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>

                      {project.features && (
                        <div className="notes-panel" data-open={isExpanded ? "true" : "false"}>
                          <div className="notes-panel-inner">
                            <ul className="mt-4 space-y-2 border-l-2 border-[var(--rule)] pl-4">
                              {project.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="text-sm leading-relaxed text-[var(--ink-muted)]"
                                >
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          tabIndex={-1}
          className="section-reveal border-b border-[var(--rule)] py-16 sm:py-20 focus:outline-none"
        >
          <div className="mb-10">
            <p className="font-mono-label text-xs uppercase tracking-wider text-[var(--accent)]">
              02 / Experience
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Roles &amp; Leadership
            </h2>
          </div>

          <div className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
            {experience.map((exp, index) => (
              <div
                key={`${exp.company}-${exp.role}`}
                className="stagger-item grid gap-4 py-8 md:grid-cols-12 md:gap-8"
                style={{ "--stagger": index }}
              >
                <div className="md:col-span-4">
                  <p className="font-mono-label text-xs text-[var(--ink-subtle)]">
                    {exp.duration}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-[var(--ink)]">
                    {exp.company.replace(/\s+/g, " ").trim()}
                  </h3>
                  <p className="text-sm font-medium text-[var(--accent)]">{exp.role}</p>
                </div>

                <div className="md:col-span-8">
                  <ul className="space-y-2.5">
                    {exp.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--ink-subtle)]"
                          aria-hidden="true"
                        />
                        <span>{detail.replace(/\s+/g, " ").trim()}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tech.map((item) => (
                      <span
                        key={item}
                        className="font-mono-label rounded border border-[var(--rule)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Stack */}
        <section
          id="skills"
          tabIndex={-1}
          className="section-reveal border-b border-[var(--rule)] py-16 sm:py-20 focus:outline-none"
        >
          <div className="mb-10">
            <p className="font-mono-label text-xs uppercase tracking-wider text-[var(--accent)]">
              03 / Technical Stack
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Tools &amp; Technologies
            </h2>
          </div>

          <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {skillCategories.map((group, index) => (
              <div
                key={group.category}
                className="stagger-item grid gap-3 py-5 md:grid-cols-12 md:items-baseline md:gap-8"
                style={{ "--stagger": index }}
              >
                <h3 className="font-mono-label text-xs uppercase tracking-wider text-[var(--ink-subtle)] md:col-span-4">
                  {group.category}
                </h3>

                <ul className="flex flex-wrap gap-2.5 md:col-span-8">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="tech-pill group inline-flex items-center gap-2 rounded-md border border-[var(--rule)] bg-[var(--surface-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink)]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--ink-subtle)] transition-colors group-hover:bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section
          id="certificates"
          tabIndex={-1}
          className="section-reveal border-b border-[var(--rule)] py-16 sm:py-20 focus:outline-none"
        >
          <div className="mb-10">
            <p className="font-mono-label text-xs uppercase tracking-wider text-[var(--accent)]">
              04 / Credentials
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Certificates &amp; Achievements
            </h2>
          </div>

          <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {certificates.map((cert, index) => (
              <div
                key={cert.title}
                className="stagger-item flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center sm:gap-6"
                style={{ "--stagger": index }}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="font-mono-label w-28 shrink-0 text-xs text-[var(--ink-subtle)]">
                    {cert.date}
                  </span>
                  <h3 className="text-base font-medium text-[var(--ink)]">{cert.title}</h3>
                  <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                    · {cert.issuer}
                  </span>
                </div>

                {cert.file && (
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 hover:decoration-[var(--accent)]"
                  >
                    <span>View PDF</span>
                    <ArrowUpRight size={13} className="link-arrow" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="font-mono-label mb-4 text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
              Hackathons &amp; Recognition
            </h3>
            <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {achievements.map((item, index) => (
                <div
                  key={item.title}
                  className="stagger-item flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center sm:gap-6"
                  style={{ "--stagger": index }}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="font-mono-label w-28 shrink-0 text-xs text-[var(--ink-subtle)]">
                      {item.date}
                    </span>
                    <span className="text-base font-medium text-[var(--ink)]">{item.title}</span>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                    {item.venue}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          tabIndex={-1}
          className="section-reveal py-16 sm:py-24 focus:outline-none"
        >
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono-label text-xs uppercase tracking-wider text-[var(--accent)]">
                05 / Contact
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Let&apos;s build something{" "}
                <span className="font-serif-display font-normal italic text-[var(--accent)]">
                  reliable
                </span>
                .
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                Open to backend engineering internships, full-stack roles, and technical
                collaborations.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">
              <a
                href={personalData.links.email}
                className="cta-button inline-flex items-center gap-2 rounded px-5 py-3 text-sm font-medium"
              >
                <span>{emailAddress}</span>
                <ArrowUpRight size={15} className="link-arrow" aria-hidden="true" />
              </a>
              <a
                href={`tel:${personalData.phone.replace(/\s+/g, "")}`}
                className="font-mono-label text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                {personalData.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--rule)] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-8">
          <p className="font-mono-label">© 2026 {personalData.name}</p>
          <div className="flex gap-6">
            <a
              href={personalData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              GitHub
            </a>
            <a
              href={personalData.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              LinkedIn
            </a>
            <a href={personalData.links.email} className="hover:text-[var(--ink)]">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
