"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useState } from "react";
import {
  ArrowRightIcon,
  BookIcon,
  GridIcon,
  HomeIcon,
  InfoIcon,
  LoginIcon,
  MoonIcon,
  PhoneIcon,
  RouteIcon,
  SparkIcon,
  SunIcon,
  UserPlusIcon,
} from "./ui/icons";
import { useTheme } from "./ui/use-theme";

const navItems = [
  { label: "Home", href: "#top", Icon: HomeIcon },
  { label: "Programs", href: "#categories", Icon: GridIcon },
  { label: "Why GoDomain", href: "#about", Icon: InfoIcon },
  { label: "Contact", href: "#cta", Icon: PhoneIcon },
];

const trustMarks = [
  "RoadCraft Academy",
  "TorqueLab Institute",
  "EngineEdge Campus",
  "DriveWorks School",
  "AutoMotion College",
];

const courseModes = [
  {
    id: "models",
    tab: "Driving Simulations",
    eyebrow: "Road practice in 3D",
    title:
      "Master road positioning, parking, and hazard awareness in guided 3D driving lessons.",
    description:
      "Learners can inspect the road layout, follow cockpit prompts, and understand safe driving sequences before they enter the practical yard.",
    prompt:
      "Show me the safest lane choice and mirror routine before entering the roundabout.",
    response:
      "GoDomain highlights the lane, mirror checks, speed control, and right-of-way routine step by step.",
    accent: "#ff7a59",
    panel:
      "linear-gradient(135deg, rgba(255,242,236,1) 0%, rgba(255,228,216,1) 100%)",
    stats: [
      ["28", "road scenarios"],
      ["94%", "lesson retention"],
    ],
    bullets: ["Parking bays", "Blind spots", "Junction flow"],
  },
  {
    id: "ai",
    tab: "Auto Systems AI",
    eyebrow: "Driving and workshop support",
    title:
      "Ask the AI tutor about road rules, engine systems, diagnostics, and workshop procedures.",
    description:
      "Learners and trainees can ask plain-language questions and get clear explanations on driving theory, automotive systems, and repair logic.",
    prompt:
      "Why does an engine misfire, and what checks should I perform first?",
    response:
      "The AI explains ignition, fuel, and compression checks, then links the answer back to the workshop notes and safety steps.",
    accent: "#4b67ff",
    panel:
      "linear-gradient(135deg, rgba(239,243,255,1) 0%, rgba(223,231,255,1) 100%)",
    stats: [
      ["24/7", "tutor access"],
      ["1 min", "average reply"],
    ],
    bullets: ["Fault tracing", "Road theory help", "Short summaries"],
  },
  {
    id: "quizzes",
    tab: "Assessment Drills",
    eyebrow: "Exam and workshop practice",
    title:
      "Use timed quizzes and fault-finding drills to strengthen driving theory and automotive engineering concepts.",
    description:
      "GoDomain turns each topic into repeatable assessment loops so revision stays active, measurable, and relevant to both classroom and workshop work.",
    prompt:
      "Give me a quick drill on hazard signs and brake-system faults before I finish this topic.",
    response:
      "The platform creates a short mixed assessment, marks weak areas instantly, and sends the learner back to the exact note or lab section.",
    accent: "#14b89a",
    panel:
      "linear-gradient(135deg, rgba(237,251,246,1) 0%, rgba(220,247,239,1) 100%)",
    stats: [
      ["420+", "question bank"],
      ["18", "mock sets"],
    ],
    bullets: ["Instant scoring", "Fault drills", "Exam pacing"],
  },
  {
    id: "notes",
    tab: "Workshop Notes",
    eyebrow: "Structured revision",
    title:
      "Study driving code, workshop safety, and vehicle systems with revision notes built for class and lab prep.",
    description:
      "The notes stay tied to the course flow so learners can move from the lesson into revision sheets on road rules, diagnostics, servicing, and safety.",
    prompt:
      "Open the notes for road markings, engine cooling, and workshop safety.",
    response:
      "GoDomain groups the notes by topic and unlocks them automatically when the learner finishes the matching lesson, lab, or quiz.",
    accent: "#f2ab2c",
    panel:
      "linear-gradient(135deg, rgba(255,248,229,1) 0%, rgba(255,239,198,1) 100%)",
    stats: [
      ["52+", "note sheets"],
      ["100%", "class aligned"],
    ],
    bullets: ["Road theory", "Vehicle systems", "Revision checkpoints"],
  },
];

const categories = [
  {
    title: "Road Signs",
    copy: "Memorize warning, regulatory, and guidance signs through visual drills and route practice.",
    surfaceLight: "#dff2ff",
    surfaceDark: "rgba(18, 35, 58, 0.95)",
    accent: "#3b82f6",
    mark: "RS",
  },
  {
    title: "Vehicle Controls",
    copy: "Understand pedals, steering, mirrors, warning lights, and cockpit controls in guided lessons.",
    surfaceLight: "#ffe7da",
    surfaceDark: "rgba(48, 29, 23, 0.95)",
    accent: "#ff7a59",
    mark: "VC",
  },
  {
    title: "Engine Diagnostics",
    copy: "Study combustion, cooling, fuel delivery, and step-by-step fault tracing routines.",
    surfaceLight: "#ebe4ff",
    surfaceDark: "rgba(29, 22, 53, 0.95)",
    accent: "#7158ff",
    mark: "ED",
  },
  {
    title: "Auto Electricals",
    copy: "Break down battery systems, charging faults, lighting circuits, and basic sensor checks.",
    surfaceLight: "#ffe8ef",
    surfaceDark: "rgba(49, 22, 34, 0.95)",
    accent: "#ef5d87",
    mark: "AE",
  },
  {
    title: "Workshop Safety",
    copy: "Learn PPE, tool handling, lifting points, fire response, and safe workshop routines.",
    surfaceLight: "#e4fbf5",
    surfaceDark: "rgba(18, 42, 37, 0.95)",
    accent: "#14b89a",
    mark: "WS",
  },
  {
    title: "Brakes and Transmission",
    copy: "Revise braking systems, clutch control, gear systems, and service procedures with confidence.",
    surfaceLight: "#fff3d9",
    surfaceDark: "rgba(51, 40, 17, 0.95)",
    accent: "#f2ab2c",
    mark: "BT",
  },
];

const advisorPoints = [
  "Driving simulations build road confidence before learners enter the practical yard.",
  "Automotive engineering modules connect theory lessons to real workshop systems.",
  "AI support helps with both road-test preparation and technical troubleshooting questions.",
  "Revision tools keep road rules, diagnostics, and service procedures easier to retain.",
];

const roadmap = [
  [
    "01",
    "Learn the road and the machine",
    "Study road signs, cockpit controls, workshop safety, and vehicle systems before practical work begins.",
  ],
  [
    "02",
    "Practice with guidance",
    "Use 3D lessons, AI explanations, and diagnostics walkthroughs to connect road theory with workshop understanding.",
  ],
  [
    "03",
    "Revise and qualify",
    "Finish with assessments, note sheets, and mock practice until both the driving and engineering topics feel stable.",
  ],
];

const courseModeIcons = {
  models: GridIcon,
  ai: SparkIcon,
  quizzes: RouteIcon,
  notes: BookIcon,
};

const lightSiteTheme = {
  "--site-foreground": "#050505",
  "--site-muted": "rgba(5,5,5,0.82)",
  "--site-muted-strong": "rgba(5,5,5,0.68)",
  "--site-surface": "rgba(255,255,255,0.92)",
  "--site-surface-strong": "#ffffff",
  "--site-border": "rgba(5,5,5,0.08)",
  "--site-border-soft": "rgba(5,5,5,0.1)",
  "--site-border-strong": "rgba(5,5,5,0.18)",
  "--site-button-border": "rgba(5,5,5,0.12)",
  "--site-hero-dark": "rgba(245,247,250,0.98)",
  "--site-primary": "#dbe8ff",
  "--site-primary-hover": "#cddfff",
  "--site-primary-shadow": "rgba(59,130,246,0.18)",
  "--site-panel-cool": "#eef5ff",
  "--site-panel-warm": "#fff5ea",
  "--site-panel-lilac": "#f4efff",
  "--site-shadow-soft": "rgba(17,24,39,0.08)",
  "--site-card-shadow": "0 22px 52px rgba(17,24,39,0.08)",
  "--site-hover-shadow": "0 28px 64px rgba(17,24,39,0.14)",
};

const darkSiteTheme = {
  "--site-foreground": "#ffffff",
  "--site-muted": "rgba(255,255,255,0.84)",
  "--site-muted-strong": "rgba(255,255,255,0.72)",
  "--site-surface": "rgba(8,18,33,0.88)",
  "--site-surface-strong": "rgba(16,27,46,0.96)",
  "--site-border": "rgba(206,221,255,0.12)",
  "--site-border-soft": "rgba(206,221,255,0.16)",
  "--site-border-strong": "rgba(255,255,255,0.24)",
  "--site-button-border": "rgba(206,221,255,0.16)",
  "--site-hero-dark": "rgba(14,24,40,0.98)",
  "--site-primary": "#2547a9",
  "--site-primary-hover": "#315ac8",
  "--site-primary-shadow": "rgba(37,71,169,0.28)",
  "--site-panel-cool": "rgba(19,31,55,0.97)",
  "--site-panel-warm": "rgba(45,31,19,0.95)",
  "--site-panel-lilac": "rgba(34,25,52,0.95)",
  "--site-shadow-soft": "rgba(0,0,0,0.24)",
  "--site-card-shadow": "0 24px 56px rgba(0,0,0,0.24)",
  "--site-hover-shadow": "0 32px 74px rgba(0,0,0,0.34)",
};

export default function Home() {
  const router = useRouter();
  const [activeMode, setActiveMode] = useState(courseModes[0].id);
  const { theme, setTheme } = useTheme();

  const rotateMode = useEffectEvent(() => {
    setActiveMode((current) => {
      const currentIndex = courseModes.findIndex((mode) => mode.id === current);
      const nextIndex = (currentIndex + 1) % courseModes.length;

      return courseModes[nextIndex].id;
    });
  });

  const handleAnchorClick = useEffectEvent((event, href) => {
    if (!href.startsWith("#")) {
      return;
    }

    const target = document.querySelector(href);

    if (!target) {
      return;
    }

    event.preventDefault();

    const startY = window.scrollY;
    const targetY = target.getBoundingClientRect().top + window.scrollY;
    const distance = targetY - startY;
    const duration = 360;
    const startTime = performance.now();

    const easeOutCubic = (progress) => 1 - (1 - progress) ** 3;

    const tick = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const nextY = startY + distance * easeOutCubic(progress);

      window.scrollTo(0, nextY);

      if (progress < 1) {
        window.requestAnimationFrame(tick);
        return;
      }

      window.history.replaceState(null, "", href);
    };

    window.requestAnimationFrame(tick);
  });

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get("code");

    if (!code) {
      return;
    }

    router.replace(`/api/auth/callback?${searchParams.toString()}`);
  }, [router]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      rotateMode();
    }, 5200);

    return () => clearInterval(intervalId);
  }, [rotateMode]);

  const activeLesson =
    courseModes.find((mode) => mode.id === activeMode) ?? courseModes[0];
  const siteTheme = theme === "dark" ? darkSiteTheme : lightSiteTheme;

  return (
    <main
      id="top"
      style={siteTheme}
      className="home-shell w-full min-h-screen overflow-hidden pb-12"
    >
      <header className="home-fade-up flex w-full items-center justify-between px-6 py-6 lg:px-8">
        <a
          href="#top"
          onClick={(event) => handleAnchorClick(event, "#top")}
          className="flex items-center gap-3"
        >
          <span className="home-card-strong flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-semibold text-[var(--site-foreground)]">
            G
          </span>
          <span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--site-muted-strong)]">
              Driving School and Automotive Engineering
            </span>
            <span className="block text-xl font-semibold text-[var(--site-foreground)]">
              GoDomain
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-[var(--site-muted)] md:flex">
          {navItems.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              onClick={(event) => handleAnchorClick(event, href)}
              className="home-nav-link inline-flex items-center gap-2 transition-colors hover:text-[var(--site-foreground)]"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
            className="home-button home-button-secondary inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light"
              ? <MoonIcon className="h-4 w-4 text-[var(--site-primary)]" />
              : <SunIcon className="h-4 w-4 text-[var(--site-primary)]" />}
            <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
          </button>
          <Link
            href="/auth"
            className="home-button home-button-secondary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold"
          >
            <LoginIcon className="h-4 w-4" />
            Log In
          </Link>
        </div>
      </header>

      <section className="grid w-full min-h-[calc(100vh-6.5rem)] gap-12 px-6 pb-14 pt-4 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:px-8 lg:pb-20 lg:pt-10">
        <div className="home-fade-up max-w-2xl">
          <span className="home-chip inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--site-muted-strong)]">
            <SparkIcon className="h-4 w-4 text-[#ff7a59]" />
            Start learning today
          </span>

          <h1 className="mt-8 max-w-xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-[var(--site-foreground)] sm:text-6xl lg:text-[4.5rem]">
            The smart platform for driving school and automotive engineering.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--site-muted)]">
            GoDomain helps learner drivers and automotive engineering trainees
            master road safety, vehicle systems, diagnostics, and workshop
            routines with guided simulations, AI tutoring, assessments, and
            revision notes in one platform.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/auth"
              className="home-button home-button-primary inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold"
            >
              <ArrowRightIcon className="h-4 w-4" />
              Get Started
            </Link>
            <Link
              href="/auth"
              className="home-button home-button-secondary inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold"
            >
              <InfoIcon className="h-4 w-4" />
              Learn More
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {courseModes.map((mode) => {
              const isActive = mode.id === activeLesson.id;
              const Icon = courseModeIcons[mode.id] ?? GridIcon;

              return (
                <Link
                  key={mode.id}
                  href="/auth"
                  className={`home-button inline-flex items-center px-4 py-3 text-sm font-semibold ${
                    isActive ? "home-button-primary" : "home-button-secondary"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {mode.tab}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="home-card home-fade-up-delay hero-mesh relative rounded-[38px] p-6 sm:p-7">
          <div
            className="absolute -right-12 top-4 h-44 w-44 rounded-full blur-3xl"
            style={{ backgroundColor: activeLesson.accent, opacity: 0.22 }}
          />
          <div className="absolute -left-10 bottom-6 h-36 w-36 rounded-full bg-[#dfe6ff] blur-3xl" />

          <div className="relative">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--site-muted-strong)]">
                  {activeLesson.eyebrow}
                </p>
                <h2 className="mt-3 max-w-md text-3xl font-semibold leading-tight text-[var(--site-foreground)]">
                  {activeLesson.title}
                </h2>
              </div>
              <span className="home-pill-contrast inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em]">
                <SparkIcon className="h-3.5 w-3.5" />
                GoDomain Live
              </span>
            </div>

            <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <article className="home-card-strong rounded-[30px] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-2 text-sm text-[var(--site-muted)]">
                      <BookIcon className="h-4 w-4" />
                      Featured lesson
                    </p>
                    <h3 className="mt-2 inline-flex items-center gap-2 text-2xl font-semibold">
                      <GridIcon className="h-5 w-5" />
                      {activeLesson.tab}
                    </h3>
                  </div>
                  <span className="home-pill-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--site-muted-strong)]">
                    Active
                  </span>
                </div>

                <div
                  className="module-board mt-5 h-64 rounded-[28px] p-5"
                  style={{ background: activeLesson.panel }}
                >
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[var(--site-surface-strong)] px-3 py-1 text-xs font-semibold text-[var(--site-foreground)] shadow-[0_12px_24px_rgba(26,39,75,0.1)]">
                    <RouteIcon className="h-3.5 w-3.5" />
                    Lesson map
                  </div>
                  <div
                    className="absolute left-[20%] top-[22%] rounded-2xl border border-transparent px-4 py-3 text-sm font-semibold text-[var(--site-foreground)] shadow-[0_18px_34px_rgba(26,39,75,0.14)] float-gentle"
                    style={{ backgroundColor: activeLesson.accent }}
                  >
                    {activeLesson.bullets[0]}
                  </div>
                  <div className="absolute right-[18%] top-[40%] rounded-2xl border border-[var(--site-border)] bg-[var(--site-hero-dark)] px-4 py-3 text-sm font-semibold text-[var(--site-foreground)] shadow-[0_18px_34px_rgba(26,39,75,0.14)] float-gentle-delay">
                    {activeLesson.bullets[1]}
                  </div>
                  <div className="absolute left-[28%] bottom-[24%] rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface-strong)] px-4 py-3 text-sm font-semibold text-[var(--site-foreground)] shadow-[0_18px_34px_rgba(26,39,75,0.1)]">
                    {activeLesson.bullets[2]}
                  </div>
                  <div className="absolute bottom-5 right-5 max-w-[13rem] rounded-[22px] bg-[var(--site-surface)] px-4 py-3 text-[var(--site-foreground)] shadow-[0_18px_34px_rgba(26,39,75,0.12)] backdrop-blur">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--site-muted-strong)]">
                      What learners see
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-6">
                      {activeLesson.description}
                    </p>
                  </div>
                </div>
              </article>

              <div className="space-y-4">
                <article className="rounded-[28px] bg-[var(--site-panel-cool)] p-5 text-[var(--site-foreground)]">
                  <div className="flex items-center justify-between gap-3">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold">
                      <SparkIcon className="h-4 w-4 text-[#4b67ff]" />
                      Ask the course AI
                    </p>
                    <span className="home-pill-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--site-muted-strong)]">
                      Live
                    </span>
                  </div>
                  <div className="mt-4 space-y-3 text-sm leading-7">
                    <div className="home-stat-card rounded-[22px] px-4 py-3">
                      {activeLesson.prompt}
                    </div>
                    <div className="home-card-strong rounded-[22px] px-4 py-3">
                      {activeLesson.response}
                    </div>
                  </div>
                </article>

                <article className="rounded-[28px] bg-[var(--site-panel-warm)] p-5 text-[var(--site-foreground)]">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold">
                    <GridIcon className="h-4 w-4 text-[#ff7a59]" />
                    Quick stats
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {activeLesson.stats.map(([value, label]) => (
                      <div
                        key={label}
                        className="home-stat-card rounded-[22px] px-4 py-4"
                      >
                        <p className="text-2xl font-semibold text-[var(--site-foreground)]">
                          {value}
                        </p>
                        <p className="mt-1 text-sm text-[var(--site-muted-strong)]">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-6 pb-12 lg:px-8">
        <div className="home-card rounded-[34px] px-6 py-8 sm:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.32em] text-[var(--site-muted-strong)]">
            Trusted by growing driving-school brands
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {trustMarks.map((mark) => (
              <div
                key={mark}
                className="home-stat-card flex items-center justify-center gap-3 rounded-[24px] px-5 py-4 font-semibold"
              >
                <span className="h-3 w-3 rounded-full bg-[#5b3df5]" />
                {mark}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="categories"
        className="grid w-full gap-10 px-6 py-14 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:px-8 lg:py-20"
      >
        <div className="max-w-xl">
          <span className="home-pill-soft inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--site-muted-strong)]">
            <GridIcon className="h-4 w-4 text-[#ff7a59]" />
            Course Details
          </span>
          <h2 className="mt-6 text-4xl font-semibold leading-tight text-[var(--site-foreground)] sm:text-5xl">
            Explore our course categories.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-8 text-[var(--site-muted)]">
            The catalog now reflects the real GoDomain offer: driving school
            training blended with automotive engineering content for the road,
            the workshop, and the exam room.
          </p>
          <Link
            href="/auth"
            className="home-button home-button-secondary mt-8 inline-flex items-center gap-2 px-6 py-4 text-sm font-semibold"
          >
            <GridIcon className="h-4 w-4" />
            All Categories
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.title}
              style={{
                backgroundColor:
                  theme === "dark"
                    ? category.surfaceDark
                    : category.surfaceLight,
              }}
              className="home-category-card rounded-[32px] p-6"
            >
              <div className="relative overflow-hidden rounded-[26px] bg-white/12 p-4">
                <div className="absolute -right-3 -top-3 h-16 w-16 rounded-full bg-white/12" />
                <div className="absolute bottom-0 left-0 h-14 w-14 rounded-tr-[28px] bg-white/10" />
                <div
                  style={{ backgroundColor: category.accent }}
                  className="relative flex h-16 w-16 items-center justify-center rounded-[22px] text-sm font-semibold text-[var(--site-foreground)] shadow-[0_14px_28px_rgba(26,39,75,0.12)]"
                >
                  {category.mark}
                </div>
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-[var(--site-foreground)]">
                {category.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--site-muted)]">
                {category.copy}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="grid w-full gap-12 px-6 py-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:px-8 lg:py-18"
      >
        <div className="relative">
          <div className="absolute left-8 top-12 h-44 w-44 rounded-full bg-[#efdfff] blur-3xl" />
          <div className="absolute right-10 bottom-12 h-44 w-44 rounded-full bg-[#ffe0d7] blur-3xl" />

          <div className="home-card relative overflow-hidden rounded-[38px] p-6 sm:p-7">
            <div className="rounded-[30px] bg-[var(--site-panel-lilac)] p-5">
              <div className="home-stat-card rounded-[30px] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--site-muted-strong)]">
                      <GridIcon className="h-4 w-4 text-[#8a6df3]" />
                      Student Dashboard
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-[var(--site-foreground)]">
                      One learner journey from lesson to mock test.
                    </h3>
                  </div>
                  <span className="home-pill-contrast px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]">
                    Live
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="home-card-strong rounded-[26px] p-5">
                    <p className="inline-flex items-center gap-2 text-sm text-[var(--site-muted)]">
                      <SparkIcon className="h-4 w-4" />
                      Completion
                    </p>
                    <p className="mt-3 text-4xl font-semibold">81%</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--site-muted)]">
                      The learner has finished 3D models, notes, and quiz review
                      for the current topic.
                    </p>
                  </div>
                  <div className="rounded-[26px] bg-[var(--site-panel-warm)] p-5 text-[var(--site-foreground)]">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold">
                      <RouteIcon className="h-4 w-4 text-[#ff7a59]" />
                      This week
                    </p>
                    <div className="mt-4 space-y-3">
                      {[
                        "Road signs quiz",
                        "Blind spot explanation",
                        "Defensive driving notes",
                      ].map((item) => (
                        <div
                          key={item}
                          className="home-stat-card rounded-[20px] px-4 py-3 text-sm font-medium"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <span className="home-pill-soft inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--site-muted-strong)]">
            <InfoIcon className="h-4 w-4 text-[#ff7a59]" />
            About Us
          </span>
          <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-tight text-[var(--site-foreground)] sm:text-5xl">
            We offer coaching through skilled instructors and smarter software.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--site-muted)]">
            GoDomain is built for institutions that teach safe driving, workshop
            readiness, and automotive engineering fundamentals. Each learner
            gets visual explanation, guided revision, and technical support that
            stays relevant to both road practice and garage work.
          </p>

          <div className="mt-8 grid gap-4">
            {advisorPoints.map((point) => (
              <div
                key={point}
                className="home-card flex items-start gap-4 rounded-[24px] px-5 py-4"
              >
                <span className="home-pill-contrast mt-1 flex h-10 w-10 items-center justify-center text-sm font-semibold">
                  OK
                </span>
                <p className="text-base leading-7 text-[var(--site-muted)]">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-6 py-14 lg:px-8 lg:py-18">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="home-pill-soft inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--site-muted-strong)]">
              <RouteIcon className="h-4 w-4 text-[#ff7a59]" />
              Learning Journey
            </span>
            <h2 className="mt-6 text-4xl font-semibold leading-tight text-[var(--site-foreground)] sm:text-5xl">
              A simple path from understanding to passing.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-8 text-[var(--site-muted)]">
            This journey shows how GoDomain moves a student from road theory and
            vehicle fundamentals into guided practice, revision, and practical
            confidence.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {roadmap.map(([step, title, copy]) => (
            <article key={step} className="home-card rounded-[32px] p-7">
              <span className="home-pill-contrast inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em]">
                <RouteIcon className="h-3.5 w-3.5" />
                Step {step}
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-[var(--site-foreground)]">
                {title}
              </h3>
              <p className="mt-4 text-base leading-8 text-[var(--site-muted)]">
                {copy}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="cta" className="w-full px-6 pb-12 pt-6 lg:px-8 lg:pb-20">
        <div className="home-card-strong relative overflow-hidden rounded-[40px] px-8 py-10 sm:px-10 sm:py-12">
          <div className="absolute -right-12 top-0 h-56 w-56 rounded-full bg-[#ff7a59]/30 blur-3xl" />
          <div className="absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-[#6f59ff]/28 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="max-w-2xl">
              <span className="home-pill-soft inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--site-muted)] backdrop-blur">
                <GridIcon className="h-4 w-4 text-[#ff7a59]" />
                Driving school and automotive engineering platform
              </span>
              <h2 className="mt-6 text-4xl font-semibold leading-tight text-[var(--site-foreground)] sm:text-5xl">
                Train smarter for the road, the workshop, and the exam.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--site-muted)]">
                GoDomain supports learner drivers, automotive engineering
                students, instructors, and workshop trainers with simulations,
                diagnostics guidance, assessments, and revision tools inside one
                responsive learning platform.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-end">
              <Link
                href="/auth"
                className="home-button home-button-primary inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold"
              >
                <UserPlusIcon className="h-4 w-4" />
                Create Portal Account
              </Link>
              <Link
                href="/auth"
                className="home-button home-button-secondary inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold"
              >
                <LoginIcon className="h-4 w-4" />
                Access Learning Portal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
