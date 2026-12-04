"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const emailFromUrl = new URLSearchParams(window.location.search).get("email");

    if (emailFromUrl) {
      setEmail(emailFromUrl);
    }
  }, []);

  async function resetPassword(event: SubmitEvent<HTMLFormElement>) {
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
            email: email,
            newPassword: password,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Could not reset your password.");
        return;
      }

      toast.success("Password reset. You can sign in now.");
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
            <FaLock className="text-6xl text-green-600" />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Reset Your Password
          </h2>

          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
            Choose a new password to get back into your account.
          </p>
        </section>

        <section className="mx-auto w-full max-w-md">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-green-700">FreshCart</h1>

            <h2 className="mt-2 text-lg font-semibold text-slate-900">
              Create New Password
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your new password must be different from your previous password.
            </p>
          </div>

          {!email && (
            <div className="text-center text-sm text-slate-600">
              Email is missing. Please restart the password reset.
              <Link
                href="/forgot-password"
                className="mt-3 block font-medium text-green-700 hover:underline"
              >
                Back to Forgot Password
              </Link>
            </div>
          )}

          {email && (
            <form onSubmit={resetPassword} className="space-y-4">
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
                    placeholder="Enter new password"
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
                  placeholder="Confirm new password"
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