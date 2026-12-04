"use client";

import { useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {FaEnvelope,FaLock,FaShieldAlt,FaCheck,FaEye,FaEyeSlash,} from "react-icons/fa";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function sendCode(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Could not send the reset code.");
        return;
      }

      toast.success(result.message || "Reset code sent. Check your email.");
      setStep(2);
    } catch {
      toast.error("Could not send the reset code.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyCode(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resetCode }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "That reset code is not valid.");
        return;
      }

      toast.success(result.message || "Code verified.");
      setStep(3);
    } catch {
      toast.error("Could not verify the code.");
    } finally {
      setLoading(false);
    }
  }

  async function updatePassword(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            newPassword: password,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Could not reset your password.");
        return;
      }

      toast.success(result.message || "Password reset. You can sign in now.");
      router.push("/login");
    } catch {
      toast.error("Could not reset your password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-6">
      <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-2">
        <section className="hidden text-center lg:block">
          <div className="mx-auto grid h-64 max-w-md place-items-center rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100">
            <div className="flex items-center gap-4">
              <span className="rounded-xl bg-white p-4 text-green-600 shadow">
                <FaEnvelope />
              </span>
              <span className="rounded-2xl bg-green-600 p-6 text-3xl text-white shadow-lg">
                <FaLock />
              </span>
              <span className="rounded-xl bg-white p-4 text-green-600 shadow">
                <FaShieldAlt />
              </span>
            </div>
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Reset Your Password
          </h2>

          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
            We’ll help you get back into your account in just a few steps.
          </p>

          <div className="mt-4 flex justify-center gap-5 text-xs text-slate-500">
            <span>
              <FaCheck className="mr-1 inline text-green-600" />
              Email verification
            </span>
            <span>
              <FaCheck className="mr-1 inline text-green-600" />
              Secure reset
            </span>
          </div>
        </section>

        <section className="mx-auto w-full max-w-md">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-green-700">FreshCart</h1>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">
              Forgot Password?
            </h2>

            {step === 1 && (
              <p className="mt-1 text-sm text-slate-500">
                No worries, we’ll send you a reset code.
              </p>
            )}

            {step === 2 && (
              <p className="mt-1 text-sm text-slate-500">
                Enter the reset code sent to your email.
              </p>
            )}

            {step === 3 && (
              <p className="mt-1 text-sm text-slate-500">
                Choose a new password for your account.
              </p>
            )}
          </div>

          <div className="mb-6 flex items-center justify-center gap-3">
            <div className="flex items-center gap-3">
              <div className={`grid h-8 w-8 place-items-center rounded-full text-sm ${step >= 1 ? "bg-green-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                1
              </div>
              <div className={`h-1 w-8 rounded ${step > 1 ? "bg-green-600" : "bg-slate-200"}`} />
            </div>

            <div className="flex items-center gap-3">
              <div className={`grid h-8 w-8 place-items-center rounded-full text-sm ${step >= 2 ? "bg-green-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                2
              </div>
              <div className={`h-1 w-8 rounded ${step > 2 ? "bg-green-600" : "bg-slate-200"}`} />
            </div>

            <div className={`grid h-8 w-8 place-items-center rounded-full text-sm ${step >= 3 ? "bg-green-600 text-white" : "bg-slate-100 text-slate-500"}`}>
              3
            </div>
          </div>

          {step === 1 && (
            <form onSubmit={sendCode} className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Email Address
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  placeholder="Enter your email"
                />
              </label>

              <button
                disabled={loading}
                className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Reset Code"}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={verifyCode} className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Reset Code
                <input
                  required
                  value={resetCode}
                  onChange={(event) => setResetCode(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  placeholder="Enter the code from your email"
                />
              </label>

              <button
                disabled={loading}
                className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify Code"}
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-sm text-green-700 hover:underline"
              >
                Use a different email
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={updatePassword} className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                New Password
                <span className="relative mt-2 block">
                  <input
                    required
                    minLength={6}
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    placeholder="Enter a new password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-label="Show or hide password"
                  >
                    {showPassword && <FaEyeSlash />}
                    {!showPassword && <FaEye />}
                  </button>
                </span>
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Confirm Password
                <input
                  required
                  minLength={6}
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  placeholder="Confirm your new password"
                />
              </label>

              <button
                disabled={loading}
                className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
              >
                {loading ? "Saving..." : "Reset Password"}
              </button>
            </form>
          )}

          <p className="mt-5 text-center text-sm text-slate-500">
            Remember your password?
            <Link
              href="/login"
              className="ml-1 font-medium text-green-700 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}