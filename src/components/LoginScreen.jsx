import { useState } from "react";

/* ── Inline SVG icons (no extra deps) ── */

function VisaLogo() {
  return (
    <img
      src="/visa-logo-white.svg"
      alt="Visa"
      width="234"
      height="78"
    />
  );
}

function FaceIdIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* corners */}
      <path d="M7 2H4a2 2 0 0 0-2 2v3" />
      <path d="M17 2h3a2 2 0 0 1 2 2v3" />
      <path d="M7 22H4a2 2 0 0 1-2-2v-3" />
      <path d="M17 22h3a2 2 0 0 0 2-2v-3" />
      {/* face features */}
      <path d="M9 8v2" />
      <path d="M15 8v2" />
      <path d="M9 15c.83.67 2 1 3 1s2.17-.33 3-1" />
    </svg>
  );
}

function EyeIcon({ open }) {
  if (open) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

/* ── Input component following VPDS anatomy ── */

function VpdsInput({ label, id, type = "text", placeholder, value, onChange, error, trailing }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-label text-text-subtle">
        {label}
      </label>
      <div
        className={`flex items-center h-btn-lg rounded-vpds border-vpds px-3 transition-colors
          ${error
            ? "border-messaging-negative"
            : "border-border focus-within:border-visa-blue"
          }
          bg-surface-1`}
      >
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="vpds-focus flex-1 bg-transparent text-body-2 text-text-primary outline-none placeholder:text-disabled"
          autoComplete={type === "password" ? "current-password" : "username"}
        />
        {trailing}
      </div>
      {error && (
        <span className="text-label-sm text-messaging-negative-text">{error}</span>
      )}
    </div>
  );
}

/* ── Main Login Screen ── */

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  function handleLogin(e) {
    e.preventDefault();
    const next = {};
    if (!username.trim()) next.username = "Username or email is required";
    if (!password.trim()) next.password = "Password is required";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      onLogin();
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-surface-2 px-5 py-10">
      {/* Phone-width card */}
      <div className="w-full max-w-[375px] rounded-vpds bg-surface-1 shadow-vpds-lg">
        {/* ── Header ── */}
        <div className="flex flex-col items-center gap-3 bg-visa-blue px-6 pb-8 pt-10 rounded-t-vpds">
          <VisaLogo />
          <p className="-mt-[20px] text-body-3 text-text-on-active/70 text-center">
            Sign in to your Visa account
          </p>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleLogin} className="flex flex-col gap-5 px-6 pb-8 pt-6">
          <VpdsInput
            label="Username or email"
            id="username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={errors.username}
          />

          <VpdsInput
            label="Password"
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            trailing={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="vpds-focus ml-2 text-text-subtle hover:text-visa-blue"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <EyeIcon open={showPassword} />
              </button>
            }
          />

          {/* Forgot password link */}
          <div className="flex justify-end">
            <button
              type="button"
              className="vpds-focus text-body-3 font-semibold text-visa-blue hover:text-visa-blue-hover active:text-visa-blue-pressed"
            >
              Forgot password?
            </button>
          </div>

          {/* Primary CTA — full width on mobile per VPDS guidelines */}
          <button
            type="submit"
            className="vpds-focus h-btn-lg w-full rounded-vpds bg-visa-blue text-button-lg text-text-on-active
              hover:bg-visa-blue-hover active:bg-visa-blue-pressed
              disabled:bg-disabled disabled:cursor-not-allowed
              transition-colors"
          >
            Sign in
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-label text-text-subtle">or</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Face ID — secondary button style */}
          <button
            type="button"
            className="vpds-focus flex h-btn-lg w-full items-center justify-center gap-2 rounded-vpds
              border-vpds border-visa-blue text-button-lg text-visa-blue
              hover:bg-visa-blue/5 active:bg-visa-blue/10
              transition-colors"
          >
            <FaceIdIcon />
            Sign in with Face ID
          </button>

          {/* Sign-up nudge */}
          <p className="text-center text-body-3 text-text-subtle">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              className="vpds-focus font-semibold text-visa-blue hover:text-visa-blue-hover active:text-visa-blue-pressed"
            >
              Sign up
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
