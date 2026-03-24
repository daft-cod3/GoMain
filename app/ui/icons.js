export function BrandMark() {
  return (
    <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--auth-primary-soft)] shadow-[0_16px_36px_var(--auth-shadow-soft)]">
      <span className="absolute h-6 w-6 -translate-x-1 rounded-[10px] bg-[#ffb74a] rotate-[16deg]" />
      <span className="absolute h-6 w-6 translate-x-1 rounded-[10px] bg-[var(--auth-primary)]" />
      <span className="relative z-10 text-sm font-black text-white">G</span>
    </span>
  );
}

export function ProviderMark({ provider }) {
  if (provider === "facebook") {
    return (
      <svg aria-hidden="true" className="h-9 w-9" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="18" fill="#eff4ff" />
        <path
          d="M20 11.5h-2.2c-1.6 0-2.3 1-2.3 2.2v2.1H20l-.6 4h-3.8V30h-4.2V19.8H8.6v-4h2.8v-2.3c0-3.1 1.9-5.1 4.9-5.1H20v3.1Z"
          fill="#1877f2"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="h-9 w-9 rounded-full shadow-[inset_0_0_0_1px_rgba(66,133,244,0.12)]"
      viewBox="0 0 36 36"
    >
      <circle cx="18" cy="18" r="18" fill="#ffffff" />
      <path
        d="M29.4 18.4c0-.8-.1-1.5-.2-2.2H18v4.2h6.4a5.4 5.4 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.6Z"
        fill="#4285f4"
      />
      <path
        d="M18 30c3.2 0 5.9-1 7.9-3l-3.9-3c-1 .7-2.4 1.2-4 1.2-3 0-5.5-2-6.4-4.7H7.5v3.1A12 12 0 0 0 18 30Z"
        fill="#34a853"
      />
      <path
        d="M11.6 20.5a7.2 7.2 0 0 1 0-5V12.4H7.5a12 12 0 0 0 0 11.2l4.1-3.1Z"
        fill="#fbbc04"
      />
      <path
        d="M18 10.7c1.7 0 3.2.6 4.4 1.7l3.3-3.3A12 12 0 0 0 7.5 12.4l4.1 3.1c.9-2.7 3.4-4.8 6.4-4.8Z"
        fill="#ea4335"
      />
    </svg>
  );
}

export function MailIcon({ className = "h-5 w-5 text-[var(--auth-muted)]" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M4 7.5h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Zm0 0 8 5 8-5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function LockIcon({ className = "h-5 w-5 text-[var(--auth-muted)]" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M8 10V8a4 4 0 1 1 8 0v2m-9 0h10a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function UserIcon({ className = "h-5 w-5 text-[var(--auth-muted)]" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-7 8a7 7 0 0 1 14 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function ShieldIcon({ className = "h-5 w-5 text-[var(--auth-muted)]" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 3.8 6 6.2v5.4c0 4 2.5 7.6 6 8.6 3.5-1 6-4.6 6-8.6V6.2Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="m9.5 12 1.7 1.8 3.3-3.6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function SunIcon({ className = "h-4 w-4 text-[var(--auth-primary)]" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.66 5.66 1.42 1.42M4.92 4.92l1.42 1.42m11.32-1.42-1.42 1.42M6.34 17.66l-1.42 1.42M16 12a4 4 0 1 1-4-4 4 4 0 0 1 4 4Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function MoonIcon({ className = "h-4 w-4 text-[var(--auth-primary)]" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M20 14.5A7.5 7.5 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function HomeIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function GridIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function SparkIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="m18.5 4 .5 1.5L20.5 6 19 6.5 18.5 8 18 6.5 16.5 6 18 5.5Zm-13 10 .5 1.5L7.5 16 6 16.5 5.5 18 5 16.5 3.5 16 5 15.5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M6.5 4h3L11 8 9 9.8a14.3 14.3 0 0 0 5.2 5.2L16 13l4 1.5v3A2 2 0 0 1 18 20C10.3 20 4 13.7 4 6a2 2 0 0 1 2.5-2Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function ArrowRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M5 12h14m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function BookIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M6 5.5h9a3 3 0 0 1 3 3V19H8a2 2 0 0 0-2 2V5.5Zm0 0A2.5 2.5 0 0 0 3.5 8V19A2 2 0 0 0 5.5 21H8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function InfoIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 17v-5m0-4h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function RouteIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M7 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm14 14a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM5 7v6a4 4 0 0 0 4 4h8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function LoginIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M10 17v-1a4 4 0 0 1 4-4h5m0 0-2.5-2.5M19 12l-2.5 2.5M14 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function UserPlusIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M15 19a5 5 0 0 0-10 0m5-8a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 1v6m3-3h-6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function KeyIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M14 7a4 4 0 1 1-1.17 2.83L4 18.66V21h2.34l1.83-1.83h1.66l1.5-1.5h1.67l1.92-1.92A4 4 0 0 1 14 7Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
