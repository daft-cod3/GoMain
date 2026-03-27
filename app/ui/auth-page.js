"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "../../utils/supabase/client";
import {
  BrandMark,
  GridIcon,
  HomeIcon,
  KeyIcon,
  LockIcon,
  LoginIcon,
  MailIcon,
  MoonIcon,
  ProviderMark,
  ShieldIcon,
  SparkIcon,
  SunIcon,
  UserIcon,
  UserPlusIcon,
} from "./icons";
import { useTheme } from "./use-theme";

const supabase = createClient();

const socialProviders = [
  { id: "google", label: "Google" },
  { id: "facebook", label: "Facebook" },
];

const slides = [
  {
    eyebrow: "Driving and workshop access",
    title:
      "Connect driving lessons, workshop labs, and class communication in one workspace.",
    description:
      "Move from sign-up to your first driving or automotive engineering session with a layout that stays responsive on desktop, tablet, and mobile.",
    cards: [
      ["Driving classes", "12 active learners"],
      ["Workshop labs", "4 active bays"],
      ["Role spaces", "Teach and learn"],
    ],
  },
  {
    eyebrow: "Faster access",
    title:
      "Choose password login or request an OTP without leaving the screen.",
    description:
      "The auth flow reacts instantly to theme changes, tab switches, and form states so students, instructors, and workshop trainees can get in without friction.",
    cards: [
      ["Theme state", "Light and dark"],
      ["Portal access", "Login and sign up"],
      ["Secure forms", "Inline validation"],
    ],
  },
  {
    eyebrow: "Role-based setup",
    title:
      "Create the right account for driving instructors and automotive learners from the start.",
    description:
      "Driving instructors, learner drivers, and automotive engineering trainees can start with the right role and move directly into classes, notes, and assessments.",
    cards: [
      ["Role setup", "Teach or learn"],
      ["Diagnostics", "Technical modules"],
      ["Responsive UI", "Built for every screen"],
    ],
  },
];

const roleOptions = [
  ["teach", "Teach"],
  ["learn", "Learn"],
];

const iconFieldClassName =
  "flex items-center gap-3 rounded-[18px] border border-[var(--auth-border)] bg-[var(--auth-field)] px-4 py-1.5 text-[var(--auth-foreground)] shadow-[0_10px_24px_var(--auth-shadow-soft)] transition focus-within:border-[var(--auth-primary)] focus-within:bg-[var(--auth-surface-strong)] focus-within:shadow-[0_0_0_4px_var(--auth-primary-soft)]";

export default function AuthPage() {
  const [authMode, setAuthMode] = useState("login");
  const [loginMode, setLoginMode] = useState("password");
  const [slideIndex, setSlideIndex] = useState(0);
  const [loginForm, setLoginForm] = useState({
    identifier: "",
    password: "",
    remember: true,
  });
  const [signupForm, setSignupForm] = useState({
    username: "",
    role: "learn",
    password: "",
    confirm: "",
  });
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirm, setShowSignupConfirm] = useState(false);
  const [feedback, setFeedback] = useState({ tone: "neutral", text: "" });
  const [formLoading, setFormLoading] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSlideIndex((current) => (current + 1) % slides.length);
    }, 5200);

    return () => clearInterval(intervalId);
  }, []);

  const activeSlide = slides[slideIndex];

  function resetFeedback() {
    setFeedback({ tone: "neutral", text: "" });
  }

  function updateLoginField(field, value) {
    setLoginForm((current) => ({ ...current, [field]: value }));
  }

  function updateSignupField(field, value) {
    setSignupForm((current) => ({ ...current, [field]: value }));
  }

  async function handleLoginSubmit(event) {
    event.preventDefault();

    if (formLoading) {
      return;
    }

    if (!loginForm.identifier.trim()) {
      setFeedback({
        tone: "error",
        text: "Enter your username or email to continue.",
      });
      return;
    }

    if (loginMode === "password" && !loginForm.password.trim()) {
      setFeedback({
        tone: "error",
        text: "Enter your password to complete login.",
      });
      return;
    }

    if (loginMode !== "password") {
      setFeedback({
        tone: "success",
        text: `An OTP would be sent to ${loginForm.identifier} in the live product.`,
      });
      return;
    }

    setFormLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: loginForm.identifier.trim(),
        password: loginForm.password,
      });

      if (error) {
        throw error;
      }

      setFeedback({
        tone: "success",
        text: `Password login is ready for ${loginForm.identifier}.`,
      });
    } catch (error) {
      setFeedback({
        tone: "error",
        text: error?.message || "Login failed. Please try again.",
      });
    } finally {
      setFormLoading(false);
    }
  }

  async function handleSignupSubmit(event) {
    event.preventDefault();

    if (formLoading) {
      return;
    }

    if (!signupForm.username.trim()) {
      setFeedback({
        tone: "error",
        text: "Create a username before submitting the sign-up form.",
      });
      return;
    }

    if (signupForm.password.length < 8) {
      setFeedback({
        tone: "error",
        text: "Use at least 8 characters for the new password.",
      });
      return;
    }

    if (signupForm.password !== signupForm.confirm) {
      setFeedback({
        tone: "error",
        text: "Password confirmation does not match the created password.",
      });
      return;
    }

    setFormLoading(true);

    try {
      const redirectTo = `${window.location.origin}/api/auth/callback`;
      const { error } = await supabase.auth.signUp({
        email: signupForm.username.trim(),
        password: signupForm.password,
        options: {
          emailRedirectTo: redirectTo,
          data: {
            username: signupForm.username.trim(),
            role: signupForm.role,
          },
        },
      });

      if (error) {
        throw error;
      }

      setFeedback({
        tone: "success",
        text: `${signupForm.username} is ready to create a ${signupForm.role} account.`,
      });
    } catch (error) {
      setFeedback({
        tone: "error",
        text: error?.message || "Sign-up failed. Please try again.",
      });
    } finally {
      setFormLoading(false);
    }
  }

  async function handleSocialLogin(provider) {
    setFeedback({ tone: "neutral", text: "" });

    try {
      const googleOptions = provider.toLowerCase() === "google"
        ? {
            queryParams: {
              prompt: "select_account",
            },
          }
        : {};

      const { error, data } = await supabase.auth.signInWithOAuth({
        provider: provider.toLowerCase(),
        options: {
          redirectTo: `${window.location.origin}/api/auth/callback`,
          skipBrowserRedirect: false,
          ...googleOptions,
        },
      });

      if (error) {
        console.error(`OAuth error for ${provider}:`, error);
        throw error;
      }

      // Log successful OAuth initiation
      console.log(`Initiated OAuth flow for ${provider}`, data);
    } catch (error) {
      console.error(`Failed to initiate OAuth for ${provider}:`, error);
      setFeedback({
        tone: "error",
        text:
          error?.message ||
          "Unable to connect to the provider. Check your Supabase OAuth settings.",
      });
    }
  }

  return (
    <main className="auth-screen" data-theme={theme}>
      <section className="auth-panel grid w-full overflow-hidden lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="relative flex min-h-full flex-col bg-[var(--auth-surface)] px-6 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3">
              <BrandMark />
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--auth-primary)]">
                  Driving and Engineering
                </span>
                <span className="block text-xl font-semibold tracking-[-0.03em] text-[var(--auth-foreground)]">
                  GoDomain
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--auth-border)] bg-[var(--auth-surface-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--auth-foreground)] shadow-[0_14px_34px_var(--auth-shadow-soft)] transition hover:-translate-y-0.5"
              >
                <HomeIcon className="h-4 w-4" />
                Back Home
              </Link>
              <button
                type="button"
                onClick={() =>
                  setTheme((current) =>
                    current === "light" ? "dark" : "light",
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-[var(--auth-border)] bg-[var(--auth-surface-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--auth-foreground)] shadow-[0_14px_34px_var(--auth-shadow-soft)] transition hover:-translate-y-0.5"
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                {theme === "light"
                  ? <MoonIcon className="h-4 w-4 text-[var(--auth-primary)]" />
                  : <SunIcon className="h-4 w-4 text-[var(--auth-primary)]" />}
                <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
              </button>
            </div>
          </div>

          <div className="mt-8 inline-flex w-full max-w-[23rem] rounded-full bg-[var(--auth-field-strong)] p-1">
            {[
              ["login", "Log in", LoginIcon],
              ["signup", "Sign up", UserPlusIcon],
            ].map(([value, label, Icon]) => {
              const isActive = authMode === value;

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setAuthMode(value);
                    resetFeedback();
                  }}
                  className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[var(--auth-surface-strong)] text-[var(--auth-foreground)] shadow-[0_16px_30px_var(--auth-shadow-soft)]"
                      : "text-[var(--auth-muted)] hover:text-[var(--auth-foreground)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex w-full max-w-[36rem] flex-1 flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--auth-border)] bg-[var(--auth-surface-strong)] px-4 py-2 text-sm font-medium text-[var(--auth-muted)] shadow-[0_14px_34px_var(--auth-shadow-soft)]">
              <span className="auth-pulse h-2.5 w-2.5 rounded-full bg-[var(--auth-primary)]" />
              {authMode === "login"
                ? <LoginIcon className="h-4 w-4 text-[var(--auth-primary)]" />
                : <UserPlusIcon className="h-4 w-4 text-[var(--auth-primary)]" />}
              {authMode === "login"
                ? "Access your workspace"
                : "Create your new workspace"}
            </span>

            <h1 className="mt-6 max-w-[28rem] text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-[var(--auth-foreground)] sm:text-5xl">
              {authMode === "login"
                ? "Log in to your account"
                : "Create your account"}
            </h1>

            <p className="mt-4 max-w-[32rem] text-base leading-8 text-[var(--auth-muted)] sm:text-lg">
              {authMode === "login"
                ? "Use your username or email to access driving lessons, automotive engineering modules, workshop notes, and assessment tools."
                : "Choose a role, create secure credentials, and start from an account setup designed for driving instructors, learner drivers, and automotive engineering trainees."}
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {socialProviders.map((provider) => (
                <button
                  key={provider.id}
                  type="button"
                  onClick={() => handleSocialLogin(provider.id)}
                  className="inline-flex items-center justify-center gap-3 rounded-[18px] border border-[var(--auth-border)] bg-[var(--auth-surface-strong)] px-4 py-4 text-sm font-semibold text-[var(--auth-foreground)] shadow-[0_14px_30px_var(--auth-shadow-soft)] transition hover:-translate-y-0.5 hover:border-[var(--auth-primary)]"
                >
                  <ProviderMark provider={provider.id} />
                  <span>{provider.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.28em] text-[var(--auth-muted)]">
              <span className="h-px flex-1 bg-[var(--auth-border)]" />
              <span>Or continue with email</span>
              <span className="h-px flex-1 bg-[var(--auth-border)]" />
            </div>

            {authMode === "login"
              ? <LoginForm
                  feedback={feedback}
                  iconFieldClassName={iconFieldClassName}
                  loginForm={loginForm}
                  loginMode={loginMode}
                  onFieldChange={updateLoginField}
                  onLoginModeChange={setLoginMode}
                  onSubmit={handleLoginSubmit}
                  resetFeedback={resetFeedback}
                  setShowLoginPassword={setShowLoginPassword}
                  showLoginPassword={showLoginPassword}
                />
              : <SignupForm
                  feedback={feedback}
                  iconFieldClassName={iconFieldClassName}
                  onFieldChange={updateSignupField}
                  onSubmit={handleSignupSubmit}
                  roleOptions={roleOptions}
                  setShowSignupConfirm={setShowSignupConfirm}
                  setShowSignupPassword={setShowSignupPassword}
                  showSignupConfirm={showSignupConfirm}
                  showSignupPassword={showSignupPassword}
                  signupForm={signupForm}
                />}

            <p className="mt-6 text-sm leading-7 text-[var(--auth-muted)]">
              {authMode === "login"
                ? "Do not have an account yet?"
                : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === "login" ? "signup" : "login");
                  resetFeedback();
                }}
                className="font-semibold text-[var(--auth-primary)] transition hover:text-[var(--auth-primary-strong)]"
              >
                {authMode === "login" ? "Create one now" : "Log in instead"}
              </button>
            </p>
          </div>
        </div>

        <aside className="relative overflow-hidden bg-[var(--auth-panel)] px-6 py-8 text-white sm:px-8 sm:py-10 lg:px-12 lg:py-10">
          <div className="auth-orb" />
          <div className="relative z-10 flex min-h-full flex-col justify-between">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/88">
                  Auth experience
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                  Responsive access for every driving school and workshop user.
                </h2>
              </div>
              <span className="rounded-full border border-white/16 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/86 backdrop-blur">
                Live preview
              </span>
            </div>

            <div className="relative mt-8 min-h-[22rem] flex-1">
              <span className="auth-node auth-float left-[12%] top-[28%]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-base font-bold text-[#2f6df1] shadow-[0_18px_34px_rgba(15,23,42,0.18)]">
                  G
                </span>
              </span>
              <span className="auth-node auth-float-delay right-[18%] top-[18%]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3a86ff] text-sm font-bold text-white shadow-[0_18px_34px_rgba(15,23,42,0.2)]">
                  OTP
                </span>
              </span>
              <span className="auth-node auth-float-slow left-[16%] bottom-[20%]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sm font-bold text-[#0ea5a4] shadow-[0_18px_34px_rgba(15,23,42,0.18)]">
                  UX
                </span>
              </span>

              <div className="auth-float absolute left-[18%] top-[18%] w-[28%] rounded-[26px] border border-white/16 bg-white/12 p-4 backdrop-blur">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/90">
                  <span className="inline-flex items-center gap-2">
                    <SparkIcon className="h-3.5 w-3.5" />
                    Theme state
                  </span>
                </p>
                <div className="mt-3 rounded-[20px] bg-white/96 px-4 py-4 text-[#182546] shadow-[0_20px_42px_rgba(15,23,42,0.16)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5b6f9e]">
                    Sync
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    {theme === "light" ? "Light mode" : "Dark mode"} active
                  </p>
                </div>
              </div>

              <div className="auth-float-delay absolute right-[12%] top-[22%] w-[52%] min-w-[16rem] rounded-[28px] bg-white px-5 py-5 text-[#182546] shadow-[0_28px_68px_rgba(15,23,42,0.2)]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5b6f9e]">
                      <span className="inline-flex items-center gap-2">
                        <GridIcon className="h-3.5 w-3.5" />
                        Unified access
                      </span>
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">
                      Account snapshot
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#eef4ff] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1e61eb]">
                    Active
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {activeSlide.cards.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-3 rounded-[20px] border border-[#e7edf7] bg-[#fbfdff] px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1e61eb] text-xs font-semibold text-white">
                          {label.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{label}</p>
                          <p className="text-xs text-[#6b7da8]">{value}</p>
                        </div>
                      </div>
                      <span className="auth-pulse h-2.5 w-2.5 rounded-full bg-[#1e61eb]" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-[12%] right-[18%] w-[30%] min-w-[10rem] rounded-[24px] border border-white/16 bg-white/14 px-4 py-4 text-white backdrop-blur">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/90">
                  Session
                </p>
                <div className="mt-4 grid grid-cols-3 items-end gap-2">
                  {[84, 62, 78].map((height, index) => (
                    <span
                      key={height}
                      className="rounded-full bg-white/78"
                      style={{
                        height: `${height}px`,
                        opacity: 0.65 + index * 0.1,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/88">
                {activeSlide.eyebrow}
              </p>
              <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl">
                {activeSlide.title}
              </h3>
              <p className="mt-4 text-base leading-8 text-white/84 sm:text-lg">
                {activeSlide.description}
              </p>

              <div className="mt-8 flex items-center gap-3">
                {slides.map((slide, index) => {
                  const isActive = slideIndex === index;

                  return (
                    <button
                      key={slide.eyebrow}
                      type="button"
                      onClick={() => setSlideIndex(index)}
                      className={`rounded-full transition ${
                        isActive
                          ? "h-3 w-10 bg-white"
                          : "h-3 w-3 bg-white/38 hover:bg-white/60"
                      }`}
                      aria-label={`Show slide ${index + 1}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

function LoginForm({
  feedback,
  iconFieldClassName,
  loginForm,
  loginMode,
  onFieldChange,
  onLoginModeChange,
  onSubmit,
  resetFeedback,
  setShowLoginPassword,
  showLoginPassword,
}) {
  return (
    <form className="mt-7 space-y-4" onSubmit={onSubmit}>
      <div className="inline-flex rounded-full bg-[var(--auth-field-strong)] p-1">
        {[
          ["password", "Password", LockIcon],
          ["otp", "Request OTP", KeyIcon],
        ].map(([value, label, Icon]) => {
          const isActive = loginMode === value;

          return (
            <button
              key={value}
              type="button"
              onClick={() => {
                onLoginModeChange(value);
                resetFeedback();
              }}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? "bg-[var(--auth-surface-strong)] text-[var(--auth-foreground)] shadow-[0_12px_26px_var(--auth-shadow-soft)]"
                  : "text-[var(--auth-muted)] hover:text-[var(--auth-foreground)]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4" />
                {label}
              </span>
            </button>
          );
        })}
      </div>

      <label className="block space-y-2">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--auth-foreground)]">
          <MailIcon className="h-4 w-4 text-[var(--auth-primary)]" />
          Username or email
        </span>
        <div className={iconFieldClassName}>
          <MailIcon />
          <input
            type="text"
            name="identifier"
            autoComplete="username"
            value={loginForm.identifier}
            onChange={(event) =>
              onFieldChange("identifier", event.target.value)
            }
            className="h-11 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-[var(--auth-muted)]"
            placeholder="name@example.com"
          />
        </div>
      </label>

      {loginMode === "password"
        ? <>
            <label className="block space-y-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--auth-foreground)]">
                <LockIcon className="h-4 w-4 text-[var(--auth-primary)]" />
                Password
              </span>
              <div className={iconFieldClassName}>
                <LockIcon />
                <input
                  type={showLoginPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  value={loginForm.password}
                  onChange={(event) =>
                    onFieldChange("password", event.target.value)
                  }
                  className="h-11 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-[var(--auth-muted)]"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((current) => !current)}
                  className="rounded-full px-3 py-2 text-xs font-semibold text-[var(--auth-muted)] transition hover:bg-[var(--auth-field-strong)] hover:text-[var(--auth-foreground)]"
                >
                  {showLoginPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            <div className="flex flex-col gap-3 text-sm text-[var(--auth-muted)] sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={loginForm.remember}
                  onChange={(event) =>
                    onFieldChange("remember", event.target.checked)
                  }
                  className="h-4 w-4 rounded border-[var(--auth-border)] accent-[var(--auth-primary)]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="text-left font-semibold text-[var(--auth-primary)] transition hover:text-[var(--auth-primary-strong)]"
              >
                Forgot password?
              </button>
            </div>
          </>
        : <div className="rounded-[22px] border border-[var(--auth-border)] bg-[var(--auth-surface-strong)] px-4 py-4 text-sm leading-7 text-[var(--auth-muted)] shadow-[0_14px_28px_var(--auth-shadow-soft)]">
            Request a one-time passcode instead of entering your password. The
            live app would send the code to the username or email provided
            above.
          </div>}

      <FeedbackBox feedback={feedback} />

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-[18px] bg-[var(--auth-primary)] px-5 py-4 text-sm font-semibold text-white shadow-[0_22px_50px_var(--auth-primary-shadow)] transition hover:-translate-y-0.5 hover:bg-[var(--auth-primary-strong)]"
      >
        {loginMode === "password"
          ? <LoginIcon className="h-4 w-4" />
          : <KeyIcon className="h-4 w-4" />}
        {loginMode === "password" ? "Log in" : "Request OTP"}
      </button>
    </form>
  );
}

function SignupForm({
  feedback,
  iconFieldClassName,
  onFieldChange,
  onSubmit,
  roleOptions,
  setShowSignupConfirm,
  setShowSignupPassword,
  showSignupConfirm,
  showSignupPassword,
  signupForm,
}) {
  return (
    <form className="mt-7 space-y-4" onSubmit={onSubmit}>
      <label className="block space-y-2">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--auth-foreground)]">
          <UserIcon className="h-4 w-4 text-[var(--auth-primary)]" />
          Username
        </span>
        <div className={iconFieldClassName}>
          <UserIcon />
          <input
            type="text"
            name="username"
            autoComplete="username"
            value={signupForm.username}
            onChange={(event) => onFieldChange("username", event.target.value)}
            className="h-11 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-[var(--auth-muted)]"
            placeholder="Choose a username"
          />
        </div>
      </label>

      <div className="space-y-2">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--auth-foreground)]">
          <UserPlusIcon className="h-4 w-4 text-[var(--auth-primary)]" />
          Role
        </span>
        <div className="grid gap-3 sm:grid-cols-2">
          {roleOptions.map(([value, label]) => {
            const isActive = signupForm.role === value;

            return (
              <button
                key={value}
                type="button"
                onClick={() => onFieldChange("role", value)}
                className={`rounded-[18px] border px-4 py-4 text-left transition ${
                  isActive
                    ? "border-[var(--auth-primary)] bg-[var(--auth-primary-soft)] text-[var(--auth-foreground)] shadow-[0_16px_32px_var(--auth-shadow-soft)]"
                    : "border-[var(--auth-border)] bg-[var(--auth-surface-strong)] text-[var(--auth-muted)] hover:border-[var(--auth-primary)] hover:text-[var(--auth-foreground)]"
                }`}
              >
                <span className="block text-sm font-semibold">{label}</span>
                <span className="mt-1 block text-xs uppercase tracking-[0.22em] opacity-80">
                  {value === "teach" ? "Instructor profile" : "Learner profile"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <label className="block space-y-2">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--auth-foreground)]">
          <LockIcon className="h-4 w-4 text-[var(--auth-primary)]" />
          Create password
        </span>
        <div className={iconFieldClassName}>
          <LockIcon />
          <input
            type={showSignupPassword ? "text" : "password"}
            name="new-password"
            autoComplete="new-password"
            value={signupForm.password}
            onChange={(event) => onFieldChange("password", event.target.value)}
            className="h-11 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-[var(--auth-muted)]"
            placeholder="At least 8 characters"
          />
          <button
            type="button"
            onClick={() => setShowSignupPassword((current) => !current)}
            className="rounded-full px-3 py-2 text-xs font-semibold text-[var(--auth-muted)] transition hover:bg-[var(--auth-field-strong)] hover:text-[var(--auth-foreground)]"
          >
            {showSignupPassword ? "Hide" : "Show"}
          </button>
        </div>
      </label>

      <label className="block space-y-2">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--auth-foreground)]">
          <ShieldIcon className="h-4 w-4 text-[var(--auth-primary)]" />
          Confirm password
        </span>
        <div className={iconFieldClassName}>
          <ShieldIcon />
          <input
            type={showSignupConfirm ? "text" : "password"}
            name="confirm-password"
            autoComplete="new-password"
            value={signupForm.confirm}
            onChange={(event) => onFieldChange("confirm", event.target.value)}
            className="h-11 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-[var(--auth-muted)]"
            placeholder="Repeat the password"
          />
          <button
            type="button"
            onClick={() => setShowSignupConfirm((current) => !current)}
            className="rounded-full px-3 py-2 text-xs font-semibold text-[var(--auth-muted)] transition hover:bg-[var(--auth-field-strong)] hover:text-[var(--auth-foreground)]"
          >
            {showSignupConfirm ? "Hide" : "Show"}
          </button>
        </div>
      </label>

      <FeedbackBox feedback={feedback} />

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-[18px] bg-[var(--auth-primary)] px-5 py-4 text-sm font-semibold text-white shadow-[0_22px_50px_var(--auth-primary-shadow)] transition hover:-translate-y-0.5 hover:bg-[var(--auth-primary-strong)]"
      >
        <UserPlusIcon className="h-4 w-4" />
        Create account
      </button>
    </form>
  );
}

function FeedbackBox({ feedback }) {
  if (!feedback.text) {
    return null;
  }

  const toneClassName =
    feedback.tone === "error"
      ? "border-[#f6c5c0] bg-[#fff4f2] text-[#9b2d20]"
      : "border-[rgba(30,97,235,0.22)] bg-[var(--auth-primary-soft)] text-[var(--auth-foreground)]";

  return (
    <div
      className={`rounded-[18px] border px-4 py-4 text-sm leading-7 shadow-[0_14px_28px_var(--auth-shadow-soft)] ${toneClassName}`}
    >
      {feedback.text}
    </div>
  );
}
