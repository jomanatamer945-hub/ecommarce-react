"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  requestPasswordReset,
  resetPassword,
  verifyPasswordResetCode,
} from "@/api/auth.api";

type ResetStep = "email" | "code" | "password" | "done";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<ResetStep>("email");
  const [email, setEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (step === "email") {
        const result = await requestPasswordReset(email);
        setMessage(result.message || "Check your email for the reset code.");
        setStep("code");
      } else if (step === "code") {
        const result = await verifyPasswordResetCode(resetCode);
        setMessage(result.message || "Code verified. Choose a new password.");
        setStep("password");
      } else if (step === "password") {
        if (password !== rePassword) throw new Error("Passwords do not match");
        const result = await resetPassword(email, password);
        setMessage(result.message || "Your password has been reset.");
        setStep("done");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not complete the request.");
    } finally {
      setLoading(false);
    }
  }

  const titles: Record<ResetStep, string> = {
    email: "Reset your password",
    code: "Enter your reset code",
    password: "Choose a new password",
    done: "Password updated",
  };

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-pink-50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-pink-100 bg-white p-8 shadow-xl shadow-pink-100/50">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.25em] text-pink-500">
          Account recovery
        </p>
        <h1 className="mb-3 text-center text-3xl font-bold text-gray-900">
          {titles[step]}
        </h1>
        <p className="mb-8 text-center text-gray-500">
          {step === "email" && "We’ll send a verification code to your account email."}
          {step === "code" && `Enter the code sent to ${email}.`}
          {step === "password" && "Use a new password you have not used before."}
          {step === "done" && "You can now sign in with your new password."}
        </p>

        {step !== "done" ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            {step === "email" && (
              <label className="block text-sm font-semibold text-gray-700">
                Email Address
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
              </label>
            )}
            {step === "code" && (
              <label className="block text-sm font-semibold text-gray-700">
                Reset Code
                <input
                  value={resetCode}
                  onChange={(event) => setResetCode(event.target.value)}
                  required
                  inputMode="numeric"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
              </label>
            )}
            {step === "password" && (
              <>
                <label className="block text-sm font-semibold text-gray-700">
                  New Password
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                  />
                </label>
                <label className="block text-sm font-semibold text-gray-700">
                  Confirm Password
                  <input
                    type="password"
                    value={rePassword}
                    onChange={(event) => setRePassword(event.target.value)}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                  />
                </label>
              </>
            )}
            {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
            {message && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-pink-500 py-3 font-semibold text-white transition hover:bg-pink-600 disabled:opacity-50"
            >
              {loading ? "Please wait…" : step === "email" ? "Send Reset Code" : step === "code" ? "Verify Code" : "Reset Password"}
            </button>
          </form>
        ) : (
          <div className="space-y-5">
            {message && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}
            <Link href="/login" className="block rounded-xl bg-pink-500 py-3 text-center font-semibold text-white hover:bg-pink-600">
              Return to Login
            </Link>
          </div>
        )}
        {step !== "done" && (
          <p className="mt-7 text-center text-sm text-gray-600">
            Remembered your password? <Link href="/login" className="font-semibold text-pink-500 hover:underline">Login</Link>
          </p>
        )}
      </section>
    </main>
  );
}
