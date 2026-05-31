"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { motion, type Variants } from "framer-motion"
import { AlertCircle, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// ── Animation variants ──────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const errorVariants: Variants = {
  hidden: { opacity: 0, y: -4 },
  visible: { opacity: 1, y: 0 },
}

// ── ECG / Heartbeat SVG illustration ────────────────────────────────────────

function EcgIllustration() {
  return (
    <svg
      viewBox="0 0 480 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full max-w-md opacity-60"
    >
      {/* Baseline grid lines */}
      <line x1="0" y1="60" x2="480" y2="60" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
      <line x1="0" y1="30" x2="480" y2="30" stroke="white" strokeOpacity="0.05" strokeWidth="1" />
      <line x1="0" y1="90" x2="480" y2="90" stroke="white" strokeOpacity="0.05" strokeWidth="1" />
      {/* Vertical grid */}
      {[60, 120, 180, 240, 300, 360, 420].map((x) => (
        <line
          key={x}
          x1={x}
          y1="10"
          x2={x}
          y2="110"
          stroke="white"
          strokeOpacity="0.05"
          strokeWidth="1"
        />
      ))}
      {/* ECG trace — flat → P-wave → QRS complex → T-wave → repeat */}
      <path
        d={[
          "M0,60 L60,60",
          "Q70,60 72,55 Q74,50 76,60",
          "L100,60 L108,60 L112,20 L116,100 L120,60 L126,60",
          "Q132,60 134,50 Q136,40 138,60",
          "L180,60 L240,60",
          "Q250,60 252,55 Q254,50 256,60",
          "L280,60 L288,60 L292,20 L296,100 L300,60 L306,60",
          "Q312,60 314,50 Q316,40 318,60",
          "L360,60 L420,60",
          "Q430,60 432,55 Q434,50 436,60",
          "L460,60 L468,60 L472,20 L476,100 L480,60",
        ].join(" ")}
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        strokeOpacity="0.85"
      />
      {/* Glowing dot at the QRS peak */}
      <circle cx="292" cy="20" r="3.5" fill="white" fillOpacity="0.9" />
    </svg>
  )
}

// ── MedFlow logo mark ────────────────────────────────────────────────────────

function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="var(--primary)" />
      <path
        d="M4,16 L9,16 L11,10 L13,22 L15,14 L17,18 L19,16 L28,16"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// ── Spinner ──────────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <svg
      className="animate-spin"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  )
}

// ── Login page ───────────────────────────────────────────────────────────────

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberDevice, setRememberDevice] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError("Invalid email or password. Please try again.")
      } else {
        router.push("/")
      }
    } catch {
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-dvh">
      {/* ── Left panel — hidden below lg ──────────────────────────────────── */}
      <div className="login-panel-left hidden lg:flex lg:w-1/2 flex-col items-center justify-center gap-10 p-16">
        {/* Logo + tagline */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-2.5">
            <LogoMark size={32} />
            <span className="login-logo-text text-2xl font-semibold tracking-tight">
              MedFlow
            </span>
          </div>
          <p className="login-tagline text-sm tracking-widest uppercase">
            Clinical precision. Modern care.
          </p>
        </div>

        {/* ECG illustration */}
        <div className="w-full max-w-md">
          <EcgIllustration />
        </div>

        {/* Feature list */}
        <ul className="login-feature-list flex flex-col gap-3 text-sm">
          {[
            "Real-time patient monitoring",
            "Secure, HIPAA-aligned records",
            "AI-assisted clinical notes",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <span
                className="login-check-badge flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs"
                aria-hidden="true"
              >
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* ── Right panel — login form ───────────────────────────────────────── */}
      <div className="login-panel-right flex w-full lg:w-1/2 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          {/* Mobile logo (only below lg) */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <LogoMark size={28} />
            <span className="text-xl font-semibold text-foreground">MedFlow</span>
          </div>

          <motion.div
            variants={containerVariants}
            initial={false}
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Heading */}
            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <h1 className="text-2xl font-semibold text-foreground">
                Sign in to MedFlow
              </h1>
              <p className="login-subheading text-sm">Your clinical dashboard</p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              <motion.div
                variants={containerVariants}
                initial={false}
                animate="visible"
                className="flex flex-col gap-4"
              >
                {/* Email field */}
                <motion.div variants={itemVariants} className="flex flex-col gap-1.5">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="dr.name@medflow.ca"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    aria-describedby={error ? "login-error" : undefined}
                    className="h-10 text-sm"
                  />
                </motion.div>

                {/* Password field */}
                <motion.div variants={itemVariants} className="flex flex-col gap-1.5">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={isLoading}
                      className="h-10 pr-10 text-sm"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="login-eye-toggle absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 transition-colors hover:text-foreground"
                      tabIndex={0}
                    >
                      {showPassword ? (
                        <EyeOff size={16} aria-hidden="true" />
                      ) : (
                        <Eye size={16} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </motion.div>

                {/* Remember device */}
                <motion.div variants={itemVariants} className="flex items-center gap-2.5">
                  <input
                    id="remember"
                    type="checkbox"
                    checked={rememberDevice}
                    onChange={(e) => setRememberDevice(e.target.checked)}
                    disabled={isLoading}
                    className="login-checkbox h-4 w-4 cursor-pointer rounded"
                  />
                  <label
                    htmlFor="remember"
                    className="login-remember-label cursor-pointer select-none text-sm"
                  >
                    Remember this device
                  </label>
                </motion.div>

                {/* Error message */}
                {error && (
                  <motion.div
                    variants={errorVariants}
                    initial="hidden"
                    animate="visible"
                    role="alert"
                    id="login-error"
                    aria-live="assertive"
                    className="login-error-box flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-sm"
                  >
                    <AlertCircle size={15} className="mt-px shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </motion.div>
                )}

                {/* Submit button */}
                <motion.div variants={itemVariants}>
                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    disabled={isLoading}
                    className="w-full h-10 cursor-pointer text-sm font-medium"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <Spinner />
                        Signing in…
                      </span>
                    ) : (
                      "Sign in"
                    )}
                  </Button>
                </motion.div>
              </motion.div>
            </form>

            {/* Demo credentials callout */}
            <div className="login-demo-box rounded-lg px-4 py-3 text-sm">
              <p className="login-demo-heading font-medium mb-1">Demo credentials</p>
              <p>
                <span className="login-demo-muted">Email: </span>
                <code className="login-demo-code font-mono text-xs">
                  dr.wu@medflow.ca
                </code>
              </p>
              <p>
                <span className="login-demo-muted">Password: </span>
                <code className="login-demo-code font-mono text-xs">
                  password123
                </code>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
