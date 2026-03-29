"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPortalUrlForUser } from "../../utils/portal-routing";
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

function createEmptyOtpState() {
  return {
    authMode: null,
    email: "",
    token: "",
    role: "learn",
  };
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function AuthPage() {
  const [authMode, setAuthMode] = useState("login");
  const [loginMode, setLoginMode] = useState("password");
  const [signupMode, setSignupMode] = useState("password");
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
  const [otpState, setOtpState] = useState(createEmptyOtpState);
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

  function resetOtpState(targetAuthMode) {
    setOtpState((current) => {
      if (targetAuthMode && current.authMode !== targetAuthMode) {
        return current;
      }

      return createEmptyOtpState();
    });
  }

  function updateLoginField(field, value) {
    setLoginForm((current) => ({ ...current, [field]: value }));

    if (field === "identifier") {
      resetOtpState("login");
    }
  }

  function updateSignupField(field, value) {
    setSignupForm((current) => ({ ...current, [field]: value }));

    if (field === "username" || field === "role") {
      resetOtpState("signup");
    }
  }

  function updateOtpToken(value) {
    setOtpState((current) => ({ ...current, token: value }));
  }

  function redirectToPortal(user) {
    const destination = getPortalUrlForUser(user, window.location.origin);

    window.location.assign(destination);
  }

  async function handleLoginSubmit(event) {
    event.preventDefault();

    if (formLoading) {
      return;
    }

    const email = loginForm.identifier.trim();

    if (!email) {
      setFeedback({
        tone: "error",
        text: "Enter your email address to continue.",
      });
      return;
    }

    if (!isValidEmail(email)) {
      setFeedback({
        tone: "error",
        text: "Enter a valid email address before continuing.",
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

    setFormLoading(true);

    try {
      if (loginMode === "otp") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            shouldCreateUser: false,
            emailRedirectTo: `${window.location.origin}/api/auth/callback`,
          },
        });

        if (error) {
          throw error;
        }

        setOtpState({
          authMode: "login",
          email,
          token: "",
          role: "learn",
        });
        setFeedback({
          tone: "success",
          text: `A one-time code was sent to ${email}. Enter it below to finish logging in.`,
        });
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: loginForm.password,
      });

      if (error) {
        throw error;
      }

      redirectToPortal(data.user ?? data.session?.user);
      return;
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

    const email = signupForm.username.trim();

    if (!email) {
      setFeedback({
        tone: "error",
        text: "Enter your email address before submitting the sign-up form.",
      });
      return;
    }

    if (!isValidEmail(email)) {
      setFeedback({
        tone: "error",
        text: "Enter a valid email address before continuing.",
      });
      return;
    }

    if (signupMode === "password") {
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
    }

    setFormLoading(true);

    try {
      if (signupMode === "otp") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            shouldCreateUser: true,
            emailRedirectTo: `${window.location.origin}/api/auth/callback`,
            data: {
              username: email,
              role: signupForm.role,
            },
          },
        });

        if (error) {
          throw error;
        }

        setOtpState({
          authMode: "signup",
          email,
          token: "",
          role: signupForm.role,
        });
        setFeedback({
          tone: "success",
          text: `A one-time code was sent to ${email}. Enter it below to finish creating your ${signupForm.role} account.`,
        });
        return;
      }

      const redirectTo = `${window.location.origin}/api/auth/callback`;
      const { data, error } = await supabase.auth.signUp({
        email,
        password: signupForm.password,
        options: {
          emailRedirectTo: redirectTo,
          data: {
            username: email,
            role: signupForm.role,
          },
        },
      });

      if (error) {
        throw error;
      }

      if (data.session?.user) {
        redirectToPortal(data.session.user);
        return;
      }

      setFeedback({
        tone: "success",
        text: `${email} is ready to create a ${signupForm.role} account.`,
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

  async function handleOtpVerification(event) {
    event?.preventDefault?.();

    if (formLoading) {
      return;
    }

    if (!otpState.email) {
      setFeedback({
        tone: "error",
        text: "Request a one-time code before trying to verify it.",
      });
      return;
    }

    if (!otpState.token.trim()) {
      setFeedback({
        tone: "error",
        text: "Enter the one-time code from your email to continue.",
      });
      return;
    }

    setFormLoading(true);

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: otpState.email,
        token: otpState.token.trim(),
        type: "email",
      });

      if (error) {
        throw error;
      }

      redirectToPortal(data.user ?? data.session?.user);
      return;
    } catch (error) {
      setFeedback({
        tone: "error",
        text: error?.message || "OTP verification failed. Please try again.",
      });
    } finally {
      setFormLoading(false);
    }
  }

  async function handleOtpResend(authFlow) {
    if (formLoading) {
      return;
    }

    const email =
      authFlow === "login"
        ? loginForm.identifier.trim()
        : signupForm.username.trim();

    if (!email || !isValidEmail(email)) {
      setFeedback({
        tone: "error",
        text: "Enter a valid email address before requesting another code.",
      });
      return;
    }

    setFormLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: authFlow === "signup",
          emailRedirectTo: `${window.location.origin}/api/auth/callback`,
          data:
            authFlow === "signup"
              ? {
                  username: signupForm.username.trim(),
                  role: signupForm.role,
                }
              : undefined,
        },
      });

      if (error) {
        throw error;
      }

      setOtpState((current) => ({
        authMode: authFlow,
        email,
        token: "",
        role: authFlow === "signup" ? signupForm.role : current.role,
      }));
      setFeedback({
        tone: "success",
        text: `A fresh one-time code was sent to ${email}.`,
      });
    } catch (error) {
      setFeedback({
        tone: "error",
        text: error?.message || "Unable to resend the one-time code.",
      });
    } finally {
      setFormLoading(false);
    }
  }

  async function handleSocialLogin(provider) {
    setFeedback({ tone: "neutral", text: "" });

    try {
      const googleOptions =
        provider.toLowerCase() === "google"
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
                    resetOtpState();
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
                ? "Use your email address to access driving lessons, automotive engineering modules, workshop notes, and assessment tools."
                : "Choose a role, then create your account with either a password or a one-time email code."}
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
                  formLoading={formLoading}
                  iconFieldClassName={iconFieldClassName}
                  loginForm={loginForm}
                  loginMode={loginMode}
                  onFieldChange={updateLoginField}
                  onLoginModeChange={setLoginMode}
                  onOtpResend={handleOtpResend}
                  onOtpTokenChange={updateOtpToken}
                  onOtpVerify={handleOtpVerification}
                  onSubmit={handleLoginSubmit}
                  otpState={otpState}
                  resetFeedback={resetFeedback}
                  resetOtpState={resetOtpState}
                  setShowLoginPassword={setShowLoginPassword}
                  showLoginPassword={showLoginPassword}
                />
              : <SignupForm
                  feedback={feedback}
                  formLoading={formLoading}
                  iconFieldClassName={iconFieldClassName}
                  onFieldChange={updateSignupField}
                  onOtpResend={handleOtpResend}
                  onOtpTokenChange={updateOtpToken}
                  onOtpVerify={handleOtpVerification}
                  onSubmit={handleSignupSubmit}
                  otpState={otpState}
                  resetFeedback={resetFeedback}
                  resetOtpState={resetOtpState}
                  roleOptions={roleOptions}
                  setShowSignupConfirm={setShowSignupConfirm}
                  setShowSignupPassword={setShowSignupPassword}
                  setSignupMode={setSignupMode}
                  signupMode={signupMode}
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
                  resetOtpState();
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
  formLoading,
  iconFieldClassName,
  loginForm,
  loginMode,
  onFieldChange,
  onLoginModeChange,
  onOtpResend,
  onOtpTokenChange,
  onOtpVerify,
  onSubmit,
  otpState,
  resetFeedback,
  resetOtpState,
  setShowLoginPassword,
  showLoginPassword,
}) {
  const showOtpVerification =
    loginMode === "otp" && otpState.authMode === "login";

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
                resetOtpState("login");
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
          Email address
        </span>
        <div className={iconFieldClassName}>
          <MailIcon />
          <input
            type="email"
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
            code is sent to the email address you provide above.
          </div>}

      {showOtpVerification
        ? <OtpVerificationBox
            email={otpState.email}
            formLoading={formLoading}
            onOtpResend={() => onOtpResend("login")}
            onOtpTokenChange={onOtpTokenChange}
            onOtpVerify={onOtpVerify}
            token={otpState.token}
          />
        : null}

      <FeedbackBox feedback={feedback} />

      <button
        type="submit"
        disabled={formLoading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-[18px] bg-[var(--auth-primary)] px-5 py-4 text-sm font-semibold text-white shadow-[0_22px_50px_var(--auth-primary-shadow)] transition hover:-translate-y-0.5 hover:bg-[var(--auth-primary-strong)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loginMode === "password"
          ? <LoginIcon className="h-4 w-4" />
          : <KeyIcon className="h-4 w-4" />}
        {formLoading
          ? "Please wait"
          : loginMode === "password"
            ? "Log in"
            : "Send OTP"}
      </button>
    </form>
  );
}

function SignupForm({
  feedback,
  formLoading,
  iconFieldClassName,
  onFieldChange,
  onOtpResend,
  onOtpTokenChange,
  onOtpVerify,
  onSubmit,
  otpState,
  resetFeedback,
  resetOtpState,
  roleOptions,
  setShowSignupConfirm,
  setShowSignupPassword,
  setSignupMode,
  signupMode,
  showSignupConfirm,
  showSignupPassword,
  signupForm,
}) {
  const showOtpVerification =
    signupMode === "otp" && otpState.authMode === "signup";

  return (
    <form className="mt-7 space-y-4" onSubmit={onSubmit}>
      <div className="inline-flex rounded-full bg-[var(--auth-field-strong)] p-1">
        {[
          ["password", "Password", LockIcon],
          ["otp", "Email OTP", KeyIcon],
        ].map(([value, label, Icon]) => {
          const isActive = signupMode === value;

          return (
            <button
              key={value}
              type="button"
              onClick={() => {
                setSignupMode(value);
                resetFeedback();
                resetOtpState("signup");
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
          <UserIcon className="h-4 w-4 text-[var(--auth-primary)]" />
          Email address
        </span>
        <div className={iconFieldClassName}>
          <UserIcon />
          <input
            type="email"
            name="username"
            autoComplete="username"
            value={signupForm.username}
            onChange={(event) => onFieldChange("username", event.target.value)}
            className="h-11 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-[var(--auth-muted)]"
            placeholder="name@example.com"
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

      {signupMode === "password"
        ? <>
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
                  onChange={(event) =>
                    onFieldChange("password", event.target.value)
                  }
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
                  onChange={(event) =>
                    onFieldChange("confirm", event.target.value)
                  }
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
          </>
        : <div className="rounded-[22px] border border-[var(--auth-border)] bg-[var(--auth-surface-strong)] px-4 py-4 text-sm leading-7 text-[var(--auth-muted)] shadow-[0_14px_28px_var(--auth-shadow-soft)]">
            Create the account with a one-time email code instead of a saved
            password. After the code arrives, enter it below to finish sign-up.
          </div>}

      {showOtpVerification
        ? <OtpVerificationBox
            email={otpState.email}
            formLoading={formLoading}
            onOtpResend={() => onOtpResend("signup")}
            onOtpTokenChange={onOtpTokenChange}
            onOtpVerify={onOtpVerify}
            token={otpState.token}
          />
        : null}

      <FeedbackBox feedback={feedback} />

      <button
        type="submit"
        disabled={formLoading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-[18px] bg-[var(--auth-primary)] px-5 py-4 text-sm font-semibold text-white shadow-[0_22px_50px_var(--auth-primary-shadow)] transition hover:-translate-y-0.5 hover:bg-[var(--auth-primary-strong)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {signupMode === "password"
          ? <UserPlusIcon className="h-4 w-4" />
          : <KeyIcon className="h-4 w-4" />}
        {formLoading
          ? "Please wait"
          : signupMode === "password"
            ? "Create account"
            : "Send OTP"}
      </button>
    </form>
  );
}

function OtpVerificationBox({
  email,
  formLoading,
  onOtpResend,
  onOtpTokenChange,
  onOtpVerify,
  token,
}) {
  return (
    <div className="rounded-[22px] border border-[var(--auth-border)] bg-[var(--auth-surface-strong)] px-4 py-4 shadow-[0_14px_28px_var(--auth-shadow-soft)]">
      <p className="text-sm font-semibold text-[var(--auth-foreground)]">
        Enter the one-time code sent to {email}
      </p>

      <div className="mt-4 space-y-4">
        <label className="block space-y-2">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--auth-foreground)]">
            <KeyIcon className="h-4 w-4 text-[var(--auth-primary)]" />
            One-time code
          </span>
          <div className={iconFieldClassName}>
            <KeyIcon />
            <input
              type="text"
              inputMode="numeric"
              name="otp"
              value={token}
              onChange={(event) => onOtpTokenChange(event.target.value)}
              className="h-11 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-[var(--auth-muted)]"
              placeholder="Enter the code"
            />
          </div>
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={formLoading}
            onClick={onOtpVerify}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-[18px] bg-[var(--auth-primary)] px-5 py-4 text-sm font-semibold text-white shadow-[0_22px_50px_var(--auth-primary-shadow)] transition hover:-translate-y-0.5 hover:bg-[var(--auth-primary-strong)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            <ShieldIcon className="h-4 w-4" />
            Verify OTP
          </button>
          <button
            type="button"
            disabled={formLoading}
            onClick={onOtpResend}
            className="inline-flex items-center justify-center gap-2 rounded-[18px] border border-[var(--auth-border)] bg-[var(--auth-field)] px-5 py-4 text-sm font-semibold text-[var(--auth-foreground)] transition hover:border-[var(--auth-primary)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            <MailIcon className="h-4 w-4" />
            Resend code
          </button>
        </div>
      </div>
    </div>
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
