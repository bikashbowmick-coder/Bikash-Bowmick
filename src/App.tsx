import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowUp,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Target,
  Wrench,
} from 'lucide-react';
import { StickyHeader } from './components/StickyHeader';
import {
  Language,
  NAV_ITEMS,
  PORTFOLIO_SECTIONS,
  ThemeMode,
} from './data/portfolioContent';

const STORAGE_KEYS = {
  theme: 'bb_portfolio_theme',
  lang: 'bb_portfolio_lang',
} as const;

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('home');

  const content = PORTFOLIO_SECTIONS[language];

  // Sync theme attribute, Tailwind dark class, and localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [theme]);

  // Sync document language attribute and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, language);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [language]);

  // Active-section scrollspy using IntersectionObserver + top/bottom boundary checks
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = '';
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));

    const handleBoundaryScroll = () => {
      if (window.scrollY < 48) {
        setActiveSection('home');
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleBoundaryScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleBoundaryScroll);
    };
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    setActiveSection(sectionId);
    window.history.replaceState(null, '', `#${sectionId}`);
  }, []);

  const handleThemeToggle = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--color-surface-page)',
        color: 'var(--color-text-primary)',
      }}
    >
      <StickyHeader
        language={language}
        theme={theme}
        activeSection={activeSection}
        onLanguageChange={setLanguage}
        onThemeToggle={handleThemeToggle}
        onNavigateSection={handleNavigateSection}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* 1. Hero Section */}
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
          style={{
            background: 'var(--grad-surface-hero)',
            borderBottom: '1px solid var(--color-border-subtle)',
          }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p
                className="inline-flex items-center gap-2 text-sm font-medium"
                style={{ color: 'var(--color-text-link)' }}
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{content.hero.location}</span>
              </p>

              <h1
                id="hero-heading"
                className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem]"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-text-primary)',
                }}
              >
                {content.hero.name}
              </h1>

              <p
                className="mt-4 text-lg font-medium sm:text-xl"
                style={{ color: 'var(--color-text-accent)' }}
              >
                {content.hero.title}
              </p>

              <p
                className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {content.hero.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigateSection('about');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] px-5 py-2.5 text-sm font-semibold transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--color-action-primary-bg)',
                    color: 'var(--color-action-primary-text)',
                  }}
                >
                  {content.hero.ctaAbout}
                </a>

                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigateSection('projects');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] px-5 py-2.5 text-sm font-semibold transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--color-action-secondary-bg)',
                    color: 'var(--color-action-secondary-text)',
                    border: '1px solid var(--color-border-default)',
                  }}
                >
                  {content.hero.ctaProjects}
                </a>
              </div>

              <p className="mt-6 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {content.hero.socialPendingNote}
              </p>
            </div>
          </div>
        </section>

        {/* 2. About Me */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="py-16 sm:py-20"
          style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h2
              id="about-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.about.heading}
            </h2>

            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                {content.about.bio.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                <div
                  className="rounded-xl p-5"
                  style={{
                    backgroundColor: 'var(--color-surface-raised)',
                    border: '1px solid var(--color-border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <Target
                      className="h-5 w-5 shrink-0"
                      style={{ color: 'var(--color-text-link)' }}
                      aria-hidden="true"
                    />
                    <h3
                      className="text-sm font-semibold"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {content.about.primaryGoalLabel}
                    </h3>
                  </div>
                  <p
                    className="mt-2 text-base font-semibold"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {content.about.primaryGoalValue}
                  </p>
                </div>

                <div
                  className="rounded-xl p-5"
                  style={{
                    backgroundColor: 'var(--color-surface-raised)',
                    border: '1px solid var(--color-border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <Code2
                      className="h-5 w-5 shrink-0"
                      style={{ color: 'var(--color-text-accent)' }}
                      aria-hidden="true"
                    />
                    <h3
                      className="text-sm font-semibold"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {content.about.secondaryGoalLabel}
                    </h3>
                  </div>
                  <p
                    className="mt-2 text-base font-semibold"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {content.about.secondaryGoalValue}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Education */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="py-16 sm:py-20"
          style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h2
              id="education-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.education.heading}
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {content.education.records.map((record) => {
                const isCurrent = record.statusType === 'current';
                return (
                  <article
                    key={record.qualification}
                    className="flex flex-col justify-between rounded-xl p-6"
                    style={{
                      backgroundColor: 'var(--color-surface-raised)',
                      border: '1px solid var(--color-border-subtle)',
                    }}
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <span
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: 'var(--color-surface-overlay)',
                            color: 'var(--color-text-link)',
                          }}
                        >
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <span
                          className="inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold"
                          style={{
                            backgroundColor: isCurrent
                              ? 'var(--color-status-current-bg)'
                              : 'var(--color-status-completed-bg)',
                            color: isCurrent
                              ? 'var(--color-status-current-text)'
                              : 'var(--color-status-completed-text)',
                            border: `1px solid ${
                              isCurrent
                                ? 'var(--color-status-current-border)'
                                : 'var(--color-status-completed-border)'
                            }`,
                          }}
                        >
                          {record.status}
                        </span>
                      </div>

                      <h3
                        className="mt-4 text-lg font-bold"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        {record.qualification}
                      </h3>
                      <p
                        className="mt-1 text-sm font-medium"
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        {record.institution}
                      </p>
                    </div>

                    <p
                      className="mt-4 pt-3 text-sm"
                      style={{
                        color: 'var(--color-text-muted)',
                        borderTop: '1px solid var(--color-border-subtle)',
                      }}
                    >
                      {record.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Experience */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="py-16 sm:py-20"
          style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h2
              id="experience-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.experience.heading}
            </h2>

            <article
              className="mt-8 rounded-xl p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--color-surface-raised)',
                border: '1px solid var(--color-border-subtle)',
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--color-surface-overlay)',
                      color: 'var(--color-text-link)',
                    }}
                  >
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3
                      className="text-xl font-bold"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      {content.experience.designation}
                    </h3>
                    <p
                      className="mt-0.5 text-base font-semibold"
                      style={{ color: 'var(--color-text-link)' }}
                    >
                      {content.experience.company}
                    </p>
                    <p className="mt-1.5 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                      {content.experience.meta}
                    </p>
                  </div>
                </div>

                <span
                  className="inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--color-status-current-bg)',
                    color: 'var(--color-status-current-text)',
                    border: '1px solid var(--color-status-current-border)',
                  }}
                >
                  {content.experience.status}
                </span>
              </div>

              <div
                className="mt-6 pt-5"
                style={{ borderTop: '1px solid var(--color-border-subtle)' }}
              >
                <h4
                  className="text-sm font-semibold"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  {content.experience.responsibilitiesTitle}
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {content.experience.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm"
                      style={{ color: 'var(--color-text-secondary)' }}
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--color-text-link)' }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </section>

        {/* 5. Skills */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="py-16 sm:py-20"
          style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h2
              id="skills-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.skills.heading}
            </h2>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div
                className="rounded-xl p-6"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <Wrench
                    className="h-5 w-5"
                    style={{ color: 'var(--color-text-link)' }}
                    aria-hidden="true"
                  />
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {content.skills.ieTitle}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {content.skills.ieSkills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg px-3 py-1.5 text-sm font-medium"
                      style={{
                        backgroundColor: 'var(--color-surface-overlay)',
                        color: 'var(--color-text-primary)',
                        border: '1px solid var(--color-border-subtle)',
                      }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-xl p-6"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <Code2
                    className="h-5 w-5"
                    style={{ color: 'var(--color-text-accent)' }}
                    aria-hidden="true"
                  />
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {content.skills.techTitle}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {content.skills.techSkills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg px-3 py-1.5 text-sm font-medium"
                      style={{
                        backgroundColor: 'var(--color-surface-overlay)',
                        color: 'var(--color-text-primary)',
                        border: '1px solid var(--color-border-subtle)',
                      }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Projects */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="py-16 sm:py-20"
          style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.projects.heading}
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {content.projects.items.map((project) => (
                <article
                  key={project.name}
                  className="flex flex-col rounded-xl p-6"
                  style={{
                    backgroundColor: 'var(--color-surface-raised)',
                    border: '1px solid var(--color-border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: 'var(--color-surface-overlay)',
                        color: 'var(--color-text-link)',
                      }}
                    >
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3
                    className="mt-4 text-lg font-bold"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {project.name}
                  </h3>

                  <p
                    className="mt-2 flex-1 text-sm leading-relaxed"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {project.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Training & Membership */}
        <section
          id="training-membership"
          aria-labelledby="training-membership-heading"
          className="py-16 sm:py-20"
          style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h2
              id="training-membership-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.trainingMembership.heading}
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {/* Training */}
              <article
                className="flex flex-col justify-between rounded-xl p-6"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: 'var(--color-surface-overlay)',
                        color: 'var(--color-text-accent)',
                      }}
                    >
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className="inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--color-status-unconfirmed-bg)',
                        color: 'var(--color-status-unconfirmed-text)',
                        border: '1px solid var(--color-status-unconfirmed-border)',
                      }}
                    >
                      {content.trainingMembership.certStatus}
                    </span>
                  </div>

                  <p
                    className="mt-4 text-xs font-semibold"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {content.trainingMembership.trainingTitle}
                  </p>
                  <h3
                    className="mt-1 text-lg font-bold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {content.trainingMembership.course}
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    {content.trainingMembership.platform}
                  </p>
                </div>

                <div
                  className="mt-5 pt-4"
                  style={{ borderTop: '1px solid var(--color-border-subtle)' }}
                >
                  <a
                    href={content.trainingMembership.platformUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold"
                    style={{ color: 'var(--color-text-link)' }}
                  >
                    <span>{content.trainingMembership.platform}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Membership */}
              <article
                className="flex flex-col justify-between rounded-xl p-6"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: 'var(--color-surface-overlay)',
                        color: 'var(--color-text-link)',
                      }}
                    >
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className="inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--color-status-completed-bg)',
                        color: 'var(--color-status-completed-text)',
                        border: '1px solid var(--color-status-completed-border)',
                      }}
                    >
                      {content.trainingMembership.membershipStatus}
                    </span>
                  </div>

                  <p
                    className="mt-4 text-xs font-semibold"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {content.trainingMembership.membershipTitle}
                  </p>
                  <h3
                    className="mt-1 text-lg font-bold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {content.trainingMembership.organization}
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    {content.trainingMembership.membershipType}
                  </p>
                </div>

                <div
                  className="mt-5 pt-4"
                  style={{ borderTop: '1px solid var(--color-border-subtle)' }}
                >
                  <a
                    href={content.trainingMembership.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold"
                    style={{ color: 'var(--color-text-link)' }}
                  >
                    <span>{content.trainingMembership.visitPortal}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 8. Contact */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h2
              id="contact-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.contact.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-base" style={{ color: 'var(--color-text-secondary)' }}>
              {content.contact.subtitle}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href="mailto:bikash.ie.bd@gmail.com"
                className="flex min-h-[44px] flex-col rounded-xl p-5 transition-colors duration-150"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  <Mail className="h-4 w-4" style={{ color: 'var(--color-text-link)' }} aria-hidden="true" />
                  {content.contact.emailLabel}
                </span>
                <span
                  className="mt-2 break-all text-sm font-semibold"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  bikash.ie.bd@gmail.com
                </span>
              </a>

              <a
                href="tel:+8801862978128"
                className="flex min-h-[44px] flex-col rounded-xl p-5 transition-colors duration-150"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  <Phone className="h-4 w-4" style={{ color: 'var(--color-text-link)' }} aria-hidden="true" />
                  {content.contact.phoneLabel}
                </span>
                <span
                  className="mt-2 text-sm font-semibold"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  01862978128
                </span>
              </a>

              <a
                href="https://wa.me/8801862978128"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] flex-col rounded-xl p-5 transition-colors duration-150"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  <MessageCircle className="h-4 w-4" style={{ color: 'var(--color-text-link)' }} aria-hidden="true" />
                  {content.contact.whatsappLabel}
                </span>
                <span
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: 'var(--color-text-link)' }}
                >
                  <span>{content.contact.whatsappAction}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <div
                className="flex flex-col rounded-xl p-5"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  <MapPin className="h-4 w-4" style={{ color: 'var(--color-text-link)' }} aria-hidden="true" />
                  {content.contact.locationLabel}
                </span>
                <span
                  className="mt-2 text-sm font-semibold"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  {content.contact.locationValue}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="py-6"
        style={{
          backgroundColor: 'var(--color-surface-raised)',
          borderTop: '1px solid var(--color-border-subtle)',
        }}
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            © {language === 'bn' ? '২০২৬ বিকাশ ভৌমিক' : '2026 Bikash Bowmick'}
          </p>

          <button
            type="button"
            onClick={() => handleNavigateSection('home')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-4 text-sm font-medium transition-colors duration-150 cursor-pointer"
            style={{
              backgroundColor: 'var(--color-action-secondary-bg)',
              color: 'var(--color-action-secondary-text)',
              border: '1px solid var(--color-border-default)',
            }}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>{content.contact.backToTop}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
